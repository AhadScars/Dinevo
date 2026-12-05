import { redirect } from "next/navigation";
import { getRestaurant } from "./db/repo";
import { readEnv, type AppEnv } from "./env";
import { clearSession, getSession } from "./session";
import type { Restaurant } from "./db/repo";

export async function requireReady(): Promise<AppEnv> {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  return env;
}

export async function requireAdminPage(): Promise<void> {
  await requireReady();
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/login");
}

export async function requireOwnerPage(): Promise<Restaurant> {
  await requireReady();
  const session = await getSession();
  if (!session || session.role !== "owner") redirect("/login");
  const restaurant = await getRestaurant(session.restaurantId);
  if (!restaurant) {
    await clearSession();
    redirect("/login");
  }
  return restaurant;
}
