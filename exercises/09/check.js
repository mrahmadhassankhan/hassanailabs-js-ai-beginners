// Checks exercise 9. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { total, firstWord, safeParse, checkAge } = await load(import.meta.url);

test("total([5, 10, 20]) gives 35", () => {
  assert.equal(total([5, 10, 20]), 35);
});
test("total([]) gives 0", () => {
  assert.equal(total([]), 0);
});
test('firstWord("hello big world") gives "HELLO"', () => {
  assert.equal(firstWord("hello big world"), "HELLO");
});
test(`safeParse('{"a": 1}') gives { a: 1 }`, () => {
  assert.deepEqual(safeParse('{"a": 1}'), { a: 1 });
});
test('safeParse("{bad") gives null instead of crashing', () => {
  assert.equal(safeParse("{bad"), null);
});
test("checkAge(30) gives 30", () => {
  assert.equal(checkAge(30), 30);
});
test('checkAge(-5) throws "Age cannot be negative"', () => {
  assert.throws(() => checkAge(-5), { message: "Age cannot be negative" }, "checkAge(-5) should throw, but it did not");
});
