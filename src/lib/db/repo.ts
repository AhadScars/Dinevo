import { and, asc, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import { unstable_cache } from "next/cache";
import { randomUUID } from "node:crypto";
import { connection } from "next/server";
import { cache } from "react";
import { decryptId, encryptId, openSecret, safeEqual } from "../crypto";
import { todayIST } from "../dates";
import { readEnv } from "../env";
import { canManageMenu, statusOnDay, type RestaurantStatus } from "../status";
import { db, execRaw } from "./index";
import { categories, contactMessages, menuItemVariants, menuItems, plans, qrCodes, restaurants } from "./schema";

export type Diet = "veg" | "nonveg";

export type Plan = {
  id: string;
  name: string;
  durationDays: number;
  active: boolean;
  note: string | null;
  createdAt: string;
};

export type Restaurant = {
  id: string;
  name: string;
  city: string;
  address: string;
  ownerName: string;
  phone: string;
  gstNumber: string | null;
  username: string;
  welcome: string | null;
  status: RestaurantStatus;
  planId: string | null;
  planStartsAt: string | null;
  planEndsAt: string | null;
  createdAt: string;
};

export type Category = {
  id: string;
  restaurantId: string;
  name: string;
  image: string | null;
  sortOrder: number;
};

export type Portion = {
  label: string;
  pricePaise: number;
};

export type MenuItem = {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  description: string | null;
  pricePaise: number;
  diet: Diet;
  available: boolean;
  sortOrder: number;
  portions: Portion[];
};

export type QrCode = {
  id: string;
  restaurantId: string;
  label: string;
  token: string;
  revokedAt: string | null;
  createdAt: string;
};

type RestaurantRow = typeof restaurants.$inferSelect;

async function gate() {
  await connection();
}

function toRestaurant(row: RestaurantRow): Restaurant {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    address: row.address,
    ownerName: row.ownerName,
    phone: row.phone,
    gstNumber: row.gstNumber,
    username: row.username,
    welcome: row.welcome,
    status: row.status as RestaurantStatus,
    planId: row.planId,
    planStartsAt: row.planStartsAt,
    planEndsAt: row.planEndsAt,
    createdAt: row.createdAt,
  };
}

function toPlan(row: typeof plans.$inferSelect): Plan {
  return { ...row };
}

function toCategory(row: typeof categories.$inferSelect): Category {
  return { ...row };
}

function toItem(row: typeof menuItems.$inferSelect, portions: Portion[] = []): MenuItem {
  return { ...row, diet: row.diet as Diet, portions };
}

function toQr(row: typeof qrCodes.$inferSelect): QrCode {
  return { ...row };
}

function wrote(result: unknown) {
  return Number((result as { changes?: number }).changes ?? 0) > 0;
}

const DAY = /^\d{4}-\d{2}-\d{2}$/;

export async function sweepExpired(today = todayIST()) {
  await gate();
  // A bound update stalls on the pooler and the whole dashboard crashes.
  // The day comes from our clock, so the statement can stay literal.
  if (!DAY.test(today)) return;
  try {
    await execRaw(
      `update restaurants set status = 'expired' where status = 'active' and plan_ends_at is not null and plan_ends_at < '${today}'`,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(message.replace(/postgres(?:ql)?:\/\/\S+/gi, "postgresql://[hidden]").slice(0, 300));
  }
}

export async function restaurantCounts(today = todayIST()) {
  await sweepExpired(today);
  const rows = await db()
    .select({ status: restaurants.status, count: sql<number>`count(*)` })
    .from(restaurants)
    .groupBy(restaurants.status)
    .all();
  const counts: Record<RestaurantStatus | "total", number> = {
    pending: 0,
    active: 0,
    suspended: 0,
    rejected: 0,
    expired: 0,
    total: 0,
  };
  for (const row of rows) {
    const count = Number(row.count);
    counts[row.status as RestaurantStatus] = count;
    counts.total += count;
  }
  return counts;
}

export async function listRestaurants(status?: RestaurantStatus) {
  await sweepExpired();
  const rows = status
    ? await db()
        .select()
        .from(restaurants)
        .where(eq(restaurants.status, status))
        .orderBy(desc(restaurants.createdAt))
        .all()
    : await db().select().from(restaurants).orderBy(desc(restaurants.createdAt)).all();
  return rows.map(toRestaurant);
}

export async function shownDishCounts() {
  await gate();
  const rows = await db()
    .select({
      restaurantId: menuItems.restaurantId,
      shown: sql<number>`sum(case when ${menuItems.available} = 1 then 1 else 0 end)`,
    })
    .from(menuItems)
    .groupBy(menuItems.restaurantId)
    .all();
  return new Map(rows.map((row) => [row.restaurantId, Number(row.shown)]));
}

export async function restaurantIdsWithMenuQr() {
  await gate();
  const rows = await db()
    .select({ restaurantId: qrCodes.restaurantId })
    .from(qrCodes)
    .where(isNull(qrCodes.revokedAt))
    .all();
  return new Set(rows.map((row) => row.restaurantId));
}

export async function getRestaurant(id: string) {
  await sweepExpired();
  const row = await db().select().from(restaurants).where(eq(restaurants.id, id)).get();
  return row ? toRestaurant(row) : null;
}

export async function findLogin(username: string) {
  await gate();
  const row = await db().select().from(restaurants).where(eq(restaurants.username, username)).get();
  if (!row) return null;
  return { ...toRestaurant(row), passwordHash: row.passwordHash };
}

export async function usernameTaken(username: string) {
  await gate();
  const row = await db()
    .select({ id: restaurants.id })
    .from(restaurants)
    .where(eq(restaurants.username, username))
    .get();
  return Boolean(row);
}

export async function createRestaurant(input: {
  name: string;
  city: string;
  address: string;
  ownerName: string;
  phone: string;
  gstNumber: string | null;
  username: string;
  passwordHash: string;
  passwordNote: string;
}) {
  await gate();
  const row: RestaurantRow = {
    id: randomUUID(),
    name: input.name,
    city: input.city,
    address: input.address,
    ownerName: input.ownerName,
    phone: input.phone,
    gstNumber: input.gstNumber,
    username: input.username,
    passwordHash: input.passwordHash,
    passwordNote: input.passwordNote,
    welcome: null,
    status: "pending",
    planId: null,
    planStartsAt: null,
    planEndsAt: null,
    createdAt: new Date().toISOString(),
  };
  await db().insert(restaurants).values(row).run();
  return toRestaurant(row);
}

export async function setRestaurantAccess(
  id: string,
  input: {
    status: RestaurantStatus;
    planId: string | null;
    planStartsAt: string | null;
    planEndsAt: string | null;
  },
) {
  await gate();
  await db().update(restaurants).set(input).where(eq(restaurants.id, id)).run();
}

export async function updateRestaurantProfile(
  id: string,
  input: {
    name: string;
    city: string;
    address: string;
    phone: string;
    gstNumber: string | null;
    welcome: string | null;
  },
) {
  await gate();
  await db().update(restaurants).set(input).where(eq(restaurants.id, id)).run();
}

export async function updatePassword(id: string, passwordHash: string, passwordNote: string) {
  await gate();
  await db().update(restaurants).set({ passwordHash, passwordNote }).where(eq(restaurants.id, id)).run();
}

/** The password the super admin can read. Null until an account is created or the password changes. */
export async function readSavedPassword(id: string): Promise<string | null> {
  await gate();
  const env = readEnv();
  if (!env.ok) return null;
  const row = await db()
    .select({ passwordNote: restaurants.passwordNote })
    .from(restaurants)
    .where(eq(restaurants.id, id))
    .get();
  if (!row?.passwordNote) return null;
  return openSecret(row.passwordNote, env.sessionSecret);
}

export async function listPlans() {
  await gate();
  const rows = await db().select().from(plans).orderBy(desc(plans.createdAt)).all();
  return rows.map(toPlan);
}

export async function getPlan(id: string) {
  await gate();
  const row = await db().select().from(plans).where(eq(plans.id, id)).get();
  return row ? toPlan(row) : null;
}

export async function createPlan(input: { name: string; durationDays: number; note: string | null }) {
  await gate();
  const row = {
    id: randomUUID(),
    name: input.name,
    durationDays: input.durationDays,
    active: true,
    note: input.note,
    createdAt: new Date().toISOString(),
  };
  await db().insert(plans).values(row).run();
  return toPlan(row);
}

export async function updatePlan(
  id: string,
  input: { name: string; durationDays: number; active: boolean; note: string | null },
) {
  await gate();
  await db().update(plans).set(input).where(eq(plans.id, id)).run();
}

export async function deletePlan(id: string) {
  await gate();
  const used = await db().select({ id: restaurants.id }).from(restaurants).where(eq(restaurants.planId, id)).get();
  if (used) return false;
  await db().delete(plans).where(eq(plans.id, id)).run();
  return true;
}

async function categoriesFor(restaurantId: string) {
  const rows = await db()
    .select()
    .from(categories)
    .where(eq(categories.restaurantId, restaurantId))
    .orderBy(asc(categories.sortOrder), asc(categories.name))
    .all();
  return rows.map(toCategory);
}

export async function listCategories(restaurantId: string) {
  await gate();
  return categoriesFor(restaurantId);
}

async function nextCategorySort(restaurantId: string) {
  const row = await db()
    .select({ max: sql<number>`coalesce(max(${categories.sortOrder}), -1)` })
    .from(categories)
    .where(eq(categories.restaurantId, restaurantId))
    .get();
  return Number(row?.max ?? -1) + 1;
}

async function nextItemSort(categoryId: string) {
  const row = await db()
    .select({ max: sql<number>`coalesce(max(${menuItems.sortOrder}), -1)` })
    .from(menuItems)
    .where(eq(menuItems.categoryId, categoryId))
    .get();
  return Number(row?.max ?? -1) + 1;
}

export async function createCategory(restaurantId: string, name: string, image: string) {
  await gate();
  const row = {
    id: randomUUID(),
    restaurantId,
    name,
    image,
    sortOrder: await nextCategorySort(restaurantId),
  };
  await db().insert(categories).values(row).run();
  return toCategory(row);
}

export async function updateCategory(restaurantId: string, id: string, name: string) {
  await gate();
  const result = await db()
    .update(categories)
    .set({ name })
    .where(and(eq(categories.id, id), eq(categories.restaurantId, restaurantId)))
    .run();
  return wrote(result);
}

export async function deleteCategory(restaurantId: string, id: string) {
  await gate();
  const category = await db()
    .select()
    .from(categories)
    .where(and(eq(categories.id, id), eq(categories.restaurantId, restaurantId)))
    .get();
  if (!category) return "missing" as const;
  const item = await db().select({ id: menuItems.id }).from(menuItems).where(eq(menuItems.categoryId, id)).get();
  if (item) return "has-items" as const;
  await db().delete(categories).where(eq(categories.id, id)).run();
  return "ok" as const;
}

async function swapSort<T extends { id: string }>(
  rows: T[],
  id: string,
  direction: -1 | 1,
  write: (id: string, sortOrder: number) => Promise<void>,
) {
  const index = rows.findIndex((row) => row.id === id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= rows.length) return;
  const next = rows.slice();
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  for (let sortOrder = 0; sortOrder < next.length; sortOrder += 1) {
    await write(next[sortOrder].id, sortOrder);
  }
}

export async function moveCategory(restaurantId: string, id: string, direction: -1 | 1) {
  await gate();
  const rows = await listCategories(restaurantId);
  await swapSort(rows, id, direction, async (rowId, sortOrder) => {
    await db().update(categories).set({ sortOrder }).where(eq(categories.id, rowId)).run();
  });
}

async function portionsFor(itemIds: string[]) {
  const grouped = new Map<string, Portion[]>();
  if (itemIds.length === 0) return grouped;
  const rows = await db()
    .select()
    .from(menuItemVariants)
    .where(inArray(menuItemVariants.itemId, itemIds))
    .orderBy(asc(menuItemVariants.sortOrder), asc(menuItemVariants.label))
    .all();
  for (const row of rows) {
    const list = grouped.get(row.itemId) ?? [];
    list.push({ label: row.label, pricePaise: row.pricePaise });
    grouped.set(row.itemId, list);
  }
  return grouped;
}

async function replacePortions(itemId: string, portions: Portion[]) {
  await db().delete(menuItemVariants).where(eq(menuItemVariants.itemId, itemId)).run();
  for (let sortOrder = 0; sortOrder < portions.length; sortOrder += 1) {
    const portion = portions[sortOrder];
    await db()
      .insert(menuItemVariants)
      .values({
        id: randomUUID(),
        itemId,
        label: portion.label,
        pricePaise: portion.pricePaise,
        sortOrder,
      })
      .run();
  }
}

async function itemsFor(restaurantId: string) {
  const rows = await db()
    .select()
    .from(menuItems)
    .where(eq(menuItems.restaurantId, restaurantId))
    .orderBy(asc(menuItems.sortOrder), asc(menuItems.name))
    .all();
  const portions = await portionsFor(rows.map((row) => row.id));
  return rows.map((row) => toItem(row, portions.get(row.id) ?? []));
}

export async function listItems(restaurantId: string) {
  await gate();
  return itemsFor(restaurantId);
}

export async function createItem(input: {
  restaurantId: string;
  categoryId: string;
  name: string;
  description: string | null;
  pricePaise: number;
  diet: Diet;
  portions: Portion[];
}) {
  await gate();
  const category = await db()
    .select()
    .from(categories)
    .where(and(eq(categories.id, input.categoryId), eq(categories.restaurantId, input.restaurantId)))
    .get();
  if (!category) return null;
  const row = {
    id: randomUUID(),
    restaurantId: input.restaurantId,
    categoryId: input.categoryId,
    name: input.name,
    description: input.description,
    pricePaise: input.pricePaise,
    diet: input.diet,
    available: true,
    sortOrder: await nextItemSort(input.categoryId),
  };
  await db().insert(menuItems).values(row).run();
  await replacePortions(row.id, input.portions);
  return toItem(row, input.portions);
}

export async function updateItem(
  restaurantId: string,
  id: string,
  input: {
    categoryId: string;
    name: string;
    description: string | null;
    pricePaise: number;
    diet: Diet;
    available: boolean;
    portions: Portion[];
  },
) {
  await gate();
  const category = await db()
    .select()
    .from(categories)
    .where(and(eq(categories.id, input.categoryId), eq(categories.restaurantId, restaurantId)))
    .get();
  if (!category) return false;
  const { portions, ...fields } = input;
  const result = await db()
    .update(menuItems)
    .set(fields)
    .where(and(eq(menuItems.id, id), eq(menuItems.restaurantId, restaurantId)))
    .run();
  if (!wrote(result)) return false;
  await replacePortions(id, portions);
  return true;
}

export async function deleteItem(restaurantId: string, id: string) {
  await gate();
  const owned = await db()
    .select({ id: menuItems.id })
    .from(menuItems)
    .where(and(eq(menuItems.id, id), eq(menuItems.restaurantId, restaurantId)))
    .get();
  if (!owned) return;
  await db().delete(menuItemVariants).where(eq(menuItemVariants.itemId, id)).run();
  await db()
    .delete(menuItems)
    .where(and(eq(menuItems.id, id), eq(menuItems.restaurantId, restaurantId)))
    .run();
}

export async function moveItem(restaurantId: string, id: string, direction: -1 | 1) {
  await gate();
  const item = await db()
    .select()
    .from(menuItems)
    .where(and(eq(menuItems.id, id), eq(menuItems.restaurantId, restaurantId)))
    .get();
  if (!item) return;
  const rows = await db()
    .select()
    .from(menuItems)
    .where(eq(menuItems.categoryId, item.categoryId))
    .orderBy(asc(menuItems.sortOrder), asc(menuItems.name))
    .all();
  await swapSort(rows.map((row) => toItem(row)), id, direction, async (rowId, sortOrder) => {
    await db().update(menuItems).set({ sortOrder }).where(eq(menuItems.id, rowId)).run();
  });
}

function menuSecret() {
  const env = readEnv();
  if (!env.ok) throw new Error("Menu token secret is missing.");
  return env.menuTokenSecret;
}

export async function listQrCodes(restaurantId: string) {
  await gate();
  const rows = await db()
    .select()
    .from(qrCodes)
    .where(eq(qrCodes.restaurantId, restaurantId))
    .orderBy(desc(qrCodes.createdAt))
    .all();
  return rows.map(toQr);
}

export async function getOwnedQr(restaurantId: string, id: string) {
  await gate();
  const row = await db()
    .select()
    .from(qrCodes)
    .where(and(eq(qrCodes.id, id), eq(qrCodes.restaurantId, restaurantId)))
    .get();
  return row ? toQr(row) : null;
}

export async function getMenuQr(restaurantId: string) {
  await gate();
  const row = await db()
    .select()
    .from(qrCodes)
    .where(and(eq(qrCodes.restaurantId, restaurantId), isNull(qrCodes.revokedAt)))
    .orderBy(asc(qrCodes.createdAt))
    .get();
  return row ? toQr(row) : null;
}

/** Approval creates the one menu QR. A later approval keeps the same code. */
export async function ensureMenuQr(restaurantId: string) {
  const existing = await getMenuQr(restaurantId);
  if (existing) return existing;
  return createQrCode(restaurantId, "Menu");
}

export async function createQrCode(restaurantId: string, label: string) {
  await gate();
  const id = randomUUID();
  const row = {
    id,
    restaurantId,
    label,
    token: encryptId(id, menuSecret()),
    revokedAt: null,
    createdAt: new Date().toISOString(),
  };
  await db().insert(qrCodes).values(row).run();
  return toQr(row);
}

export type PublicMenu = {
  restaurantName: string;
  address: string;
  phone: string;
  gstNumber: string | null;
  welcome: string | null;
  categories: {
    id: string;
    name: string;
    image: string | null;
    items: {
      id: string;
      name: string;
      description: string | null;
      pricePaise: number;
      diet: Diet;
      portions: Portion[];
    }[];
  }[];
};

const PUBLIC_MENU_SECONDS = 60;

/** Owner and super-admin saves pass this to updateTag so the saved menu drops at once. */
export function publicMenuTag(restaurantId: string) {
  return `public-menu-${restaurantId}`;
}

async function readPublicQr(qrId: string) {
  const qr = await db().select().from(qrCodes).where(eq(qrCodes.id, qrId)).get();
  if (!qr) return null;
  return {
    id: qr.id,
    restaurantId: qr.restaurantId,
    token: qr.token,
    revokedAt: qr.revokedAt,
  };
}

function cachedPublicQr(qrId: string) {
  return unstable_cache(() => readPublicQr(qrId), ["public-qr", qrId], {
    revalidate: PUBLIC_MENU_SECONDS,
  })();
}

function placeLine(address: string, city: string) {
  const street = address.trim();
  const town = city.trim();
  if (!street) return town;
  if (!town || street.toLowerCase().includes(town.toLowerCase())) return street;
  return `${street}, ${town}`;
}

async function readPublicMenu(restaurantId: string, today: string): Promise<PublicMenu | null> {
  const restaurant = await db().select().from(restaurants).where(eq(restaurants.id, restaurantId)).get();
  if (!restaurant) return null;
  const status = statusOnDay(restaurant.status as RestaurantStatus, restaurant.planEndsAt, today);
  if (!canManageMenu(status, restaurant.planStartsAt, restaurant.planEndsAt, today)) return null;
  const groups = await categoriesFor(restaurant.id);
  const items = (await itemsFor(restaurant.id)).filter((item) => item.available);
  return {
    restaurantName: restaurant.name,
    address: placeLine(restaurant.address, restaurant.city),
    phone: restaurant.phone,
    gstNumber: restaurant.gstNumber,
    welcome: restaurant.welcome,
    categories: groups
      .map((category) => ({
        id: category.id,
        name: category.name,
        image: category.image,
        items: items
          .filter((item) => item.categoryId === category.id)
          .map((item) => ({
            id: item.id,
            name: item.name,
            description: item.description,
            pricePaise: item.pricePaise,
            diet: item.diet,
            portions: item.portions,
          })),
      }))
      .filter((category) => category.items.length > 0),
  };
}

function cachedPublicMenu(restaurantId: string, today: string) {
  return unstable_cache(() => readPublicMenu(restaurantId, today), ["public-menu", restaurantId, today], {
    revalidate: PUBLIC_MENU_SECONDS,
    tags: [publicMenuTag(restaurantId)],
  })();
}

export const resolvePublicMenu = cache(async (token: string, today = todayIST()): Promise<PublicMenu | null> => {
  const env = readEnv();
  if (!env.ok) return null;
  const id = decryptId(token, env.menuTokenSecret);
  if (!id) return null;
  const qr = await cachedPublicQr(id);
  // A regenerated code still decrypts to the same id. Only the stored token is valid.
  if (!qr || qr.revokedAt || !safeEqual(qr.token, token)) return null;
  return cachedPublicMenu(qr.restaurantId, today);
});

export type ContactMessage = {
  id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
};

let contactTableReady: Promise<void> | null = null;

function ensureContactTable() {
  contactTableReady ??= execRaw(`CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`).catch((error) => {
    contactTableReady = null;
    throw error;
  });
  return contactTableReady;
}

export async function saveContactMessage(input: { name: string; phone: string; message: string }) {
  await gate();
  await ensureContactTable();
  await db()
    .insert(contactMessages)
    .values({
      id: randomUUID(),
      name: input.name,
      phone: input.phone,
      message: input.message,
      createdAt: new Date().toISOString(),
    })
    .run();
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  await gate();
  await ensureContactTable();
  return db().select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).all();
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  await gate();
  await ensureContactTable();
  const existing = await db().select({ id: contactMessages.id }).from(contactMessages).where(eq(contactMessages.id, id)).get();
  if (!existing) return false;
  await db().delete(contactMessages).where(eq(contactMessages.id, id)).run();
  return true;
}
