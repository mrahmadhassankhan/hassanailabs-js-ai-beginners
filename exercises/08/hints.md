# Exercise 8 hints

1. `countWords`: `const counts = new Map();`, then for each word of `text.split(" ")`:
   `counts.set(word, (counts.get(word) ?? 0) + 1);`. `get` gives `undefined` the first time, so `?? 0` helps.
   Do not forget `return counts;`.
2. `unique`: a Set drops duplicates, and `[...set]` turns it back into an array: `return [...new Set(list)];`.
3. `saveChat` is `JSON.stringify(messages, null, 2)` and `loadChat` is `JSON.parse(text)`. For `daysBetween`,
   one day is `1000 * 60 * 60 * 24` milliseconds.
