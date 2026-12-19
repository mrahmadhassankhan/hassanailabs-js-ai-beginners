# Exercise 13 hints

1. A named export is the word `export` in front: `export const VERSION = "1.0";`. A default export uses
   `export default` in front of the function: `export default function summary(name) { ... }`.
2. Early returns check the special cases first and leave the function straight away:
   `if (score < 0 || score > 100) return "invalid";`. Then one line per grade, from the highest down, and a last
   `return "F";` for everything that is left. No `else` is needed, because `return` already ends the function.
3. `loadSettings` is two lines: `const module = await import("./settings.json", { with: { type: "json" } });`, then
   `return module.default;`. A JSON module has only a default export: the parsed object.
