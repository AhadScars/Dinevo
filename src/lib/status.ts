export const STATUSES = ["pending", "active", "suspended", "rejected", "expired"] as const;

export type RestaurantStatus = (typeof STATUSES)[number];

export function isStatus(value: string): value is RestaurantStatus {
  return (STATUSES as readonly string[]).includes(value);
}

/** Active plans whose end date has passed become expired. No cron. */
export function statusOnDay(
  status: RestaurantStatus,
  planEndsAt: string | null,
  today: string,
): RestaurantStatus {
  if (status === "active" && planEndsAt && planEndsAt < today) return "expired";
  return status;
}

/** The public menu is open, a QR exists, and no dish is visible to guests. */
export function isEmptyOpenMenu(
  status: RestaurantStatus,
  planStartsAt: string | null,
  planEndsAt: string | null,
  today: string,
  hasQr: boolean,
  shownDishes: number,
): boolean {
  return canManageMenu(status, planStartsAt, planEndsAt, today) && hasQr && shownDishes === 0;
}

export function canManageMenu(
  status: RestaurantStatus,
  planStartsAt: string | null,
  planEndsAt: string | null,
  today: string,
): boolean {
  if (status !== "active" || !planStartsAt || !planEndsAt) return false;
  return planStartsAt <= today && today <= planEndsAt;
}

export function ownerBlockMessage(
  status: RestaurantStatus,
  planStartsAt: string | null,
  planEndsAt: string | null,
  today: string,
  formatDay: (iso: string) => string,
): string | null {
  if (status === "pending") {
    return "This registration is pending. The menu opens after a super admin approves it.";
  }
  if (status === "rejected") {
    return "This registration was rejected. Contact DigiHub Solutions.";
  }
  if (status === "suspended") {
    return "This account is suspended. The menu and QR code are closed.";
  }
  if (status === "expired") {
    return "The plan has ended. The menu opens again when a super admin extends it.";
  }
  if (status === "active" && planStartsAt && planStartsAt > today) {
    return `The plan starts on ${formatDay(planStartsAt)}. The menu stays closed until then.`;
  }
  if (status === "active" && planEndsAt) {
    return null;
  }
  return "No plan is assigned yet. A super admin will set the validity.";
}
