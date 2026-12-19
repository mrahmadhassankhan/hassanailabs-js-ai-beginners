// Exercise 7: write three functions. Run: node check.js
// "export" lets check.js use your function. Lesson 13 explains it.

// 1. greet("Sara") gives "Hello, Sara!" and greet("Sara", "Hi") gives "Hi, Sara!"
export function greet(name, greeting) {
  // TODO: give greeting a default value of "Hello", then return the text
}

// 2. average([2, 4, 9]) gives 5. average([]) gives 0 (an empty list has no average).
export function average(numbers) {
  // TODO: add the numbers with a loop, then divide by how many there are
}

// 3. initials("ada lovelace") gives "AL". initials("Grace Brewster Hopper") gives "GBH".
export const initials = (fullName) => {
  // TODO: split into words, take the first letter of each, return them in capitals
};
