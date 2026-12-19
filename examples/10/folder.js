import { readFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";

console.log(existsSync("data"), existsSync("missing"));
mkdirSync("data/chats", { recursive: true });
console.log(readdirSync("data"));
const first = readFileSync("data/notes.txt", "utf8").split("\n")[0];
console.log("First note:", first);
