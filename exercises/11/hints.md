# Exercise 11 hints

1. `wait` is one line: `return new Promise((resolve) => setTimeout(resolve, ms));`. The Promise stays pending until
   `setTimeout` calls `resolve`.
2. Inside an `async` function you can write `await wait(100);`. After that line, `return n * 2;`. An `async`
   function always gives back a Promise, and the value you return is what `await` gets.
3. `const response = await fetch(url);`. Check `if (!response.ok) throw new Error(...)` with a template literal for
   the status, then `return await response.json();`. For `postJson`, pass a second argument to `fetch`:
   `{ method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }`.
