# Exercise 9 hints

1. Run `node check.js` and read each FAIL line. `NaN` from `total` means one of the numbers added was `undefined`.
   An array of 3 items has indexes 0, 1 and 2. Which index does `i <= prices.length` reach?
2. `word.toUppercase is not a function` means that method does not exist. Check the capital letters: the real name
   is `toUpperCase`.
3. Put the risky line inside `try { ... }`, and add `catch { return null; }` after it. For `checkAge`, the first
   line is `if (age < 0) throw new Error("Age cannot be negative");`.
