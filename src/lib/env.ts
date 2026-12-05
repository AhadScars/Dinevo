export type AppEnv = {
  ok: true;
  adminId: string;
  adminPassword: string;
  sessionSecret: string;
  menuTokenSecret: string;
  databasePath: string;
  appUrl: string;
  supabaseUrl: string;
  supabasePublishableKey: string;
  supabaseSecretKey: string;
  supabaseJwksUrl: string;
  supabaseDbUrl: string;
};

export type EnvProblem = {
  ok: false;
  problems: string[];
};

const MIN_SECRET = 16;

export function readEnv(source: NodeJS.ProcessEnv = process.env): AppEnv | EnvProblem {
  const adminId = source.ADMIN_ID?.trim() ?? "";
  const adminPassword = source.ADMIN_PASSWORD ?? "";
  const sessionSecret = source.SESSION_SECRET ?? "";
  const menuTokenSecret = source.MENU_TOKEN_SECRET ?? "";
  const databasePath = source.DATABASE_PATH?.trim() || "./data/dinevo.sqlite";
  const appUrl = (source.APP_URL?.trim() || "http://localhost:3000").replace(/\/$/, "");
  const supabaseUrl = source.SUPABASE_URL?.trim() ?? "";
  const supabasePublishableKey = source.SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
  const supabaseSecretKey = source.SUPABASE_SECRET_KEY?.trim() ?? "";
  const supabaseJwksUrl = source.SUPABASE_JWKS_URL?.trim() ?? "";
  const rawDbUrl = source.SUPABASE_DB_URL?.trim() ?? "";
  const supabaseDbUrl =
    rawDbUrl.includes("YOUR-DATABASE-PASSWORD") || rawDbUrl.includes("APNA-PASSWORD") ? "" : rawDbUrl;

  const problems: string[] = [];
  if (!adminId) problems.push("ADMIN_ID is empty.");
  if (adminPassword.length < MIN_SECRET) {
    problems.push(`ADMIN_PASSWORD must be at least ${MIN_SECRET} characters.`);
  }
  if (sessionSecret.length < MIN_SECRET) {
    problems.push(`SESSION_SECRET must be at least ${MIN_SECRET} characters.`);
  }
  if (menuTokenSecret.length < MIN_SECRET) {
    problems.push(`MENU_TOKEN_SECRET must be at least ${MIN_SECRET} characters.`);
  }

  if (problems.length > 0) return { ok: false, problems };

  return {
    ok: true,
    adminId,
    adminPassword,
    sessionSecret,
    menuTokenSecret,
    databasePath,
    appUrl,
    supabaseUrl,
    supabasePublishableKey,
    supabaseSecretKey,
    supabaseJwksUrl,
    supabaseDbUrl,
  };
}
