// Exercise 10: files and paths. Run: node check.js
import { readFile, appendFile, readdir } from "node:fs/promises";
import path from "node:path";

// 1. countLines("notes.txt") counts the lines that have text (skip empty lines).
export async function countLines(file) {
  const text = await readFile(file, "utf8");
  let count = 0;
  for (const line of text.split("\n")) {
    if (line !== "") count++;
  }
  return count;
}

// 2. saveNote("notes.txt", "Call Sara") adds "Call Sara" and a new line at the end.
export async function saveNote(file, note) {
  await appendFile(file, note + "\n");
}

// 3. chatFile("monday") gives the full path of chats/monday.json in THIS file's folder.
export function chatFile(name) {
  return path.join(import.meta.dirname, "chats", name + ".json");
}

// 4. listJson("some/folder") gives the .json file names in that folder, sorted A to Z.
export async function listJson(folder) {
  const names = await readdir(folder);
  const result = [];
  for (const name of names) {
    if (path.extname(name) === ".json") result.push(name);
  }
  return result.sort();
}
