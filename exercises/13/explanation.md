# Exercise 13 explained

A file only shares what it exports. `export const VERSION` makes a **named** export, imported with curly brackets:
`import { VERSION } from "./solution.js"`. `export default` marks the one main thing of a file, imported without
brackets and with any name you like: `import summary from "./solution.js"`. `check.js` sees the default export as
`default`, which is its real name inside the module.

The old `grade` was hard to follow because every new case meant another level of nesting, and it hid a bug: every
score from 0 to 89 became "B". With early returns, each rule is one flat line, read from top to bottom, and the first
rule that matches wins. Checking the invalid scores first is called a guard clause.

A dynamic `import()` loads a module while the program runs, only when it is needed, and gives a Promise, so it needs
`await`. The `with { type: "json" }` part is an import attribute: it tells Node to read the file as JSON, never as
code, which is safer. The object from the file is the module's default export.

Another way for `loadSettings`, reading the file yourself as in lesson 10:

```js
import { readFile } from "node:fs/promises";
export async function loadSettings() {
  const file = new URL("./settings.json", import.meta.url);
  return JSON.parse(await readFile(file, "utf8"));
}
```
