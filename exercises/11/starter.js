// Exercise 11: async, await and fetch. Run: node check.js
// check.js starts its own small server, so you do not need one.

// 1. wait(200) gives a Promise that resolves after about 200 milliseconds.
export function wait(ms) {
  // TODO: return a new Promise that calls resolve with setTimeout
}

// 2. slowDouble(21) waits 100 milliseconds, then gives 42.
export async function slowDouble(n) {
  // TODO: await wait(100), then return n * 2
}

// 3. getJson(url) fetches the url and gives the parsed JSON.
//    If response.ok is false, throw an Error with the message "Request failed: 404" (with the real status).
export async function getJson(url) {
  // TODO
}

// 4. postJson(url, data) sends data as JSON with method "POST" and gives the parsed JSON answer.
export async function postJson(url, data) {
  // TODO
}
