const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 8;

const fails = new Map<string, { count: number; reset: number }>();

export function loginBlocked(key: string): boolean {
  const row = fails.get(key);
  if (!row) return false;
  if (Date.now() > row.reset) {
    fails.delete(key);
    return false;
  }
  return row.count >= MAX_FAILS;
}

export function loginFailed(key: string): void {
  const now = Date.now();
  const row = fails.get(key);
  if (!row || now > row.reset) {
    fails.set(key, { count: 1, reset: now + WINDOW_MS });
    return;
  }
  row.count += 1;
}

export function loginSucceeded(key: string): void {
  fails.delete(key);
}
