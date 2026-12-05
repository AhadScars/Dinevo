import assert from "node:assert/strict";
import test from "node:test";
import { formatRupee, paiseToInput, rupeeToPaise } from "./money.ts";

test("rupee strings become paise", () => {
  assert.equal(rupeeToPaise("120"), 12000);
  assert.equal(rupeeToPaise("120.5"), 12050);
  assert.equal(rupeeToPaise("120.50"), 12050);
  assert.equal(rupeeToPaise("1,200"), 120000);
  assert.equal(rupeeToPaise("0"), 0);
  assert.equal(rupeeToPaise(""), null);
  assert.equal(rupeeToPaise("12.555"), null);
  assert.equal(rupeeToPaise("-1"), null);
  assert.equal(rupeeToPaise("abc"), null);
});

test("format rupee", () => {
  assert.match(formatRupee(12000).replace(/\s/g, ""), /₹120$/);
  assert.match(formatRupee(12050).replace(/\s/g, ""), /₹120\.50$/);
  assert.equal(paiseToInput(12000), "120");
  assert.equal(paiseToInput(12050), "120.50");
});
