# Bonus exercise 14: a better chatbot

Copy `examples/14/chatbot.js` to `bonus.js` and add three things:

- `/clear` empties the history, so the AI forgets the conversation (`history.length = 0`);
- `/save` writes the history to `chat-history.json` with `writeFile` from `node:fs/promises` and
  `JSON.stringify(history, null, 2)`;
- a `--system` option, read with `parseArgs`, sent as
  `systemInstruction: { parts: [{ text: values.system }] }` next to `contents` when it is given.

Test it with the practice server first: run `node practice-chat.js` in one terminal, then
`GEMINI_BASE=http://localhost:3014 node --env-file=.env bonus.js --system "Answer like a pirate."` in another.
Then try it with your own free key. A solution is in `bonus-solution.js`.
