# Exercise 11 explained

A Promise is an IOU: a value that is not ready yet. It starts **pending**, then becomes **fulfilled** (it has a value)
or **rejected** (it has an error). `wait` makes one by hand: `setTimeout` calls `resolve` later, and that fulfils it.

`async` and `await` let you write waiting code from top to bottom. `await wait(100)` pauses `slowDouble` without
freezing the rest of the program, and the `return` value becomes the result of the Promise that `slowDouble` gives.

`fetch` sends an HTTP request and gives a Response. `response.ok` is true for status codes 200 to 299. `fetch` itself
only fails when there is no answer at all (no network, wrong address), so a 404 has to be checked by hand, and
`getJson` turns it into a thrown Error. Whoever calls `getJson` can catch it with `try`/`catch`.

`postJson` sends data. `method: "POST"` says we are sending, the `Content-Type` header says the body is JSON, and
`JSON.stringify` turns the object into text, because a request body is always text or bytes.

Another way to write `wait`, with the timers module that already returns Promises:

```js
import { setTimeout as sleep } from "node:timers/promises";
export const wait = (ms) => sleep(ms);
```
