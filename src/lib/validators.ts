export function clip(value: FormDataEntryValue | null, max: number): string {
  return String(value ?? "").trim().slice(0, max);
}

export function cleanEmail(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim().toLowerCase();
}

export function isEmail(value: string): boolean {
  return value.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function cleanUsername(value: FormDataEntryValue | null): string {
  return String(value ?? "").trim().toLowerCase();
}

export function isUsername(value: string): boolean {
  return /^[a-z][a-z0-9_]{2,15}$/.test(value);
}

export function cleanGst(value: FormDataEntryValue | null): string {
  return clip(value, 20).toUpperCase().replace(/\s+/g, "");
}

export function isGst(value: string): boolean {
  return value === "" || /^[0-9]{2}[A-Z0-9]{13}$/.test(value);
}

export function isPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 && value.length <= 20;
}

export function passwordOk(value: string): boolean {
  return value.length >= 8 && value.length <= 72;
}
