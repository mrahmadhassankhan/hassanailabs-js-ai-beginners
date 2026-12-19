// Exercise 14: the parts of a chatbot. Run: node check.js
import { parseArgs } from "node:util";

// 1. readOptions(["--model", "gemini-2.5-pro"]) gives { model: "gemini-2.5-pro" }.
//    With no arguments, the model is "gemini-2.5-flash".
export function readOptions(args) {
  const options = { model: { type: "string", default: "gemini-2.5-flash" } };
  const { values } = parseArgs({ args, options });
  return { model: values.model };
}

// 2. readCommand(" /exit ") gives "exit", "/clear" gives "clear",
//    an empty line gives "empty", and anything else gives "message".
export function readCommand(line) {
  const text = line.trim();
  if (text === "") return "empty";
  if (text === "/exit") return "exit";
  if (text === "/clear") return "clear";
  return "message";
}

// 3. turn("user", "Hi") gives { role: "user", parts: [{ text: "Hi" }] }.
export function turn(role, text) {
  return { role, parts: [{ text }] };
}

// 4. chat(history, text, { key, base, model }) sends the WHOLE history:
//    push the user turn, POST { contents: history }, push the "model" turn,
//    give the answer. If !response.ok: pop the user turn, throw "Error <status>".
export async function chat(history, text, { key, base, model }) {
  history.push(turn("user", text));
  const response = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({ contents: history }),
  });
  if (!response.ok) {
    history.pop();
    throw new Error(`Error ${response.status}`);
  }
  const data = await response.json();
  const answer = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  history.push(turn("model", answer));
  return answer;
}
