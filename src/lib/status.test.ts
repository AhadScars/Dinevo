import assert from "node:assert/strict";
import test from "node:test";
import { addDays, daysUntil, endsWithinDays, isIsoDate } from "./dates.ts";
import { canManageMenu, isEmptyOpenMenu, statusOnDay } from "./status.ts";

test("calendar dates", () => {
  assert.equal(addDays("2026-12-04", 6), "2026-12-10");
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
  assert.equal(isIsoDate("2026-02-31"), false);
  assert.equal(isIsoDate("2026-12-04"), true);
});

test("plan gate", () => {
  assert.equal(statusOnDay("active", "2026-12-03", "2026-12-04"), "expired");
  assert.equal(statusOnDay("active", "2026-12-04", "2026-12-04"), "active");
  assert.equal(statusOnDay("suspended", "2026-12-01", "2026-12-04"), "suspended");
  assert.equal(canManageMenu("active", "2026-12-04", "2026-12-10", "2026-12-04"), true);
  assert.equal(canManageMenu("active", "2026-12-05", "2026-12-10", "2026-12-04"), false);
  assert.equal(canManageMenu("pending", "2026-12-04", "2026-12-10", "2026-12-04"), false);
  assert.equal(canManageMenu("active", null, "2026-12-10", "2026-12-04"), false);
});

test("needs attention windows", () => {
  assert.equal(daysUntil("2026-12-05", "2026-12-05"), 0);
  assert.equal(daysUntil("2026-12-05", "2026-12-12"), 7);
  assert.equal(endsWithinDays("2026-12-05", "2026-12-05", 7), true);
  assert.equal(endsWithinDays("2026-12-12", "2026-12-05", 7), true);
  assert.equal(endsWithinDays("2026-12-13", "2026-12-05", 7), false);
  assert.equal(endsWithinDays("2026-12-04", "2026-12-05", 7), false);
  assert.equal(endsWithinDays(null, "2026-12-05", 7), false);
  assert.equal(isEmptyOpenMenu("active", "2026-12-04", "2027-12-03", "2026-12-05", true, 0), true);
  assert.equal(isEmptyOpenMenu("active", "2026-12-04", "2027-12-03", "2026-12-05", true, 2), false);
  assert.equal(isEmptyOpenMenu("active", "2026-12-04", "2027-12-03", "2026-12-05", false, 0), false);
  assert.equal(isEmptyOpenMenu("active", "2026-12-06", "2027-12-03", "2026-12-05", true, 0), false);
  assert.equal(isEmptyOpenMenu("pending", "2026-12-04", "2027-12-03", "2026-12-05", true, 0), false);
  assert.equal(isEmptyOpenMenu("rejected", "2026-12-04", "2027-12-03", "2026-12-05", true, 0), false);
});
