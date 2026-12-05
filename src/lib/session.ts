import { cookies } from "next/headers";
import { openSession, sealSession, type SessionPayload } from "./crypto";
import { readEnv } from "./env";

const COOKIE = "dinevo_session";
const MAX_AGE = 60 * 60 * 24 * 7;

export type Session = { role: "admin" } | { role: "owner"; restaurantId: string };

export async function getSession(): Promise<Session | null> {
  const env = readEnv();
  if (!env.ok) return null;
  const jar = await cookies();
  const raw = jar.get(COOKIE)?.value;
  if (!raw) return null;
  const payload = openSession(raw, env.sessionSecret);
  if (!payload) return null;
  if (payload.role === "admin") return { role: "admin" };
  return { role: "owner", restaurantId: payload.restaurantId };
}

export async function setSession(session: Session): Promise<void> {
  const env = readEnv();
  if (!env.ok) return;
  const exp = Date.now() + MAX_AGE * 1000;
  const payload: SessionPayload =
    session.role === "admin"
      ? { role: "admin", exp }
      : { role: "owner", restaurantId: session.restaurantId, exp };
  const jar = await cookies();
  jar.set(COOKIE, sealSession(payload, env.sessionSecret), {
    httpOnly: true,
    sameSite: "lax",
    secure: env.appUrl.startsWith("https://"),
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function clearSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}
