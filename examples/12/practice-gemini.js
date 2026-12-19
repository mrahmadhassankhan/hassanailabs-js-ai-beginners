// A PRACTICE server that answers in the same JSON shape as Gemini's generateContent.
// It is not an AI: its answers are fixed. Use it to test code with no key or internet.
// Run: node practice-gemini.js   then   GEMINI_BASE=http://localhost:3012 node --env-file=.env ask.js "Hi"
import http from "node:http";

let requests = 0;
setInterval(() => (requests = 0), 60_000);

http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  res.setHeader("Content-Type", "application/json");
  requests++;
  if (requests > 3) {
    res.statusCode = 429;
    return res.end(JSON.stringify({ error: { code: 429, message: "Practice limit: 3 requests a minute.", status: "RESOURCE_EXHAUSTED" } }));
  }
  const question = JSON.parse(body).contents.at(-1).parts[0].text;
  const text = `(practice answer) You asked: "${question}"`;
  res.end(JSON.stringify({
    candidates: [{ content: { role: "model", parts: [{ text }] }, finishReason: "STOP" }],
    usageMetadata: { promptTokenCount: 8, candidatesTokenCount: 12, totalTokenCount: 20 },
  }));
}).listen(3012, () => console.log("Practice Gemini on http://localhost:3012"));
