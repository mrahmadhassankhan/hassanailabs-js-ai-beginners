# Review: lessons 5 to 8

Answer each question first, then read the answer.

1. What does `[1, 2, 3].at(-1)` give?
   **Answer:** `3`. `at` with a minus number counts from the end.
2. What is the difference between `slice` and `splice`?
   **Answer:** `slice` copies a piece and leaves the array alone. `splice` removes or adds items and changes the array.
3. After `const { a, b = 5 } = { a: 1 };`, what are `a` and `b`?
   **Answer:** `a` is 1, and `b` is 5, the default, because the object has no `b`.
4. What does a function without `return` give back?
   **Answer:** `undefined`.
5. What is `new Set([1, 1, 2]).size`?
   **Answer:** `2`. A Set keeps each value only once.
