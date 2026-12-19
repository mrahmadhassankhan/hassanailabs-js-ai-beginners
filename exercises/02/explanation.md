# Exercise 2 explained

`const` names a value that never changes (your name, your topic). `level` uses `let`, because line 6 gives it a
new value: `level.toUpperCase()` makes a NEW string, `"BEGINNER"`, and `=` stores it back in `level`.
Strings never change in place, so without `level =` the capital letters would be lost.

The backticks make a template literal. Each `${...}` is replaced by the value inside it, so the card is built
from the three names. `card.length` counts every character, spaces and dots included.

Another way: join the pieces with `+` (concatenation). It prints the same line, but is harder to read:

```js
const card = "Hi " + firstName + "! Topic: " + topic + ". Level: " + level + ".";
```
