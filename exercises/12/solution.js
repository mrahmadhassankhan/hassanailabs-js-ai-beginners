// Exercise 12: talk to Gemini. Run: node check.js
// check.js uses its own practice server, so you need no key and no internet.

// 1. buildRequest("Hi") gives { contents: [{ parts: [{ text: "Hi" }] }] }
export function buildRequest(question) {
  return { contents: [{ parts: [{ text: question }] }] };
}

// 2. readAnswer(data) gives data.candidates[0].content.parts[0].text, or "" if missing.
export function readAnswer(data) {
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}

// 3. describeError(400) gives "Check your API key".
//    describeError(429) gives "Too many requests: wait and try again".
//    Any other status, like 500, gives "Something went wrong (500)".
export function describeError(status) {
  switch (status) {
    case 400:
      return "Check your API key";
    case 429:
      return "Too many requests: wait and try again";
    default:
      return `Something went wrong (${status})`;
  }
}

// 4. askGemini("Hi", { key, base, model }) POSTs to `${base}/v1beta/models/${model}:generateContent`
//    with the header "x-goog-api-key": key, and gives the answer text.
//    If response.ok is false, throw new Error(describeError(response.status)).
export async function askGemini(question, { key, base, model }) {
  const response = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(buildRequest(question)),
  });
  if (!response.ok) throw new Error(describeError(response.status));
  return readAnswer(await response.json());
}
