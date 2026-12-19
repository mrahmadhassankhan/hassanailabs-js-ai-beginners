// Checks exercise 13. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const mod = await load(import.meta.url);

test('VERSION is a named export with the value "1.0"', () => {
  assert.equal(mod.VERSION, "1.0", "VERSION is not exported yet: add export in front of const");
});
test('the default export is summary: summary("Chatbot") gives "Chatbot, version 1.0"', () => {
  assert.equal(typeof mod.default, "function", "there is no default export yet: add export default");
  assert.equal(mod.default("Chatbot"), "Chatbot, version 1.0");
});
test('grade gives "A", "B", "C" and "F" for 95, 80, 60 and 20', () => {
  assert.deepEqual([95, 80, 60, 20].map(mod.grade), ["A", "B", "C", "F"]);
});
test('grade gives "invalid" for -5 and 101', () => {
  assert.equal(mod.grade(-5), "invalid");
  assert.equal(mod.grade(101), "invalid");
});
test('loadSettings() gives { model: "gemini-2.5-flash", maxTurns: 10 }', async () => {
  assert.deepEqual(await mod.loadSettings(), { model: "gemini-2.5-flash", maxTurns: 10 });
});
