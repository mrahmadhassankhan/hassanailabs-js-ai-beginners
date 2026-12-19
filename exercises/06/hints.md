# Exercise 6 hints

1. TODO 1: go one step at a time. `response.candidates` is an array, so `[0]` takes the first item.
   Then `.content`, then `.parts`, which is an array again, then `[0]`, then `.text`.
2. TODO 2: object destructuring lists the property names in curly brackets, separated by a comma:
   `const { a, b } = object;`. The names must match exactly, capital T included.
3. TODO 3: `?.` stops and gives `undefined` when the left side is missing, and `??` swaps `undefined` for a
   fallback. Replace the first blank with `?.` and the second with `??`.
