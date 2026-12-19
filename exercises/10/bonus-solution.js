// Bonus 10: node notes-cli.js add Buy bread  |  node notes-cli.js list
import { readFile, appendFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const file = path.join(import.meta.dirname, "notes.txt");
const [command, ...words] = process.argv.slice(2);

if (command === "add" && words.length > 0) {
  await appendFile(file, words.join(" ") + "\n");
  console.log("Added:", words.join(" "));
} else if (command === "list") {
  const text = existsSync(file) ? await readFile(file, "utf8") : "";
  let n = 1;
  for (const line of text.split("\n")) {
    if (line !== "") console.log(`${n++}. ${line}`);
  }
} else {
  console.error("Usage: node notes-cli.js add <text> | list");
  process.exit(1);
}
