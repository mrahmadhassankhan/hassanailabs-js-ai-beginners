// Bonus 12: node --env-file=.env persona.js "Why is the sky blue?"
const key = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";
const base = process.env.GEMINI_BASE ?? "https://generativelanguage.googleapis.com";
if (!key) {
  console.error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
  process.exit(1);
}

const response = await fetch(`${base}/v1beta/models/${model}:generateContent`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": key },
  body: JSON.stringify({
    systemInstruction: { parts: [{ text: "You are a friendly tutor. Answer in at most two sentences." }] },
    contents: [{ parts: [{ text: process.argv[2] ?? "Why is the sky blue?" }] }],
    generationConfig: { temperature: 0.2 },
  }),
});
const data = await response.json();
if (!response.ok) {
  console.error(`Error ${response.status}: ${data.error?.message}`);
  process.exit(1);
}
console.log(data.candidates?.[0]?.content?.parts?.[0]?.text ?? "(no answer)");
console.log("Tokens used:", data.usageMetadata?.totalTokenCount);
