# Exercise 8 explained

A Map is the right tool for counting: any word can be a key, and `get`, `set` and `size` are made for it.
`(counts.get(word) ?? 0) + 1` reads the old count, uses 0 when there is none yet, and adds one.

A Set keeps each value once, in the order it first appeared, so `[...new Set(list)]` removes duplicates.

`JSON.stringify(value, null, 2)` writes the chat as text, indented by 2 spaces, ready to save in a file.
`JSON.parse` reads it back into real objects. This is how a chatbot remembers a conversation between runs.

Dates are stored as milliseconds since 1 January 1970. Subtracting two `getTime()` values gives the gap in
milliseconds; dividing by the milliseconds in a day gives days. A date written as "2026-01-01" is read as UTC,
so summer time cannot change the answer.

Another way for `countWords`, with a plain object instead of a Map:

```js
const counts = {};
for (const word of text.split(" ")) counts[word] = (counts[word] ?? 0) + 1;
```

It works, but a Map is safer: a word like "constructor" or "toString" can clash with names every object has.
