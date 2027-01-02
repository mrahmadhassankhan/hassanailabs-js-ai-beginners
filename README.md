# JavaScript for AI: Beginner

A free course in 14 video lessons. It starts at your very first line of JavaScript and ends with your own AI chatbot
that runs in the terminal and remembers the conversation. Every lesson has an exercise with an automatic check.

## What you need

- **Node.js 22 or newer** (the videos use Node 24). Check with `node --version`.
- A code editor. The videos use VS Code.
- For lessons 12 and 14 only: a free Gemini API key from Google AI Studio. Everything else works with no key and no
  internet, and the exercises use practice servers, so they never need a key.

## The lessons

| Lesson | Topic | Exercise |
|---|---|---|
| 1 | Your first line of JavaScript | `exercises/01` |
| 2 | Variables and text | `exercises/02` |
| 3 | Numbers and maths | `exercises/03` |
| 4 | Making decisions, and review of lessons 1 to 4 | `exercises/04` |
| 5 | Lists and loops | `exercises/05` |
| 6 | Objects | `exercises/06` |
| 7 | Functions | `exercises/07` |
| 8 | Map, Set, dates and JSON, and review of lessons 5 to 8 | `exercises/08` |
| 9 | Reading errors and debugging | `exercises/09` |
| 10 | npm, package.json, files and paths | `exercises/10` |
| 11 | async, await and fetch | `exercises/11` |
| 12 | Your first AI API call, and review of lessons 9 to 12 | `exercises/12` |
| 13 | Modules and clean code | `exercises/13` |
| 14 | Capstone: your own AI chatbot | `exercises/14` |

The code shown in each video is in `examples/<lesson number>/`, so you can run it yourself.

## How to do an exercise

1. Watch the lesson until the "Your turn" card, then pause the video.
2. Open `exercises/<number>/starter.js` and read the comments: each one shows a call and what it must give.
3. In a terminal, go to that folder and run `node check.js`. Every line says PASS or FAIL, and a FAIL says what it
   expected and what it got.
4. Change `starter.js`, save, and run `node check.js` again, until every line says PASS.
5. Then watch the solution in the video, and compare with `solution.js`.

To see all exercises at once, run `npm run check` in this folder. `npm run check -- solution.js` checks the solutions.

## When you are stuck

1. Read the FAIL message again: it names the value it wanted.
2. Open `hints.md` in the exercise folder. It has three hints, each one giving away a little more.
3. Still stuck? Read `explanation.md`, which explains the solution and often shows a second way to write it.
4. Then compare your file with `solution.js` line by line.

Each folder also has `bonus.md`, a harder task with no check, and `bonus-solution.js`. Lessons 4, 8 and 12 add a
`review.md` with questions on the lessons before them.

## Your API key

Copy `examples/12/.env.example` to `.env` in the same folder and paste your own key after `GEMINI_API_KEY=`. Run with
`node --env-file=.env ask.js`. Never commit `.env` and never share your key: it works like a password. The free tier is
enough for this whole course.

## What comes next

The capstone covers 223 of 518 topics in the full JavaScript list. The free courses **JavaScript for AI: Intermediate**
and **JavaScript for AI: Expert** cover the rest, and move your chatbot to the web.

I am learning branches and pull requests.
