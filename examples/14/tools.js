import { promisify, inspect } from "node:util";
import { readFile } from "node:fs";

const read = promisify(readFile);
const text = await read("notes.txt", "utf8");
console.log(text.split("\n")[0]);

const chat = { user: { name: "Sara", settings: { theme: { colour: "dark" } } } };
console.log(chat);
console.log(inspect(chat, { depth: null }));
