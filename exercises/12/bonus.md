# Bonus exercise 12: ask with a system instruction and a temperature

Gemini's request body can hold more than `contents`. Write `persona.js` that asks one question with:

- `systemInstruction: { parts: [{ text: "You are a friendly tutor. Answer in at most two sentences." }] }`, which
  tells the model how to behave;
- `generationConfig: { temperature: 0.2 }`, where a low temperature gives steadier, less surprising answers.

Read the key from `process.env.GEMINI_API_KEY` and run it with `node --env-file=.env persona.js`. Print the answer and
`usageMetadata.totalTokenCount`. If there is no key, print a clear message and exit with code 1.
Check the current field names in Google's Gemini API documentation, because APIs change.
A solution is in `bonus-solution.js`.
