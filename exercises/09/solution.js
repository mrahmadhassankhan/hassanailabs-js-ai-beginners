// Exercise 9: fix the bugs. Run: node check.js
// Each of the first two functions has one bug. Read the error, find the line, fix it.

// 1. total([5, 10, 20]) gives 35, and total([]) gives 0
export function total(prices) {
  let sum = 0;
  for (let i = 0; i < prices.length; i++) {
    sum += prices[i];
  }
  return sum;
}

// 2. firstWord("hello big world") gives "HELLO"
export function firstWord(text) {
  const word = text.split(" ")[0];
  return word.toUpperCase();
}

// 3. safeParse('{"a": 1}') gives { a: 1 }. safeParse("{bad") gives null instead of crashing.
export function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// 4. checkAge(30) gives 30. checkAge(-5) throws "Age cannot be negative".
export function checkAge(age) {
  if (age < 0) throw new Error("Age cannot be negative");
  return age;
}
