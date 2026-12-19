# Exercise 12 explained

Gemini's `generateContent` wants a JSON body with a list called `contents`. Each item is one turn of a conversation,
and each turn holds `parts`, which can be text (or, later, pictures). One question is one turn with one text part.
Lesson 14 sends several turns to give the model a memory.

The answer comes back in `candidates`, the possible answers. The text is at `candidates[0].content.parts[0].text`.
Optional chaining (`?.`) protects every step: if the model refused or the response was cut short, a step can be
missing, and the function gives `""` instead of crashing.

`describeError` turns status codes into advice. 400 means the request was wrong, most often the key. 429 means too
many requests: free keys have a limit per minute and per day, so the right move is to wait. Any other code is passed
on so you can look it up.

`askGemini` puts it together. The key goes in the `x-goog-api-key` header, never in your code: it comes from
`process.env`, which `node --env-file=.env` fills from your `.env` file. Taking `base` as an argument lets the same
function talk to the real Gemini or to a practice server, which is how `check.js` tests it with no key.

Another way to write `describeError`, with an object as a lookup table:

```js
const MESSAGES = { 400: "Check your API key", 429: "Too many requests: wait and try again" };
export const describeError = (status) => MESSAGES[status] ?? `Something went wrong (${status})`;
```
