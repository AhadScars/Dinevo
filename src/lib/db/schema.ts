import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const plans = sqliteTable("plans", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  durationDays: integer("duration_days").notNull(),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  note: text("note"),
  createdAt: text("created_at").notNull(),
});

export const restaurants = sqliteTable("restaurants", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull().default(""),
  ownerName: text("owner_name").notNull(),
  phone: text("phone").notNull(),
  gstNumber: text("gst_number"),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  passwordNote: text("password_note"),
  welcome: text("welcome"),
  status: text("status").notNull(),
  planId: text("plan_id"),
  planStartsAt: text("plan_starts_at"),
  planEndsAt: text("plan_ends_at"),
  createdAt: text("created_at").notNull(),
});

export const categories = sqliteTable("categories", {
  id: text("id").primaryKey(),
  restaurantId: text("restaurant_id").notNull(),
  name: text("name").notNull(),
  image: text("image"),
  sortOrder: integer("sort_order").notNull(),
});

export const menuItems = sqliteTable("menu_items", {
  id: text("id").primaryKey(),
  restaurantId: text("restaurant_id").notNull(),
  categoryId: text("category_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  pricePaise: integer("price_paise").notNull(),
  diet: text("diet").notNull(),
  available: integer("available", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull(),
});

/** Optional size rows. The label is whatever the restaurant types. */
export const menuItemVariants = sqliteTable("menu_item_variants", {
  id: text("id").primaryKey(),
  itemId: text("item_id").notNull(),
  label: text("label").notNull(),
  pricePaise: integer("price_paise").notNull(),
  sortOrder: integer("sort_order").notNull(),
});

export const contactMessages = sqliteTable("contact_messages", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  message: text("message").notNull(),
  createdAt: text("created_at").notNull(),
});

export const qrCodes = sqliteTable("qr_codes", {
  id: text("id").primaryKey(),
  restaurantId: text("restaurant_id").notNull(),
  label: text("label").notNull(),
  token: text("token").notNull().unique(),
  revokedAt: text("revoked_at"),
  createdAt: text("created_at").notNull(),
});
