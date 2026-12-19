# Exercise 10 hints

1. Every function that uses `fs/promises` is `async`, so put `await` in front of `readFile`, `appendFile` and
   `readdir`. Without `await` you get a Promise, not the text.
2. `countLines`: `const text = await readFile(file, "utf8");`, then loop over `text.split("\n")` and count the lines
   that are not `""`. `saveNote`: `await appendFile(file, note + "\n");`.
3. `chatFile`: `return path.join(import.meta.dirname, "chats", name + ".json");`. `listJson`: get the names with
   `await readdir(folder)`, keep those where `path.extname(name) === ".json"`, and return the list after `.sort()`.
