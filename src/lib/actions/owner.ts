"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { hashPassword, sealSecret, verifyPassword } from "../crypto";
import {
  createCategory,
  createItem,
  deleteCategory,
  deleteItem,
  findLogin,
  getRestaurant,
  moveCategory,
  moveItem,
  updateCategory,
  updateItem,
  publicMenuTag,
  updatePassword,
  updateRestaurantProfile,
  type Diet,
  type Portion,
} from "../db/repo";
import { todayIST } from "../dates";
import { readEnv } from "../env";
import { blankToNull, type FormState } from "../form";
import { rupeeToPaise } from "../money";
import { clearSession, getSession } from "../session";
import { canManageMenu } from "../status";
import { categoryPhoto } from "../category-photos";
import { cleanGst, clip, isGst, isPhone, passwordOk } from "../validators";

async function ownerContext() {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (!session || session.role !== "owner") redirect("/login");
  const restaurant = await getRestaurant(session.restaurantId);
  if (!restaurant) {
    await clearSession();
    redirect("/login");
  }
  const today = todayIST();
  return {
    restaurant,
    manageable: canManageMenu(restaurant.status, restaurant.planStartsAt, restaurant.planEndsAt, today),
  };
}

function refreshMenu(restaurantId: string): void {
  revalidatePath("/owner", "layout");
  updateTag(publicMenuTag(restaurantId));
}

function dietOf(value: FormDataEntryValue | null): Diet | null {
  const diet = String(value ?? "");
  if (diet === "veg" || diet === "nonveg") return diet;
  return null;
}

const MAX_SERVING_SIZES = 20;

function portionsFrom(formData: FormData): { portions: Portion[] } | { error: string } {
  const indexes = new Set<number>();
  for (const key of formData.keys()) {
    const match = /^portionLabel(\d+)$/.exec(key);
    if (match) indexes.add(Number(match[1]));
  }
  const portions: Portion[] = [];
  const seen = new Set<string>();
  for (const index of [...indexes].sort((left, right) => left - right)) {
    const label = clip(formData.get(`portionLabel${index}`), 20);
    const priceRaw = String(formData.get(`portionPrice${index}`) ?? "").trim();
    if (!label && !priceRaw) continue;
    if (portions.length >= MAX_SERVING_SIZES) {
      return { error: "You can add up to 20 serving sizes." };
    }
    if (!label || !priceRaw) {
      return { error: "Enter both a name and a price for each serving size, or leave the row blank." };
    }
    const key = label.toLowerCase();
    if (seen.has(key)) return { error: "Each serving size needs a different name." };
    seen.add(key);
    const pricePaise = rupeeToPaise(priceRaw);
    if (pricePaise === null) {
      return { error: "Enter the serving size price in rupees, for example 120 or 99.50." };
    }
    portions.push({ label, pricePaise });
  }
  return { portions };
}

export async function menuAction(_state: FormState, formData: FormData): Promise<FormState> {
  const { restaurant, manageable } = await ownerContext();
  if (!manageable) return { error: "The plan is not active, so the menu cannot be edited." };

  const intent = String(formData.get("intent") ?? "");
  const id = clip(formData.get("id"), 80);

  if (intent === "add-category" || intent === "rename-category") {
    const name = clip(formData.get("name"), 40);
    if (name.length < 2) return { error: "Enter a category name." };
    if (intent === "add-category") {
      const image = categoryPhoto(String(formData.get("image") ?? ""));
      if (!image) return { error: "Choose a category photo." };
      await createCategory(restaurant.id, name, image);
    }
    else {
      const ok = await updateCategory(restaurant.id, id, name);
      if (!ok) return { error: "Category not found." };
    }
    refreshMenu(restaurant.id);
    return { ok: "Category saved." };
  }

  if (intent === "delete-category") {
    const result = await deleteCategory(restaurant.id, id);
    refreshMenu(restaurant.id);
    if (result === "has-items") return { error: "Remove the dishes in this category first." };
    if (result === "missing") return { error: "Category not found." };
    return { ok: "Category removed." };
  }

  if (intent === "move-category" || intent === "move-item") {
    const direction = formData.get("direction") === "-1" ? -1 : 1;
    if (intent === "move-category") await moveCategory(restaurant.id, id, direction);
    else await moveItem(restaurant.id, id, direction);
    refreshMenu(restaurant.id);
    return {};
  }

  if (intent === "delete-item") {
    await deleteItem(restaurant.id, id);
    refreshMenu(restaurant.id);
    return { ok: "Dish removed." };
  }

  if (intent === "add-item" || intent === "update-item") {
    const name = clip(formData.get("name"), 80);
    const description = blankToNull(clip(formData.get("description"), 240));
    const pricePaise = rupeeToPaise(String(formData.get("price") ?? ""));
    const diet = dietOf(formData.get("diet"));
    const categoryId = clip(formData.get("categoryId"), 80);
    const parsedPortions = portionsFrom(formData);
    if ("error" in parsedPortions) return { error: parsedPortions.error };
    if (name.length < 2) return { error: "Enter a dish name." };
    if (pricePaise === null) return { error: "Enter the price in rupees, for example 120 or 99.50." };
    if (!diet) return { error: "Choose veg or non-veg." };
    if (intent === "add-item") {
      const created = await createItem({
        restaurantId: restaurant.id,
        categoryId,
        name,
        description,
        pricePaise,
        diet,
        portions: parsedPortions.portions,
      });
      if (!created) return { error: "Category not found." };
    } else {
      const ok = await updateItem(restaurant.id, id, {
        categoryId,
        name,
        description,
        pricePaise,
        diet,
        available: formData.get("available") === "1",
        portions: parsedPortions.portions,
      });
      if (!ok) return { error: "Dish not found." };
    }
    refreshMenu(restaurant.id);
    return { ok: "Dish saved." };
  }

  return { error: "That action is not recognised." };
}

export async function settingsAction(_state: FormState, formData: FormData): Promise<FormState> {
  const { restaurant } = await ownerContext();
  const intent = String(formData.get("intent") ?? "");

  if (intent === "profile") {
    const name = clip(formData.get("name"), 80);
    const city = clip(formData.get("city"), 60);
    const address = clip(formData.get("address"), 160);
    const phone = clip(formData.get("phone"), 20);
    const gstNumber = cleanGst(formData.get("gstNumber"));
    const welcome = blankToNull(clip(formData.get("welcome"), 160));
    if (name.length < 2) return { error: "Enter the restaurant name." };
    if (city.length < 2) return { error: "Enter the city." };
    if (address.length < 5) return { error: "Enter the restaurant address." };
    if (!isPhone(phone)) return { error: "Enter a valid phone number." };
    if (!isGst(gstNumber)) return { error: "Enter a 15-character GSTIN, or leave it blank." };
    await updateRestaurantProfile(restaurant.id, {
      name,
      city,
      address,
      phone,
      gstNumber: gstNumber || null,
      welcome,
    });
    refreshMenu(restaurant.id);
    return { ok: "Settings saved." };
  }

  if (intent === "password") {
    const current = String(formData.get("current") ?? "");
    const next = String(formData.get("next") ?? "");
    const account = await findLogin(restaurant.username);
    if (!account || !verifyPassword(current, account.passwordHash)) {
      return { error: "The current password is incorrect." };
    }
    if (!passwordOk(next)) return { error: "Use a new password of 8 to 72 characters." };
    const env = readEnv();
    if (!env.ok) redirect("/setup");
    await updatePassword(restaurant.id, hashPassword(next), sealSecret(next, env.sessionSecret));
    return { ok: "Password changed." };
  }

  return { error: "That action is not recognised." };
}
