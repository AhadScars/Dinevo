import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import { readEnv } from "../env";
import * as schema from "./schema";
import { seedDemo } from "./seed";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  duration_days INTEGER NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  note TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS restaurants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL DEFAULT '',
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  gst_number TEXT,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  welcome TEXT,
  status TEXT NOT NULL CHECK (status IN ('pending','active','suspended','rejected','expired')),
  plan_id TEXT,
  plan_starts_at TEXT,
  plan_ends_at TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL,
  name TEXT NOT NULL,
  image TEXT,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);
CREATE TABLE IF NOT EXISTS menu_items (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL,
  category_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price_paise INTEGER NOT NULL,
  diet TEXT NOT NULL CHECK (diet IN ('veg','nonveg')),
  available INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
CREATE TABLE IF NOT EXISTS qr_codes (
  id TEXT PRIMARY KEY,
  restaurant_id TEXT NOT NULL,
  label TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  revoked_at TEXT,
  created_at TEXT NOT NULL,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);
CREATE INDEX IF NOT EXISTS idx_restaurants_status ON restaurants(status);
CREATE INDEX IF NOT EXISTS idx_categories_restaurant ON categories(restaurant_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_items_category ON menu_items(category_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_qr_restaurant ON qr_codes(restaurant_id);
`;

type SqlValue = string | number | bigint | null | Uint8Array;
type AppDatabase = ReturnType<typeof drizzle<typeof schema>>;

function columnNames(sqlite: DatabaseSync, table: string): string[] {
  const statement = sqlite.prepare(`PRAGMA table_info(${table})`);
  statement.setReturnArrays(true);
  const rows = statement.all() as unknown[][];
  return rows.map((row) => String(row[1]));
}

function usernameFromEmail(email: string, used: Set<string>): string {
  const local = email.split("@")[0] ?? "";
  let base = local.toLowerCase().replace(/[^a-z0-9_]/g, "");
  if (!/^[a-z]/.test(base)) base = `u${base}`;
  base = base.slice(0, 16);
  if (base.length < 3) base = `${base}user`.slice(0, 16);
  let name = base;
  let suffix = 2;
  while (used.has(name)) {
    const tail = String(suffix);
    name = `${base.slice(0, 16 - tail.length)}${tail}`;
    suffix += 1;
  }
  used.add(name);
  return name;
}

/** Older databases logged in with email. New installs already have username. */
function migrateUsername(sqlite: DatabaseSync) {
  const columns = columnNames(sqlite, "restaurants");
  if (columns.includes("username") || !columns.includes("email")) return;

  const statement = sqlite.prepare("SELECT id, email FROM restaurants");
  statement.setReturnArrays(true);
  const rows = statement.all() as unknown[][];
  const used = new Set<string>();
  const names = rows.map((row) => ({
    id: String(row[0]),
    username: usernameFromEmail(String(row[1] ?? ""), used),
  }));

  sqlite.exec("PRAGMA foreign_keys = OFF; BEGIN;");
  sqlite.exec(`
    CREATE TABLE restaurants_v2 (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      owner_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      welcome TEXT,
      status TEXT NOT NULL CHECK (status IN ('pending','active','suspended','rejected','expired')),
      plan_id TEXT,
      plan_starts_at TEXT,
      plan_ends_at TEXT,
      created_at TEXT NOT NULL
    );
  `);
  sqlite.exec(`
    INSERT INTO restaurants_v2 (
      id, name, city, owner_name, phone, username, password_hash, welcome,
      status, plan_id, plan_starts_at, plan_ends_at, created_at
    )
    SELECT id, name, city, owner_name, phone, id, password_hash, welcome,
           status, plan_id, plan_starts_at, plan_ends_at, created_at
    FROM restaurants;
  `);
  const update = sqlite.prepare("UPDATE restaurants_v2 SET username = ? WHERE id = ?");
  for (const row of names) update.run(row.username, row.id);
  sqlite.exec("DROP TABLE restaurants; ALTER TABLE restaurants_v2 RENAME TO restaurants;");
  sqlite.exec("COMMIT; PRAGMA foreign_keys = ON;");
}

/** Category photos are a path under /categories, not a file blob. */
function migrateCategoryImage(sqlite: DatabaseSync) {
  const columns = columnNames(sqlite, "categories");
  if (columns.length === 0 || columns.includes("image")) return;
  sqlite.exec("ALTER TABLE categories ADD COLUMN image TEXT");
}

/** Address and GSTIN were added after the first restaurants. One live QR per restaurant. */
function migrateRestaurantDetails(sqlite: DatabaseSync) {
  const columns = columnNames(sqlite, "restaurants");
  if (columns.length === 0) return;
  if (!columns.includes("address")) {
    sqlite.exec("ALTER TABLE restaurants ADD COLUMN address TEXT NOT NULL DEFAULT ''");
  }
  if (!columns.includes("gst_number")) {
    sqlite.exec("ALTER TABLE restaurants ADD COLUMN gst_number TEXT");
  }

  const statement = sqlite.prepare(
    "SELECT id, restaurant_id FROM qr_codes WHERE revoked_at IS NULL ORDER BY created_at ASC, id ASC",
  );
  statement.setReturnArrays(true);
  const rows = statement.all() as unknown[][];
  const seen = new Set<string>();
  const revoke = sqlite.prepare("UPDATE qr_codes SET revoked_at = ? WHERE id = ?");
  const now = new Date().toISOString();
  for (const row of rows) {
    const restaurantId = String(row[1]);
    if (seen.has(restaurantId)) revoke.run(now, String(row[0]));
    else seen.add(restaurantId);
  }
}

const globalForDb = globalThis as unknown as { dinevo?: AppDatabase };

function openDatabase(): AppDatabase {
  const env = readEnv();
  if (!env.ok) throw new Error("Database env is not ready.");
  // Relative paths stay inside data/ so the file tracer does not follow the whole repo.
  const file = path.isAbsolute(env.databasePath)
    ? env.databasePath
    : path.join(process.cwd(), "data", path.basename(env.databasePath));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new DatabaseSync(file);
  // DELETE journal survives the Windows drive mount used by this workspace. WAL often locks there.
  sqlite.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA journal_mode = DELETE;");
  sqlite.exec(SCHEMA);
  migrateUsername(sqlite);
  migrateRestaurantDetails(sqlite);
  migrateCategoryImage(sqlite);
  seedDemo(sqlite);

  return drizzle(async (sql, params, method) => {
    const statement = sqlite.prepare(sql);
    statement.setReturnArrays(true);
    const bind = params as SqlValue[];
    if (method === "run") {
      const info = statement.run(...bind);
      const payload: { rows: unknown[]; changes: number } = {
        rows: [],
        changes: Number(info.changes),
      };
      return payload;
    }
    if (method === "get") {
      const row = statement.get(...bind) as SqlValue[] | undefined;
      // Drizzle reads `rows` as the single row array. null means no row.
      const payload = { rows: (row ?? null) as unknown as unknown[] };
      return payload;
    }
    const rows = statement.all(...bind) as unknown[][];
    return { rows };
  }, { schema });
}

export function db(): AppDatabase {
  if (!globalForDb.dinevo) globalForDb.dinevo = openDatabase();
  return globalForDb.dinevo;
}
