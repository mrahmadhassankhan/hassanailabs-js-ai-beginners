// Checks exercise 2. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const { out, err, code } = await output(import.meta.url);
const lines = out.trim().split("\n");

test("the program runs to the end without an error", () => {
  const first = err.split("\n").find((l) => /Error/.test(l));
  assert.ok(code === 0, first ?? "the program stopped early");
});

test("line 1 looks like: Hi Sara! Topic: AI. Level: BEGINNER.", () => {
  const ok = /^Hi [^_\s][^_]*! Topic: [^_\s][^_]*\. Level: BEGINNER\.$/.test(lines[0] ?? "");
  assert.ok(ok, `line 1 is: ${lines[0] || "(nothing)"}`);
});

test("line 2 is the number of characters in line 1", () => {
  const want = String((lines[0] ?? "").length);
  assert.ok(lines[1] === want, `line 2 should be ${want}, but it is ${lines[1] || "missing"}`);
});
