// Checks exercise 5. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const { out, err, code } = await output(import.meta.url);
const lines = out.trim().split("\n");

test("the program runs to the end without an error", () => {
  const first = err.split("\n").find((l) => /Error/.test(l));
  assert.ok(code === 0, first ?? "the program stopped early");
});

test("line 1 is the whole list: tea, milk, bread, eggs", () => {
  assert.equal(lines[0], "tea, milk, bread, eggs");
});

test("lines 2 to 5 number every item", () => {
  assert.deepEqual(lines.slice(1, 5), ["1. tea", "2. milk", "3. bread", "4. eggs"]);
});

test("the last line counts 1 long name (bread)", () => {
  assert.equal(lines[5], "Long names: 1");
});
