# Review: lessons 1 to 4

Answer each question first, then read the answer.

1. What does `node app.js` do?
   **Answer:** it runs the JavaScript file `app.js` with Node, from top to bottom.
2. A value never changes. Do you use `let` or `const`?
   **Answer:** `const`. Use `let` only when the value must change.
3. What does `"5" + 2` give?
   **Answer:** the text `"52"`. Plus with any text joins text. Use `Number("5") + 2` to get 7.
4. What does `"  hi  ".trim().length` give?
   **Answer:** `2`. `trim` removes the spaces at both ends, leaving `"hi"`.
5. Which is true: `5 === "5"` or `5 == "5"`?
   **Answer:** only `5 == "5"`, because `==` converts types first. Always use `===`, which also compares the types.
