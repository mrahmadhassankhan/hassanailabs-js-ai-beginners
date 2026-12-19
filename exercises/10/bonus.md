# Bonus exercise 10: a notes command

Write `notes-cli.js`, a small tool you run from the terminal:

- `node notes-cli.js add Buy bread` adds "Buy bread" to `notes.txt` (next to the script, using `import.meta.dirname`).
- `node notes-cli.js list` prints every note with a number in front.
- Anything else prints `Usage: node notes-cli.js add <text> | list` with `console.error` and ends with `process.exit(1)`.

Add a script to a `package.json` so that `npm run notes -- list` runs it. A solution is in `bonus-solution.js`.
