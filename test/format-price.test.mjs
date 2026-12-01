import assert from "node:assert/strict";
import test from "node:test";
import { formatPrice } from "../lib/format-price.ts";

test("formats checkout amounts in pounds with two decimal places", () => {
  assert.equal(formatPrice(1234.5), "£1,234.50");
  assert.equal(formatPrice(0), "£0.00");
  assert.equal(formatPrice(0.01), "£0.01");
});
