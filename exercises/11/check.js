// Checks exercise 11. Run: node check.js   (checks starter.js)
import { test, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { load } from "../_check.js";

const { wait, slowDouble, getJson, postJson } = await load(import.meta.url);

// A small server just for these checks.
const server = http.createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  res.setHeader("Content-Type", "application/json");
  if (req.url === "/user") return res.end('{"name":"Ana","level":3}');
  if (req.url === "/echo" && req.method === "POST") {
    return res.end(JSON.stringify({ method: req.method, type: req.headers["content-type"], got: JSON.parse(body) }));
  }
  res.statusCode = 404;
  res.end('{"error":"Not found"}');
});
await new Promise((resolve) => server.listen(0, resolve));
const base = `http://localhost:${server.address().port}`;
after(() => server.close());

test("wait(200) gives a Promise that resolves after about 200 ms", async () => {
  const start = Date.now();
  const p = wait(200);
  assert.ok(p instanceof Promise, "wait should return a Promise");
  await p;
  assert.ok(Date.now() - start >= 190, `it resolved after only ${Date.now() - start} ms`);
});
test("slowDouble(21) gives 42 after about 100 ms", async () => {
  const start = Date.now();
  assert.equal(await slowDouble(21), 42);
  assert.ok(Date.now() - start >= 90, `it answered after only ${Date.now() - start} ms: did you await wait(100)?`);
});
test('getJson(".../user") gives { name: "Ana", level: 3 }', async () => {
  assert.deepEqual(await getJson(`${base}/user`), { name: "Ana", level: 3 });
});
test('getJson(".../missing") throws "Request failed: 404"', async () => {
  await assert.rejects(getJson(`${base}/missing`), { message: "Request failed: 404" },
    "getJson should throw an Error for a 404, but it did not");
});
test('postJson(".../echo", { name: "Sara" }) sends a JSON POST', async () => {
  const answer = await postJson(`${base}/echo`, { name: "Sara" });
  assert.deepEqual(answer, { method: "POST", type: "application/json", got: { name: "Sara" } });
});
