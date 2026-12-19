// Checks exercise 14. Run: node check.js   (checks starter.js)
// A practice server stands in for Gemini, so no key and no internet are needed.
import { test, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { load } from "../_check.js";

const { readOptions, readCommand, turn, chat } = await load(import.meta.url);

// The practice server answers with how many turns it received, so the check can see the history.
const server = http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  res.setHeader("Content-Type", "application/json");
  if (req.headers["x-goog-api-key"] !== "test-key") {
    res.statusCode = 400;
    return res.end('{"error":{"code":400,"message":"bad key"}}');
  }
  const turns = JSON.parse(body).contents.length;
  res.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: `Turns: ${turns}` }] } }] }));
});
await new Promise((resolve) => server.listen(0, resolve));
const options = { key: "test-key", base: `http://localhost:${server.address().port}`, model: "test-model" };
after(() => server.close());

test('readOptions reads --model, and gives "gemini-2.5-flash" with no arguments', () => {
  assert.deepEqual(readOptions(["--model", "gemini-2.5-pro"]), { model: "gemini-2.5-pro" });
  assert.deepEqual(readOptions([]), { model: "gemini-2.5-flash" });
});
test('readCommand gives "exit", "clear", "empty" and "message"', () => {
  assert.equal(readCommand(" /exit "), "exit");
  assert.equal(readCommand("/clear"), "clear");
  assert.equal(readCommand("   "), "empty");
  assert.equal(readCommand("Hello"), "message");
});
test('turn("user", "Hi") gives { role: "user", parts: [{ text: "Hi" }] }', () => {
  assert.deepEqual(turn("user", "Hi"), { role: "user", parts: [{ text: "Hi" }] });
});
test("chat sends the whole history: the second question sends 3 turns", async () => {
  const history = [];
  assert.equal(await chat(history, "Hi", options), "Turns: 1");
  assert.equal(await chat(history, "And again?", options), "Turns: 3");
  assert.equal(history.length, 4, `history should hold 4 turns, but it holds ${history.length}`);
  assert.deepEqual(history[3], { role: "model", parts: [{ text: "Turns: 3" }] });
});
test("chat with a wrong key throws Error 400 and leaves the history empty", async () => {
  const history = [];
  await assert.rejects(chat(history, "Hi", { ...options, key: "wrong" }), { message: "Error 400" },
    "chat should throw for a 400, but it did not");
  assert.equal(history.length, 0, `history should be empty after an error, but it holds ${history.length}`);
});
