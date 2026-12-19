import { readFile, writeFile, appendFile } from "node:fs/promises";

const file = "data/notes.txt";
const text = await readFile(file, "utf8");
console.log("Before:\n" + text);

await appendFile(file, "Learn Node\n");
console.log("After:\n" + (await readFile(file, "utf8")));

await writeFile("data/copy.txt", text);
console.log("Saved a copy");
