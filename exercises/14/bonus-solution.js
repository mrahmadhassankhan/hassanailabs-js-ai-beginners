#!/usr/bin/env node
// Bonus 14: the chatbot with /clear, /save and --system.
// Run: node --env-file=.env bonus-solution.js --system "Answer like a pirate."
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { writeFile } from "node:fs/promises";
import { parseArgs, styleText } from "node:util";

const { values } = parseArgs({
  options: {
    model: { type: "string", default: "gemini-2.5-flash" },
    system: { type: "string" },
  },
});
const key = process.env.GEMINI_API_KEY;
const base = process.env.GEMINI_BASE ?? "https://generativelanguage.googleapis.com";
if (!key) {
  console.error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

async function ask(contents) {
  const body = { contents };
  if (values.system) body.systemInstruction = { parts: [{ text: values.system }] };
  const response = await fetch(`${base}/v1beta/models/${values.model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`Error ${response.status}: ${data.error?.message}`);
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

const history = [];
const rl = readline.createInterface({ input, output });
console.log(styleText("cyan", `Chatting with ${values.model}. Commands: /clear, /save, /exit`));

while (true) {
  const text = (await rl.question(styleText("green", "You: "))).trim();
  if (text === "/exit") break;
  if (!text) continue;
  if (text === "/clear") {
    history.length = 0;
    console.log("History cleared.");
    continue;
  }
  if (text === "/save") {
    await writeFile("chat-history.json", JSON.stringify(history, null, 2));
    console.log(`Saved ${history.length} messages to chat-history.json`);
    continue;
  }
  history.push({ role: "user", parts: [{ text }] });
  try {
    const answer = await ask(history);
    history.push({ role: "model", parts: [{ text: answer }] });
    console.log(styleText("yellow", "AI: ") + answer);
  } catch (error) {
    history.pop();
    console.log(styleText("red", error.message));
  }
}
rl.close();
