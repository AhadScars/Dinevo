import { hashPassword } from "../crypto";
import { encryptId } from "../crypto";
import { addDays, todayIST } from "../dates";
import { readEnv } from "../env";
import type { Sql, SqlValue } from "./query";

const DEMO_USER = "demo";
const DEMO_PASSWORD = "demo1234";

function one(db: Sql, text: string, ...params: SqlValue[]) {
  return db.get(text, params);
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
async function fillDemoMenu(db: Sql) {
  const current = await one(db, "SELECT image FROM categories WHERE id = ?", "cat_demo_starters");
  const placeOnce = !current || current[0] == null;
  for (const [id, name, image, sort] of DEMO_CATEGORIES) {
    await db.run(
      "INSERT INTO categories (id, restaurant_id, name, sort_order, image) VALUES (?, 'rest_demo', ?, ?, ?) ON CONFLICT DO NOTHING",
      [id, name, sort, image],
    );
    await db.run(
      "UPDATE categories SET image = ? WHERE id = ? AND restaurant_id = 'rest_demo' AND (image IS NULL OR image = '')",
      [image, id],
    );
    if (placeOnce) {
      await db.run("UPDATE categories SET sort_order = ? WHERE id = ? AND restaurant_id = 'rest_demo'", [sort, id]);
    }
  }
  for (const [id, categoryId, name, description, price, diet, sort] of DEMO_ITEMS) {
    await db.run(
      `INSERT INTO menu_items (
         id, restaurant_id, category_id, name, description, price_paise, diet, available, sort_order
       ) VALUES (?, 'rest_demo', ?, ?, ?, ?, ?, 1, ?) ON CONFLICT DO NOTHING`,
      [id, categoryId, name, description, price, diet, sort],
    );
  }
}

async function refreshDemoCopy(db: Sql) {
  await db.run("UPDATE restaurants SET welcome = ? WHERE username = ? AND welcome = ?", [
    DEMO_WELCOME,
    DEMO_USER,
    "Swagat hai. Jo pasand aaye, waiter ko bol den.",
  ]);
  await db.run("UPDATE restaurants SET address = ? WHERE username = ? AND address = ''", [DEMO_ADDRESS, DEMO_USER]);
  await db.run("UPDATE restaurants SET gst_number = ? WHERE username = ? AND gst_number IS NULL", [DEMO_GST, DEMO_USER]);
  await db.run("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?", [
    "Tandoor, light spice",
    "item_demo_paneer",
    "Tandoor, halka masala",
  ]);
  await db.run("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?", [
    "Tandoor, light spice",
    "item_demo_chicken",
    "Tandoor, halka masala",
  ]);
  await db.run("UPDATE menu_items SET description = ? WHERE id = ? AND description = ?", [
    "Home-style tempering",
    "item_demo_dal",
    "Ghar jaisa tadka",
  ]);
}

export async function seedDemo(db: Sql) {
  if (await one(db, "SELECT id FROM restaurants WHERE username = ?", DEMO_USER)) {
    await refreshDemoCopy(db);
    await fillDemoMenu(db);
    return;
  }
  const env = readEnv();
  if (!env.ok) return;

  const now = new Date().toISOString();
  const start = todayIST();
  const end = addDays(start, 364);
  const passwordHash = hashPassword(DEMO_PASSWORD);

  await db.run(
    `INSERT INTO plans (id, name, duration_days, active, note, created_at)
     VALUES (?, ?, ?, 1, ?, ?) ON CONFLICT DO NOTHING`,
    ["plan_demo", "Demo", 365, "Sample restaurant", now],
  );
  await db.run(
    `INSERT INTO restaurants (
       id, name, city, address, owner_name, phone, gst_number, username, password_hash, welcome,
       status, plan_id, plan_starts_at, plan_ends_at, created_at
     ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', 'plan_demo', ?, ?, ?) ON CONFLICT DO NOTHING`,
    [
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
    ],
  );
  await db.run(
    `INSERT INTO qr_codes (id, restaurant_id, label, token, revoked_at, created_at)
     VALUES ('qr_demo_table', 'rest_demo', 'Menu', ?, NULL, ?) ON CONFLICT DO NOTHING`,
    [encryptId("qr_demo_table", env.menuTokenSecret), now],
  );
  await fillDemoMenu(db);
}
