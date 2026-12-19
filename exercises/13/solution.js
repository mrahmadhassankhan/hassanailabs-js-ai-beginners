// Exercise 13: modules and clean code. Run: node check.js

// 1. Export VERSION as a named export.
export const VERSION = "1.0";

// 2. Make summary the DEFAULT export. summary("Chatbot") gives "Chatbot, version 1.0".
export default function summary(name) {
  return `${name}, version ${VERSION}`;
}

// 3. Export grade, and rewrite it with early returns (no else, no nesting):
//    below 0 or above 100 gives "invalid", 90+ "A", 75+ "B", 50+ "C", lower "F".
export function grade(score) {
  if (score < 0 || score > 100) return "invalid";
  if (score >= 90) return "A";
  if (score >= 75) return "B";
  if (score >= 50) return "C";
  return "F";
}

// 4. loadSettings() loads settings.json with a dynamic import and returns it.
export async function loadSettings() {
  const module = await import("./settings.json", { with: { type: "json" } });
  return module.default;
}
