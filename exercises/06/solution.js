// Exercise 6: read an AI reply. Replace every ____ and run: node check.js
const response = {
  model: "demo-1",
  candidates: [{ content: { role: "model", parts: [{ text: "Paris is the capital of France." }] } }],
  usage: { inputTokens: 9, outputTokens: 8 },
};

// TODO 1: the reply text. Path: candidates, first item, content, parts, first item, text
const text = response.candidates[0].content.parts[0].text;
// TODO 2: take inputTokens and outputTokens out of response.usage in one line
const { inputTokens, outputTokens } = response.usage;
// TODO 3: response.safety does not exist. Use ?. and ?? so this gives "none"
const safety = response.safety?.rating ?? "none";

console.log(text);
console.log(`Tokens: ${inputTokens} in, ${outputTokens} out`);
console.log(`Safety: ${safety}`);
