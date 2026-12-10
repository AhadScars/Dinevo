import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { drizzle } from "drizzle-orm/sqlite-proxy";
import { readEnv } from "../env";
import { openPostgres, type Sql, type SqlValue } from "./query";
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
  password_note TEXT,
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
CREATE TABLE IF NOT EXISTS menu_item_variants (
  id TEXT PRIMARY KEY,
  item_id TEXT NOT NULL,
  label TEXT NOT NULL,
  price_paise INTEGER NOT NULL,
  sort_order INTEGER NOT NULL,
  FOREIGN KEY (item_id) REFERENCES menu_items(id)
);
CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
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
CREATE INDEX IF NOT EXISTS idx_variants_item ON menu_item_variants(item_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_qr_restaurant ON qr_codes(restaurant_id);
`;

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

/** A recoverable copy of the owner password, so the super admin can read it later. */
function migratePasswordNote(sqlite: DatabaseSync) {
  const columns = columnNames(sqlite, "restaurants");
  if (columns.length === 0 || columns.includes("password_note")) return;
  sqlite.exec("ALTER TABLE restaurants ADD COLUMN password_note TEXT");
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

type Store = { kind: "sqlite"; sqlite: DatabaseSync } | { kind: "pg"; sql: Sql };

const globalForDb = globalThis as unknown as { dinevoStore?: AppDatabase };
let store: Store | null = null;
let opening: Promise<void> | null = null;

function sqliteFile(databasePath: string) {
  // Relative paths stay inside data/ so the file tracer does not follow the whole repo.
  return path.isAbsolute(databasePath)
    ? databasePath
    : path.join(process.cwd(), "data", path.basename(databasePath));
}

type SqliteBind = string | number | bigint | Uint8Array | null;

function sqliteBind(params: readonly SqlValue[] = []): SqliteBind[] {
  return params.map((value) => (value === true ? 1 : value === false ? 0 : value) as SqliteBind);
}

function sqliteApi(sqlite: DatabaseSync): Sql {
  return {
    async exec(text) {
      sqlite.exec(text);
    },
    async all(text, params = []) {
      const statement = sqlite.prepare(text);
      statement.setReturnArrays(true);
      return statement.all(...sqliteBind(params)) as unknown[][];
    },
    async get(text, params = []) {
      const statement = sqlite.prepare(text);
      statement.setReturnArrays(true);
      return statement.get(...sqliteBind(params)) as unknown[] | undefined;
    },
    async run(text, params = []) {
      const info = sqlite.prepare(text).run(...sqliteBind(params));
      return Number(info.changes);
    },
  };
}

const COPY_TABLES: Array<{ table: string; columns: string[] }> = [
  { table: "plans", columns: ["id", "name", "duration_days", "active", "note", "created_at"] },
  {
    table: "restaurants",
    columns: [
      "id",
      "name",
      "city",
      "address",
      "owner_name",
      "phone",
      "gst_number",
      "username",
      "password_hash",
      "welcome",
      "status",
      "plan_id",
      "plan_starts_at",
      "plan_ends_at",
      "created_at",
    ],
  },
  { table: "categories", columns: ["id", "restaurant_id", "name", "image", "sort_order"] },
  {
    table: "menu_items",
    columns: [
      "id",
      "restaurant_id",
      "category_id",
      "name",
      "description",
      "price_paise",
      "diet",
      "available",
      "sort_order",
    ],
  },
  { table: "qr_codes", columns: ["id", "restaurant_id", "label", "token", "revoked_at", "created_at"] },
];

/** Copies the local SQLite file once. Existing Postgres rows stay, including prices and QR tokens. */
async function copySqliteFile(sql: Sql, file: string) {
  if (!fs.existsSync(file)) return;
  const sqlite = new DatabaseSync(file, { readOnly: true });
  sqlite.exec("PRAGMA busy_timeout = 5000;");
  try {
    for (const { table, columns } of COPY_TABLES) {
      const statement = sqlite.prepare(`SELECT ${columns.join(", ")} FROM ${table}`);
      statement.setReturnArrays(true);
      const rows = statement.all() as unknown[][];
      const marks = columns.map(() => "?").join(", ");
      for (const row of rows) {
        await sql.run(
          `INSERT INTO ${table} (${columns.join(", ")}) VALUES (${marks}) ON CONFLICT DO NOTHING`,
          row as SqlValue[],
        );
      }
    }
  } finally {
    sqlite.close();
  }
}

function hideConnectionString(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  return new Error(message.replace(/postgres(?:ql)?:\/\/\S+/gi, "postgresql://[hidden]"));
}

async function openStore() {
  const env = readEnv();
  if (!env.ok) throw new Error("Database env is not ready.");
  const file = sqliteFile(env.databasePath);
  if (env.supabaseDbUrl) {
    const { sql } = openPostgres(env.supabaseDbUrl);
    try {
      // CREATE TABLE on every cold start locks the tables and makes login time out.
      const tables = await sql.get("SELECT to_regclass('public.qr_codes')");
      if (!tables?.[0]) await sql.exec(SCHEMA);
      await sql.exec("ALTER TABLE restaurants ADD COLUMN IF NOT EXISTS password_note TEXT");
      // Existing databases skip the full schema. This table still has to appear.
      await sql.exec(`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS menu_item_variants (
          id TEXT PRIMARY KEY,
          item_id TEXT NOT NULL,
          label TEXT NOT NULL,
          price_paise INTEGER NOT NULL,
          sort_order INTEGER NOT NULL
        );
        CREATE INDEX IF NOT EXISTS idx_variants_item ON menu_item_variants(item_id, sort_order);
      `);
      // A deleted demo must stay deleted. Seed only a brand-new empty database.
      const anyRestaurant = await sql.get("SELECT id FROM restaurants LIMIT 1");
      if (!anyRestaurant) {
        await copySqliteFile(sql, file);
        await seedDemo(sql);
      }
      store = { kind: "pg", sql };
    } catch (error) {
      throw hideConnectionString(error);
    }
    return;
  }

  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new DatabaseSync(file);
  // DELETE journal survives the Windows drive mount used by this workspace. WAL often locks there.
  sqlite.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA journal_mode = DELETE;");
  sqlite.exec(SCHEMA);
  migrateUsername(sqlite);
  migrateRestaurantDetails(sqlite);
  migrateCategoryImage(sqlite);
  migratePasswordNote(sqlite);
  await seedDemo(sqliteApi(sqlite));
  store = { kind: "sqlite", sqlite };
}

function ready() {
  if (!opening) {
    opening = openStore().catch((error) => {
      opening = null;
      store = null;
      throw error;
    });
  }
  return opening;
}

async function execute(sqlText: string, params: unknown[], method: string) {
  await ready();
  const current = store;
  if (!current) throw new Error("Database is not open.");
  const bind = (params as SqlValue[]).map((value) => (value === true ? 1 : value === false ? 0 : value));
  if (current.kind === "sqlite") {
    const statement = current.sqlite.prepare(sqlText);
    statement.setReturnArrays(true);
    if (method === "run") {
      const info = statement.run(...bind);
      return { rows: [] as unknown[], changes: Number(info.changes) };
    }
    if (method === "get") {
      const row = statement.get(...bind) as SqlValue[] | undefined;
      // Drizzle reads `rows` as the single row array. null means no row.
      return { rows: (row ?? null) as unknown as unknown[] };
    }
    return { rows: statement.all(...bind) as unknown[][] };
  }

  if (method === "run") {
    const changes = await current.sql.run(sqlText, bind);
    return { rows: [] as unknown[], changes };
  }
  if (method === "get") {
    const row = await current.sql.get(sqlText, bind);
    return { rows: (row ?? null) as unknown as unknown[] };
  }
  return { rows: await current.sql.all(sqlText, bind) };
}

/** One statement, no placeholders. Postgres then uses the simple protocol. */
export async function execRaw(text: string): Promise<void> {
  await ready();
  const current = store;
  if (!current) throw new Error("Database is not open.");
  if (current.kind === "sqlite") {
    current.sqlite.exec(text);
    return;
  }
  await current.sql.exec(text);
}

export function db(): AppDatabase {
  if (!globalForDb.dinevoStore) {
    globalForDb.dinevoStore = drizzle(
      async (sqlText, params, method) => execute(sqlText, params as unknown[], method),
      { schema },
    );
  }
  return globalForDb.dinevoStore;
}
