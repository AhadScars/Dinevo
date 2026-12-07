"use server";

import { redirect } from "next/navigation";
import { hashPassword, safeEqual, sealSecret, verifyPassword } from "../crypto";
import { createRestaurant, findLogin, usernameTaken } from "../db/repo";
import { readEnv } from "../env";
import { isUnique, type FormState } from "../form";
import { loginBlocked, loginFailed, loginSucceeded } from "../login-limit";
import { clearSession, getSession, setSession } from "../session";
import { cleanGst, cleanUsername, clip, isGst, isPhone, isUsername, passwordOk } from "../validators";

export async function loginAction(_state: FormState, formData: FormData): Promise<FormState> {
  const env = readEnv();
  if (!env.ok) redirect("/setup");

  const username = clip(formData.get("username"), 32);
  const password = String(formData.get("password") ?? "");
  if (!username || !password) return { error: "Enter a username and password." };

  const key = username.toLowerCase();
  if (loginBlocked(key)) return { error: "Too many attempts. Try again in 15 minutes." };

  if (safeEqual(username, env.adminId)) {
    if (!safeEqual(password, env.adminPassword)) {
      loginFailed(key);
      return { error: "That username or password is incorrect." };
    }
    loginSucceeded(key);
    await setSession({ role: "admin" });
    redirect("/admin");
  }

  let account: Awaited<ReturnType<typeof findLogin>>;
  try {
    account = await findLogin(key);
  } catch {
    return { error: "Could not reach the restaurant list. Try again in a moment." };
  }
  if (!account || !verifyPassword(password, account.passwordHash)) {
    loginFailed(key);
    return { error: "That username or password is incorrect." };
  }
  loginSucceeded(key);
  await setSession({ role: "owner", restaurantId: account.id });
  redirect("/owner");
}

export async function registerAction(_state: FormState, formData: FormData): Promise<FormState> {
  const env = readEnv();
  if (!env.ok) redirect("/setup");
  const session = await getSession();
  if (session?.role !== "admin") return { error: "Only Scanora can open a restaurant account." };

  const name = clip(formData.get("name"), 80);
  const city = clip(formData.get("city"), 60);
  const address = clip(formData.get("address"), 160);
  const ownerName = clip(formData.get("ownerName"), 80);
  const phone = clip(formData.get("phone"), 20);
  const gstNumber = cleanGst(formData.get("gstNumber"));
  const username = cleanUsername(formData.get("username"));
  const password = String(formData.get("password") ?? "");

  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = "Enter the restaurant name.";
  if (address.length < 5) fields.address = "Enter the restaurant address.";
  if (city.length < 2) fields.city = "Enter the city.";
  if (ownerName.length < 2) fields.ownerName = "Enter the owner name.";
  if (!isPhone(phone)) fields.phone = "Enter a valid phone number.";
  if (!isGst(gstNumber)) fields.gstNumber = "Use 15 characters, or leave this blank.";
  if (!isUsername(username)) fields.username = "3–16 characters. Start with a letter. Then letters, numbers, or underscores.";
  else if (username === env.adminId.toLowerCase()) fields.username = "That username is not available.";
  if (!passwordOk(password)) fields.password = "Use 8 to 72 characters.";
  if (Object.keys(fields).length > 0) return { fields };

  if (await usernameTaken(username)) return { fields: { username: "That username is already taken." } };

  let restaurantId = "";
  try {
    const restaurant = await createRestaurant({
      name,
      city,
      address,
      ownerName,
      phone,
      gstNumber: gstNumber || null,
      username,
      passwordHash: hashPassword(password),
      passwordNote: sealSecret(password, env.sessionSecret),
    });
    restaurantId = restaurant.id;
  } catch (error) {
    if (isUnique(error)) return { fields: { username: "That username is already taken." } };
    throw error;
  }
  redirect(`/admin/restaurants/${restaurantId}`);
}

export async function logoutAction(): Promise<void> {
  await clearSession();
  redirect("/login");
}
