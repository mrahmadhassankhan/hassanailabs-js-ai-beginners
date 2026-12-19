# Exercise 14 hints

1. `readOptions`: give `parseArgs` the `args` you were handed, and an `options` object that says `model` is a string
   with a default: `parseArgs({ args, options: { model: { type: "string", default: "gemini-2.5-flash" } } })`.
   It gives back `{ values }`, so return `{ model: values.model }`.
2. `readCommand`: call `line.trim()` first, so spaces around `/exit` do not matter. Then check the empty text, `/exit`
   and `/clear` one by one with early returns, and return `"message"` at the end. `turn` must wrap the text the same
   way as lesson 12: `{ role, parts: [{ text }] }`.
3. `chat`: start with `history.push(turn("user", text))`, and send `JSON.stringify({ contents: history })`, the whole
   array, not a new one. If `!response.ok`, call `history.pop()` and then
   `throw new Error(`Error ${response.status}`)`. Otherwise read the answer, push `turn("model", answer)`, and return
   the answer.
