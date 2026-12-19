// A PRACTICE server in Gemini's generateContent shape, for testing the chatbot with no key.
// It is not an AI: it only reports what it received, so you can see the history arrive.
// Run: node practice-chat.js   then   GEMINI_BASE=http://localhost:3014 node --env-file=.env chatbot.js
import http from "node:http";

http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const { contents } = JSON.parse(body);
  const last = contents.at(-1).parts[0].text;
  const first = contents[0].parts[0].text;
  const text = `(practice) Messages received: ${contents.length}. First: "${first}". Last: "${last}".`;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ candidates: [{ content: { role: "model", parts: [{ text }] } }] }));
}).listen(3014, () => console.log("Practice chat on http://localhost:3014"));
