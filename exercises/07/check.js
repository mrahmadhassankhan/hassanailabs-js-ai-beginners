// Checks exercise 7. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { greet, average, initials } = await load(import.meta.url);

test('greet("Sara") gives "Hello, Sara!"', () => {
  assert.equal(greet("Sara"), "Hello, Sara!");
});
test('greet("Sara", "Hi") gives "Hi, Sara!"', () => {
  assert.equal(greet("Sara", "Hi"), "Hi, Sara!");
});
test("average([2, 4, 9]) gives 5", () => {
  assert.equal(average([2, 4, 9]), 5);
});
test("average([]) gives 0", () => {
  assert.equal(average([]), 0);
});
test('initials("ada lovelace") gives "AL"', () => {
  assert.equal(initials("ada lovelace"), "AL");
});
test('initials("Grace Brewster Hopper") gives "GBH"', () => {
  assert.equal(initials("Grace Brewster Hopper"), "GBH");
});
