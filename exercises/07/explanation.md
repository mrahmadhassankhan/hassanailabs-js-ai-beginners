# Exercise 7 explained

A function is a recipe with a name. The parameters (`name`, `greeting`) are the ingredients, and `return` hands the
result back to whoever called it. `greeting = "Hello"` is a default parameter: it is used when the caller leaves that
argument out.

`average` checks the empty list first. Without that line, `0 / 0` would give `NaN`. Returning early like this keeps
the rest of the function simple.

`initials` is an arrow function stored in a `const`. It splits the name into words, takes the first character of each
word, and makes them capitals at the end.

Another way for `initials`, with array methods from the intermediate course:

```js
export const initials = (fullName) =>
  fullName.split(" ").map((w) => w[0]).join("").toUpperCase();
```
