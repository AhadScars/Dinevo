import type { DatabaseSync } from "node:sqlite";
import { hashPassword } from "../crypto";
import { encryptId } from "../crypto";
import { addDays, todayIST } from "../dates";
import { readEnv } from "../env";

const DEMO_USER = "demo";
const DEMO_PASSWORD = "demo1234";

type Row = unknown[] | undefined;

function one(sqlite: DatabaseSync, sql: string, ...params: Array<string | number | null>): Row {
  const statement = sqlite.prepare(sql);
  statement.setReturnArrays(true);
  return statement.get(...params) as Row;
}

/** One sample restaurant so the product can be opened without a fresh registration. */
const DEMO_WELCOME = "Welcome. Tell your waiter what you would like.";
const DEMO_ADDRESS = "12 Mall Road, Kanpur";
const DEMO_GST = "09AABCS1234F1Z5";

const DEMO_CATEGORIES: Array<[string, string, string, number]> = [
  ["cat_demo_starters", "Starters", "/categories/starters.jpg", 0],
  ["cat_demo_soups", "Soups", "/categories/soups.jpg", 1],
  ["cat_demo_main", "Main course", "/categories/main.jpg", 2],
  ["cat_demo_breads", "Breads", "/categories/breads.jpg", 3],
  ["cat_demo_rice", "Rice", "/categories/rice.jpg", 4],
  ["cat_demo_thali", "Thali", "/categories/thali.jpg", 5],
  ["cat_demo_snacks", "Snacks", "/categories/snacks.jpg", 6],
  ["cat_demo_chaat", "Chaat", "/categories/chaat.jpg", 7],
  ["cat_demo_desserts", "Desserts", "/categories/desserts.jpg", 8],
  ["cat_demo_drinks", "Drinks", "/categories/drinks.jpg", 9],
];

const DEMO_ITEMS: Array<[string, string, string, string | null, number, string, number]> = [
  ["item_demo_paneer", "cat_demo_starters", "Paneer Tikka", "Tandoor, light spice", 22000, "veg", 1],
  ["item_demo_chicken", "cat_demo_starters", "Chicken Tikka", "Tandoor, light spice", 28050, "nonveg", 2],
  ["item_demo_tomato", "cat_demo_soups", "Tomato Soup", null, 9000, "veg", 1],
  ["item_demo_chicken_soup", "cat_demo_soups", "Chicken Soup", null, 12000, "nonveg", 2],
  ["item_demo_dal", "cat_demo_main", "Dal Tadka", "Home-style tempering", 16000, "veg", 1],
  ["item_demo_butter", "cat_demo_main", "Butter Chicken", null, 32000, "nonveg", 2],
  ["item_demo_naan", "cat_demo_breads", "Butter Naan", null, 4000, "veg", 1],
  ["item_demo_roti", "cat_demo_breads", "Tandoori Roti", null, 2000, "veg", 2],
  ["item_demo_jeera", "cat_demo_rice", "Jeera Rice", null, 14000, "veg", 1],
  ["item_demo_biryani", "cat_demo_rice", "Chicken Biryani", null, 24000, "nonveg", 2],
  ["item_demo_veg_thali", "cat_demo_thali", "Veg Thali", null, 18000, "veg", 1],
  ["item_demo_nonveg_thali", "cat_demo_thali", "Non-veg Thali", null, 26000, "nonveg", 2],
  ["item_demo_samosa", "cat_demo_snacks", "Samosa", null, 3000, "veg", 1],
  ["item_demo_pakoda", "cat_demo_snacks", "Veg Pakoda", null, 5000, "veg", 2],
  ["item_demo_papdi", "cat_demo_chaat", "Papdi Chaat", null, 8000, "veg", 1],
  ["item_demo_tikki", "cat_demo_chaat", "Aloo Tikki", null, 7000, "veg", 2],
  ["item_demo_gulab", "cat_demo_desserts", "Gulab Jamun", null, 6000, "veg", 1],
  ["item_demo_rasmalai", "cat_demo_desserts", "Rasmalai", null, 9000, "veg", 2],
  ["item_demo_chai", "cat_demo_drinks", "Masala Chai", null, 3000, "veg", 1],
  ["item_demo_lassi", "cat_demo_drinks", "Sweet Lassi", null, 8000, "veg", 2],
];

/** Adds the sample categories and their photos. Existing dishes, names, and prices stay. */
function fillDemoMenu(sqlite: DatabaseSync) {
  const current = one(sqlite, "SELECT image FROM categories WHERE id = ?", "cat_demo_starters");
  const placeOnce = !current || current[0] == null;
  const insertCategory = sqlite.prepare(
    "INSERT OR IGNORE INTO categories (id, restaurant_id, name, sort_order, image) VALUES (?, 'rest_demo', ?, ?, ?)",
  );
  const setImage = sqlite.prepare(
    "UPDATE categories SET image = ? WHERE id = ? AND restaurant_id = 'rest_demo' AND (image IS NULL OR image = '')",
  );
  const setSort = sqlite.prepare("UPDATE categories SET sort_order = ? WHERE id = ? AND restaurant_id = 'rest_demo'");
  const insertItem = sqlite.prepare(
    `INSERT OR IGNORE INTO menu_items (
       id, restaurant_id, category_id, name, description, price_paise, diet, available, sort_order
     ) VALUES (?, 'rest_demo', ?, ?, ?, ?, ?, 1, ?)`,
  );

  sqlite.exec("BEGIN");
  try {
    for (const [id, name, image, sort] of DEMO_CATEGORIES) {
      insertCategory.run(id, name, sort, image);
      setImage.run(image, id);
      if (placeOnce) setSort.run(sort, id);
    }
    for (const item of DEMO_ITEMS) insertItem.run(...item);
    sqlite.exec("COMMIT");
  } catch (error) {
    sqlite.exec("ROLLBACK");
    throw error;
  }
}

function refreshDemoCopy(sqlite: DatabaseSync) {
  sqlite
    .prepare("UPDATE restaurants SET welcome = ? WHERE username = ? AND welcome = ?")
    .run(DEMO_WELCOME, DEMO_USER, "Swagat hai. Jo pasand aaye, waiter ko bol den.");
  sqlite.prepare("UPDATE restaurants SET address = ? WHERE username = ? AND address = ''").run(DEMO_ADDRESS, DEMO_USER);
  sqlite
    .prepare("UPDATE restaurants SET gst_number = ? WHERE username = ? AND gst_number IS NULL")
    .run(DEMO_GST, DEMO_USER);
  sqlite
    .prepare("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?")
    .run("Tandoor, light spice", "item_demo_paneer", "Tandoor, halka masala");
  sqlite
    .prepare("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?")
    .run("Tandoor, light spice", "item_demo_chicken", "Tandoor, halka masala");
  sqlite
    .prepare("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?")
    .run("Home-style tempering", "item_demo_dal", "Ghar jaisa tadka");
}

export function seedDemo(sqlite: DatabaseSync) {
  if (one(sqlite, "SELECT id FROM restaurants WHERE username = ?", DEMO_USER)) {
    refreshDemoCopy(sqlite);
    fillDemoMenu(sqlite);
    return;
  }
  const env = readEnv();
  if (!env.ok) return;

  const now = new Date().toISOString();
  const start = todayIST();
  const end = addDays(start, 364);
  const passwordHash = hashPassword(DEMO_PASSWORD);

  sqlite.exec("BEGIN");
  try {
    sqlite
      .prepare(
        `INSERT OR IGNORE INTO plans (id, name, duration_days, active, note, created_at)
         VALUES (?, ?, ?, 1, ?, ?)`,
      )
      .run("plan_demo", "Demo", 365, "Sample restaurant", now);

    sqlite
      .prepare(
        `INSERT INTO restaurants (
           id, name, city, address, owner_name, phone, gst_number, username, password_hash, welcome,
           status, plan_id, plan_starts_at, plan_ends_at, created_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', 'plan_demo', ?, ?, ?)`,
      )
      .run(
        "rest_demo",
        "Sitaram Dhaba",
        "Kanpur",
        DEMO_ADDRESS,
        "Ramesh",
        "9876543210",
        DEMO_GST,
        DEMO_USER,
        passwordHash,
        DEMO_WELCOME,
        start,
        end,
        now,
      );

    sqlite
      .prepare(
        `INSERT INTO qr_codes (id, restaurant_id, label, token, revoked_at, created_at)
         VALUES ('qr_demo_table', 'rest_demo', 'Menu', ?, NULL, ?)`,
      )
      .run(encryptId("qr_demo_table", env.menuTokenSecret), now);
    sqlite.exec("COMMIT");
  } catch (error) {
    sqlite.exec("ROLLBACK");
    throw error;
  }
  fillDemoMenu(sqlite);
}
