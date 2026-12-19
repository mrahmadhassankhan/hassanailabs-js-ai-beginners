// Exercise 8: four small tools. Run: node check.js

// 1. countWords("the cat and the hat") gives a Map: the => 2, cat => 1, and => 1, hat => 1
export function countWords(text) {
  // TODO: make a new Map, then for each word set its count to (the old count or 0) + 1
}

// 2. unique(["ai", "js", "ai"]) gives ["ai", "js"] (first time each appears)
export function unique(list) {
  // TODO: use a Set
}

// 3. saveChat(messages) gives JSON text with 2-space indentation; loadChat(text) turns it back
export const saveChat = (messages) => {
  // TODO
};
export const loadChat = (text) => {
  // TODO
};

// 4. daysBetween("2026-01-01", "2026-03-01") gives 59
export function daysBetween(from, to) {
  // TODO: make two Dates, subtract getTime(), divide by the milliseconds in one day
}
