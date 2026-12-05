import { resolveEnv } from "@supabase/server/core";
import { readEnv } from "./env";

/** True only after the four Supabase fields in .env are filled. */
export function supabaseReady() {
  const env = readEnv();
  return (
    env.ok &&
    env.supabaseUrl.length > 0 &&
    env.supabasePublishableKey.length > 0 &&
    env.supabaseSecretKey.length > 0 &&
    env.supabaseJwksUrl.length > 0
  );
}

/** Reads the Supabase project settings. Returns null until the keys are filled. */
export function supabaseSettings() {
  const env = readEnv();
  if (!env.ok || !supabaseReady()) return null;
  let jwks: URL;
  try {
    jwks = new URL(env.supabaseJwksUrl);
  } catch {
    return null;
  }
  const resolved = resolveEnv({
    url: env.supabaseUrl,
    publishableKeys: { default: env.supabasePublishableKey },
    secretKeys: { default: env.supabaseSecretKey },
    jwks,
  });
  if (resolved.error) return null;
  return resolved.data;
}
