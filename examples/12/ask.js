// Ask Gemini one question: node --env-file=.env ask.js "Your question"
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
const base = process.env.GEMINI_BASE ?? "https://generativelanguage.googleapis.com";
if (!key) {
  console.error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

const question = process.argv[2] ?? "Say hello in five words.";
const response = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": key },
  body: JSON.stringify({ contents: [{ parts: [{ text: question }] }] }),
});
const data = await response.json();

if (!response.ok) {
  console.error(`Error ${response.status}: ${data.error?.message}`);
  process.exit(1);
}
console.log(data.candidates[0].content.parts[0].text);
console.log("Tokens used:", data.usageMetadata?.totalTokenCount);
