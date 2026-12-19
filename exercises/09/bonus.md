# Bonus exercise 9: a JSON health report

Write `report.js`. Start with a list of texts, some valid JSON and some not:

```js
const inputs = ['{"ok": true}', "{oops", "[1, 2, 3]", "hello", '"just text"'];
```

1. Try `JSON.parse` on each one inside `try`/`catch`.
2. Count the good and bad ones with `console.count("good")` and `console.count("bad")`.
3. Collect one row per input, `{ input, result }`, where `result` is `"ok"` or the error's message.
4. Show the rows with `console.table`, and time the whole thing with `console.time` and `console.timeEnd`.

A solution is in `bonus-solution.js`.
