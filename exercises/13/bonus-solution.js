// Bonus 13: three files. Copy each part into its own file in a new folder.

// ----- config.js -----
// export const config = {
//   key: process.env.GEMINI_API_KEY,
//   model: process.env.GEMINI_MODEL ?? "gemini-2.5-flash",
//   base: process.env.GEMINI_BASE ?? "https://generativelanguage.googleapis.com",
// };

// ----- gemini.js -----
// import { config } from "./config.js";
//
// export default async function askGemini(question) {
//   const response = await fetch(`${config.base}/v1beta/models/${config.model}:generateContent`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", "x-goog-api-key": config.key },
//     body: JSON.stringify({ contents: [{ parts: [{ text: question }] }] }),
//   });
//   const data = await response.json();
//   if (!response.ok) throw new Error(`Error ${response.status}: ${data.error?.message}`);
//   return data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
// }

// ----- app.js -----
// import askGemini from "./gemini.js";
// import { config } from "./config.js";
//
// const question = process.argv[2];
// if (!config.key) {
//   console.error("Missing GEMINI_API_KEY in .env");
//   process.exit(1);
// }
// if (!question) {
//   console.error('Usage: node --env-file=.env app.js "Your question"');
//   process.exit(1);
// }
// console.log(await askGemini(question));
