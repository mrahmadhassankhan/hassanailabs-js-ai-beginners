// Checks exercise 6. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const { out, err, code } = await output(import.meta.url);
const lines = out.trim().split("\n");

test("the program runs to the end without an error", () => {
  const first = err.split("\n").find((l) => /Error/.test(l));
  assert.ok(code === 0, first ?? "the program stopped early");
});

test("line 1 is the reply text", () => {
  assert.equal(lines[0], "Paris is the capital of France.");
});

test("line 2 shows the tokens: 9 in, 8 out", () => {
  assert.equal(lines[1], "Tokens: 9 in, 8 out");
});

test("line 3 falls back to none", () => {
  assert.equal(lines[2], "Safety: none");
});
