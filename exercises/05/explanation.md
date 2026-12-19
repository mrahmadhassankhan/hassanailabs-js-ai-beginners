# Exercise 5 explained

`push` adds to the end and `unshift` adds to the start, so the list becomes `["tea", "milk", "bread", "eggs"]`.
`join(", ")` glues the items into one string with a comma and a space between them.

The `for` loop starts at `i = 0`, runs while `i < list.length` (4), and adds 1 each time, so `i` is 0, 1, 2, 3:
exactly the four positions. We print `i + 1` because people count from 1.

`for...of` gives each item in turn. Only "bread" has more than 4 letters, so `long` ends at 1.

Another way for TODO 4, with `forEach` (it takes a function, which lesson 7 explains):

```js
list.forEach((item, i) => console.log(`${i + 1}. ${item}`));
```
