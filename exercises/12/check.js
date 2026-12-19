// Checks exercise 12. Run: node check.js   (checks starter.js)
// A practice server stands in for Gemini, so no key and no internet are needed.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { load } from "../_check.js";

const { buildRequest, readAnswer, describeError, askGemini } = await load(import.meta.url);

const server = http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  res.setHeader("Content-Type", "application/json");
  if (req.headers["x-goog-api-key"] !== "test-key") {
    res.statusCode = 400;
    return res.end('{"error":{"code":400,"message":"bad key"}}');
  }
  if (req.method !== "POST" || req.url !== "/v1beta/models/test-model:generateContent") {
    res.statusCode = 404;
    return res.end('{"error":{"code":404,"message":"wrong address"}}');
  }
  const text = JSON.parse(body).contents[0].parts[0].text;
  res.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: `Answer to: ${text}` }] } }] }));
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;
after(() => server.close());

test('buildRequest("Hi") gives { contents: [{ parts: [{ text: "Hi" }] }] }', () => {
  assert.deepEqual(buildRequest("Hi"), { contents: [{ parts: [{ text: "Hi" }] }] });
});
test('readAnswer reads the text, and readAnswer({}) gives ""', () => {
  assert.equal(readAnswer({ candidates: [{ content: { parts: [{ text: "Hello!" }] } }] }), "Hello!");
  assert.equal(readAnswer({}), "");
});
test("describeError gives the right message for 400, 429 and 500", () => {
  assert.equal(describeError(400), "Check your API key");
  assert.equal(describeError(429), "Too many requests: wait and try again");
  assert.equal(describeError(500), "Something went wrong (500)");
});
test('askGemini("Hi", ...) gives "Answer to: Hi" from the practice server', async () => {
  const answer = await askGemini("Hi", { key: "test-key", base, model: "test-model" });
  assert.equal(answer, "Answer to: Hi");
});
test('askGemini with a wrong key throws "Check your API key"', async () => {
  await assert.rejects(askGemini("Hi", { key: "wrong", base, model: "test-model" }), { message: "Check your API key" },
    "askGemini should throw for a 400, but it did not");
});
