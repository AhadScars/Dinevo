"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { hashPassword, sealSecret } from "../crypto";
import {
  createPlan,
  deletePlan,
  getPlan,
  getRestaurant,
  ensureMenuQr,
  publicMenuTag,
  setRestaurantAccess,
  updatePassword,
  updatePlan,
} from "../db/repo";
import { isIsoDate, todayIST } from "../dates";
import { readEnv } from "../env";
import { blankToNull, type FormState } from "../form";
import { getSession } from "../session";
import type { RestaurantStatus } from "../status";
import { clip, passwordOk } from "../validators";

async function requireAdmin(): Promise<void> {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/login");
}

function refreshAdmin(id?: string): void {
  revalidatePath("/admin");
  revalidatePath("/admin/restaurants");
  revalidatePath("/admin/plans");
  if (id) {
    revalidatePath(`/admin/restaurants/${id}`);
    updateTag(publicMenuTag(id));
  }
  revalidatePath("/owner", "layout");
}

export async function ownerPasswordAction(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const id = clip(formData.get("restaurantId"), 80);
  const restaurant = await getRestaurant(id);
  if (!restaurant) return { error: "Restaurant not found." };
  const password = String(formData.get("password") ?? "");
  if (!passwordOk(password)) return { error: "Use 8 to 72 characters." };
  await updatePassword(id, hashPassword(password), sealSecret(password, env.sessionSecret));
  refreshAdmin(id);
  return { ok: "Password saved. You can tell the owner this password." };
}

export async function planAction(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const intent = String(formData.get("intent") ?? "");
  const name = clip(formData.get("name"), 40);
  const duration = Number(clip(formData.get("durationDays"), 5));
  const note = blankToNull(clip(formData.get("note"), 80));
  const active = formData.get("active") === "1";

  if (intent === "delete") {
    const id = clip(formData.get("planId"), 80);
    const removed = await deletePlan(id);
    refreshAdmin();
    return removed
      ? { ok: "Plan removed." }
      : { error: "This plan is assigned to a restaurant. Turn it off instead of deleting it." };
  }

  if (name.length < 2) return { error: "Enter a plan name." };
  if (!Number.isInteger(duration) || duration < 1 || duration > 3650) {
    return { error: "Enter a duration from 1 to 3650 days." };
  }

  if (intent === "create") {
    await createPlan({ name, durationDays: duration, note });
    refreshAdmin();
    return { ok: "Plan created." };
  }

  if (intent === "update") {
    const id = clip(formData.get("planId"), 80);
    const existing = await getPlan(id);
    if (!existing) return { error: "Plan not found." };
    await updatePlan(id, { name, durationDays: duration, active, note });
    refreshAdmin();
    return { ok: "Plan saved." };
  }

  return { error: "That action is not recognised." };
}

export async function accessAction(_state: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = clip(formData.get("restaurantId"), 80);
  const restaurant = await getRestaurant(id);
  if (!restaurant) return { error: "Restaurant not found." };

  const intent = String(formData.get("intent") ?? "");
  if (intent === "reject") {
    await setRestaurantAccess(id, {
      status: "rejected",
      planId: restaurant.planId,
      planStartsAt: restaurant.planStartsAt,
      planEndsAt: restaurant.planEndsAt,
    });
    refreshAdmin(id);
    return { ok: "Restaurant rejected." };
  }

  if (intent === "suspend") {
    await setRestaurantAccess(id, {
      status: "suspended",
      planId: restaurant.planId,
      planStartsAt: restaurant.planStartsAt,
      planEndsAt: restaurant.planEndsAt,
    });
    refreshAdmin(id);
    return { ok: "Restaurant suspended." };
  }

  if (intent !== "activate") return { error: "That action is not recognised." };

  const planId = clip(formData.get("planId"), 80);
  const start = clip(formData.get("start"), 10);
  const end = clip(formData.get("end"), 10);
  const plan = await getPlan(planId);
  if (!plan) return { error: "Choose a plan." };
  if (!isIsoDate(start) || !isIsoDate(end)) return { error: "Choose a start date and an end date." };
  if (start > end) return { error: "The start date must be on or before the end date." };
  if (end < todayIST()) return { error: "The end date must be today or later." };

  const status: RestaurantStatus = "active";
  await setRestaurantAccess(id, { status, planId, planStartsAt: start, planEndsAt: end });
  await ensureMenuQr(id);
  refreshAdmin(id);
  return { ok: "Restaurant is active. Its menu QR is ready to print." };
}
