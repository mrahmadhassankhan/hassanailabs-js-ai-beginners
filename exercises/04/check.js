// Checks exercise 4. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { output } from "../_check.js";

const cases = [
  [["10", "Mon"], "young ticket: 5"],
  [["12", "Sun"], "young ticket: 6"],
  [["70", "Tue"], "adult ticket: 4"],
  [["30", "Sat"], "adult ticket: 11"],
  [["15", "Tue"], "young ticket: 8"],
];

for (const [args, want] of cases) {
  test(`age ${args[0]} on ${args[1]} prints: ${want}`, async () => {
    const { out, err, code } = await output(import.meta.url, args);
    const first = err.split("\n").find((l) => /Error/.test(l));
    assert.ok(code === 0, first ?? "the program stopped early");
    assert.equal(out.trim(), want);
  });
}
