// Checks exercise 3. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const { out, err, code } = await output(import.meta.url);
const lines = out.trim().split("\n");

test("the program runs to the end without an error", () => {
  const first = err.split("\n").find((l) => /Error/.test(l));
  assert.ok(code === 0, first ?? "the program stopped early");
});

test("line 1 is the total with 2 decimals", () => {
  assert.equal(lines[0], "Total: 96.25");
});

test("line 2 is each share, rounded up to a cent", () => {
  assert.equal(lines[1], "Each: 24.07");
});

test("line 3 shares 17 sweets and shows the remainder", () => {
  assert.equal(lines[2], "Sweets each: 4, left over: 1");
});
