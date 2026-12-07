import assert from "node:assert/strict";
import test from "node:test";
import { decryptId, encryptId, hashPassword, openSecret, openSession, safeEqual, sealSecret, sealSession, verifyPassword } from "./crypto.ts";

const secret = "menu-token-secret-test";

test("password round trip", () => {
  const stored = hashPassword("correct horse");
  assert.equal(verifyPassword("correct horse", stored), true);
  assert.equal(verifyPassword("wrong horse", stored), false);
  assert.equal(verifyPassword("correct horse", "nope"), false);
});

test("saved password opens only with the same secret", () => {
  const sealed = sealSecret("table-pass-1", secret);
  assert.equal(sealed.includes("table-pass-1"), false);
  assert.equal(openSecret(sealed, secret), "table-pass-1");
  assert.equal(openSecret(sealed, "other-secret-value-here"), null);
  assert.equal(openSecret("pw1.not-really", secret), null);
  assert.notEqual(sealSecret("table-pass-1", secret), sealed);
});

test("safeEqual ignores length leaks", () => {
  assert.equal(safeEqual("admin", "admin"), true);
  assert.equal(safeEqual("admin", "admin2"), false);
});

test("menu token hides the id and rejects tampering", () => {
  const id = "6f0b9c3e-1a2b-4c5d-8e9f-abcdef012345";
  const restaurantId = "restaurant-should-not-appear";
  const token = encryptId(id, secret);
  assert.equal(decryptId(token, secret), id);
  assert.equal(token.includes(id), false);
  assert.equal(token.includes(restaurantId), false);
  const again = encryptId(id, secret);
  assert.notEqual(token, again);
  assert.equal(decryptId(again, secret), id);
  assert.equal(decryptId(token.slice(0, -2) + "aa", secret), null);
  assert.equal(decryptId("not-a-token", secret), null);
  assert.equal(decryptId(token, "other-secret-value-here"), null);
});

test("session seal expires and rejects a bad signature", () => {
  const token = sealSession({ role: "owner", restaurantId: "r1", exp: 5_000 }, secret);
  assert.deepEqual(openSession(token, secret, 4_000), {
    role: "owner",
    restaurantId: "r1",
    exp: 5_000,
  });
  assert.equal(openSession(token, secret, 5_000), null);
  assert.equal(openSession(token + "x", secret, 4_000), null);
  const admin = sealSession({ role: "admin", exp: 9_000 }, secret);
  assert.equal(openSession(admin, secret, 1)?.role, "admin");
});
