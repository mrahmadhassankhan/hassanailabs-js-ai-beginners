# Bonus exercise 13: split the Gemini helper into modules

Take your `askGemini` code from exercise 12 and split it into three files in a new folder:

- `config.js`: a **named** export `config` with `key`, `model` and `base`, read from `process.env`.
- `gemini.js`: a **default** export `askGemini(question)` that imports `config` from `./config.js`.
- `app.js`: imports `askGemini`, asks the question from `process.argv[2]`, and prints the answer.

Add `"type": "module"` in a `package.json`, and run `node --env-file=.env app.js "Hi"`. Use early returns for the
checks (no key, no question). A solution is in `bonus-solution.js` (the three files are in one file there, marked
with comments, so copy each part into its own file).
