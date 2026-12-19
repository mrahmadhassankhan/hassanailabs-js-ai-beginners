// Exercise 10: files and paths. Run: node check.js
import { readFile, appendFile, readdir } from "node:fs/promises";
import path from "node:path";

// 1. countLines("notes.txt") counts the lines that have text (skip empty lines).
export async function countLines(file) {
  // TODO: read the file as "utf8", split it on "\n", and count the lines that are not ""
}

// 2. saveNote("notes.txt", "Call Sara") adds "Call Sara" and a new line at the end.
export async function saveNote(file, note) {
  // TODO: use appendFile
}

// 3. chatFile("monday") gives the full path of chats/monday.json in THIS file's folder.
export function chatFile(name) {
  // TODO: use path.join with import.meta.dirname
}

// 4. listJson("some/folder") gives the .json file names in that folder, sorted A to Z.
export async function listJson(folder) {
  // TODO: use readdir, keep names whose path.extname is ".json", then sort them
}
