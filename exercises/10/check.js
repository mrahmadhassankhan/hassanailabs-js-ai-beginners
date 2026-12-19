// Checks exercise 10. Run: node check.js   (checks starter.js)
// The checks work in a new temporary folder, so your own files are never changed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { load } from "../_check.js";

const { countLines, saveNote, chatFile, listJson } = await load(import.meta.url);
const dir = await mkdtemp(path.join(tmpdir(), "exercise10-"));

test("countLines counts 3 lines of text and skips the empty ones", async () => {
  const file = path.join(dir, "count.txt");
  await writeFile(file, "one\n\ntwo\nthree\n");
  assert.equal(await countLines(file), 3);
});
test('saveNote adds "Call Sara" and a new line to the end', async () => {
  const file = path.join(dir, "notes.txt");
  await writeFile(file, "Buy milk\n");
  await saveNote(file, "Call Sara");
  assert.equal(await readFile(file, "utf8"), "Buy milk\nCall Sara\n");
});
test('chatFile("monday") ends with chats/monday.json, next to the exercise', () => {
  const expected = path.join(import.meta.dirname, "chats", "monday.json");
  assert.equal(chatFile("monday"), expected);
});
test('listJson gives ["a.json", "b.json"] for a folder with b.json, notes.txt and a.json', async () => {
  const folder = path.join(dir, "list");
  await mkdir(folder);
  for (const name of ["b.json", "notes.txt", "a.json"]) await writeFile(path.join(folder, name), "{}");
  assert.deepEqual(await listJson(folder), ["a.json", "b.json"]);
});
