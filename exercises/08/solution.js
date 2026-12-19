// Exercise 8: four small tools. Run: node check.js

// 1. countWords("the cat and the hat") gives a Map: the => 2, cat => 1, and => 1, hat => 1
export function countWords(text) {
  const counts = new Map();
  for (const word of text.split(" ")) counts.set(word, (counts.get(word) ?? 0) + 1);
  return counts;
}

// 2. unique(["ai", "js", "ai"]) gives ["ai", "js"] (first time each appears)
export function unique(list) {
  return [...new Set(list)];
}

// 3. saveChat(messages) gives JSON text with 2-space indentation; loadChat(text) turns it back
export const saveChat = (messages) => {
  return JSON.stringify(messages, null, 2);
};
export const loadChat = (text) => {
  return JSON.parse(text);
};

// 4. daysBetween("2026-01-01", "2026-03-01") gives 59
export function daysBetween(from, to) {
  const ms = new Date(to).getTime() - new Date(from).getTime();
  return ms / (1000 * 60 * 60 * 24);
}
