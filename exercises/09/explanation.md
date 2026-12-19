# Exercise 9 explained

`total` ran the loop one step too far. With `i <= prices.length`, the last round reads `prices[3]`, which is
`undefined`, and a number plus `undefined` is `NaN`. Using `i < prices.length` stops at the last real index. An
empty list then never enters the loop, so the sum stays 0.

`firstWord` crashed with `TypeError: word.toUppercase is not a function`. JavaScript names are case sensitive, so
`toUppercase` and `toUpperCase` are two different names, and only the second exists.

`safeParse` uses `try` and `catch`. When `JSON.parse` throws a `SyntaxError`, the code jumps into the `catch` block,
which returns `null`, and the program keeps going. The brackets after `catch` can be left out when you do not need
the error itself.

`checkAge` uses `throw` to stop at once with a clear message, so whoever calls it learns what went wrong.

Another way for `total`, which avoids index mistakes completely:

```js
export function total(prices) {
  let sum = 0;
  for (const price of prices) sum += price;
  return sum;
}
```
