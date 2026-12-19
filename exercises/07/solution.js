// Exercise 7: write three functions. Run: node check.js
// "export" lets check.js use your function. Lesson 13 explains it.

// 1. greet("Sara") gives "Hello, Sara!" and greet("Sara", "Hi") gives "Hi, Sara!"
export function greet(name, greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

// 2. average([2, 4, 9]) gives 5. average([]) gives 0 (an empty list has no average).
export function average(numbers) {
  if (numbers.length === 0) return 0;
  let sum = 0;
  for (const n of numbers) sum += n;
  return sum / numbers.length;
}

// 3. initials("ada lovelace") gives "AL". initials("Grace Brewster Hopper") gives "GBH".
export const initials = (fullName) => {
  let result = "";
  for (const word of fullName.split(" ")) result += word[0];
  return result.toUpperCase();
};
