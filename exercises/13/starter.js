// Exercise 13: modules and clean code. Run: node check.js

// 1. Export VERSION as a named export.
const VERSION = "1.0";

// 2. Make summary the DEFAULT export. summary("Chatbot") gives "Chatbot, version 1.0".
function summary(name) {
  return `${name}, version ${VERSION}`;
}

// 3. Export grade, and rewrite it with early returns (no else, no nesting):
//    below 0 or above 100 gives "invalid", 90+ "A", 75+ "B", 50+ "C", lower "F".
export function grade(score) {
  let result;
  if (score >= 0 && score <= 100) {
    if (score >= 90) {
      result = "A";
    } else {
      result = "B";
    }
  }
  return result;
}

// 4. loadSettings() loads settings.json with a dynamic import and returns it.
export async function loadSettings() {
  // TODO: await import("./settings.json", { with: { type: "json" } }) and return its .default
}
