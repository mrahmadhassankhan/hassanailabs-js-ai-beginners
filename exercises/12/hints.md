# Exercise 12 hints

1. `buildRequest` returns an object literal that wraps the question three levels deep:
   `return { contents: [{ parts: [{ text: question }] }] };`.
2. `readAnswer` is the long path from lesson 6 with `?.` after every step, so a missing part gives `undefined`
   instead of a crash, and `?? ""` at the end swaps that `undefined` for an empty text. For `describeError`, use
   `switch (status)` with `case 400:` and `case 429:`, and a `default:` with a template literal.
3. `askGemini`: `await fetch(...)` with the template-literal address, `method: "POST"`, a `headers` object holding
   `"Content-Type": "application/json"` and `"x-goog-api-key": key`, and `body: JSON.stringify(buildRequest(question))`.
   Then `if (!response.ok) throw new Error(describeError(response.status));` and
   `return readAnswer(await response.json());`.
