#!/usr/bin/env node
// Your terminal AI chatbot. Run: node --env-file=.env chatbot.js
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { parseArgs, styleText } from "node:util";

const options = { model: { type: "string", default: "gemini-2.5-flash" } };
const { values } = parseArgs({ options });
const key = process.env.GEMINI_API_KEY;
const base = process.env.GEMINI_BASE ?? "https://generativelanguage.googleapis.com";
if (!key) {
  console.error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

async function ask(contents) {
  const response = await fetch(`${base}/v1beta/models/${values.model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`Error ${response.status}: ${data.error?.message}`);
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

const history = [];
const rl = readline.createInterface({ input, output });
console.log(styleText("cyan", `Chatting with ${values.model}. Type /exit to stop.`));

while (true) {
  const text = (await rl.question(styleText("green", "You: "))).trim();
  if (text === "/exit") break;
  if (!text) continue;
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
console.log(`Goodbye. This chat had ${history.length} messages.`);
