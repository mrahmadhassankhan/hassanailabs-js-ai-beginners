# Review: lessons 9 to 12

Answer each question first, then read the answer.

1. In `crash.js:7:25`, what do 7 and 25 mean?
   **Answer:** line 7, character (column) 25 of the file `crash.js`.
2. Which error type do you get from `null.length`?
   **Answer:** `TypeError`: the value is the wrong kind for what you asked.
3. Which command adds a package that is only needed while you work, such as prettier?
   **Answer:** `npm install -D prettier`. It goes under `devDependencies`.
4. What are the three states of a Promise?
   **Answer:** pending, then fulfilled (with a value) or rejected (with an error).
5. Why does `.env` go in `.gitignore`?
   **Answer:** it holds secret keys. Anyone who sees a key can use it, so it must never be committed or shared.
