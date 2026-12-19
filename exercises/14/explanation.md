# Exercise 14 explained

A chatbot is a loop: read a line, decide what it is, send it, print the answer, repeat. This exercise builds the four
parts that the loop in `chatbot.js` needs, as small functions that can be tested without a terminal.

`readOptions` uses `parseArgs` from `node:util`. It turns words like `--model gemini-2.5-pro` into an object, gives a
default when the option is missing, and throws a clear error for an option it does not know. Passing `args` in, rather
than reading `process.argv` inside, is what lets the check test it.

`readCommand` decides what a line is. `trim()` removes the spaces and the newline people type by accident, and early
returns keep each rule on one flat line, as in lesson 13.

`turn` builds one turn in Gemini's format. A conversation is a list of turns, each with a `role`: `"user"` for you and
`"model"` for the AI.

`chat` is where the memory comes from. An AI API does not remember earlier requests: every call starts fresh. The
chatbot remembers by keeping a `history` array and sending all of it every time. That is why the second question sends
three turns: your first question, the first answer and the new question. The cost is that each call sends more text,
and longer chats use more tokens. If a call fails, `history.pop()` removes the question that got no answer, so the
history never holds two user turns in a row.

`history` is changed in place with `push` and `pop`. The caller's array is the same array, so the changes are visible
outside the function. That is useful here, but it is also a common source of surprises, which the Intermediate course
looks at in detail.
