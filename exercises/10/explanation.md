# Exercise 10 explained

`readFile`, `appendFile` and `readdir` come from `node:fs/promises`. Reading a disk takes time, so these functions
give back a Promise, and `await` waits for the result. Lesson 11 explains Promises properly. The `"utf8"` argument
asks for text instead of raw bytes.

`countLines` splits the text into lines. A file that ends with a new line gives an empty last piece, and a blank
line gives an empty piece too, so only the lines that are not `""` are counted.

`appendFile` adds to the end of a file and creates the file if it does not exist. `writeFile` would replace
everything that was there.

`chatFile` uses `import.meta.dirname`, the folder this file lives in. A plain `"chats/monday.json"` would be relative
to the folder you ran `node` from, which can be anywhere. `path.join` puts the parts together with the right
separator for Windows, macOS or Linux.

`listJson` keeps the names whose extension is `.json` and sorts them, because `readdir` does not promise any order.

Another way for `listJson`, with array methods from the intermediate course:

```js
export async function listJson(folder) {
  return (await readdir(folder)).filter((n) => n.endsWith(".json")).sort();
}
```
