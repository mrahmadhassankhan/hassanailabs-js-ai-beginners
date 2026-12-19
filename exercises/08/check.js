// Checks exercise 8. Run: node check.js   (checks starter.js)
import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../_check.js";

const { countWords, unique, saveChat, loadChat, daysBetween } = await load(import.meta.url);
const chat = [{ role: "user", text: "Hi" }, { role: "model", text: "Hello!" }];

test('countWords("the cat and the hat") counts "the" twice', () => {
  const m = countWords("the cat and the hat");
  assert.ok(m instanceof Map, "countWords must return a Map");
  assert.equal(m.get("the"), 2);
  assert.equal(m.size, 4);
});
test('unique(["ai", "js", "ai"]) gives ["ai", "js"]', () => {
  assert.deepEqual(unique(["ai", "js", "ai"]), ["ai", "js"]);
});
test("saveChat gives JSON text with 2-space indentation", () => {
  const text = saveChat(chat);
  assert.equal(typeof text, "string", "saveChat must return text");
  assert.ok(text.includes('\n    "role": "user"'), "the JSON is not indented with 2 spaces");
});
test("loadChat(saveChat(chat)) gives the same chat back", () => {
  assert.deepEqual(loadChat(saveChat(chat)), chat);
});
test('daysBetween("2026-01-01", "2026-03-01") gives 59', () => {
  assert.equal(daysBetween("2026-01-01", "2026-03-01"), 59);
});
