import path from "node:path";

const file = path.join("data", "chats", "day1.json");
console.log(file);
console.log(path.basename(file), path.extname(file), path.dirname(file));
console.log(path.resolve("notes.txt"));
console.log(import.meta.dirname);
console.log(import.meta.filename);
console.log(import.meta.url);
console.log(path.join(import.meta.dirname, "data", "notes.txt"));
