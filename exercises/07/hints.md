# Exercise 7 hints

1. A default value goes in the brackets: `function greet(name, greeting = "Hello")`. Then `return` a template
   literal. Without `return`, a function gives back `undefined`.
2. For `average`: first `if (numbers.length === 0) return 0;`. Then start `let sum = 0;`, add each number with
   `for (const n of numbers)`, and return `sum / numbers.length`.
3. For `initials`: `fullName.split(" ")` gives the words. Start with `let result = "";`, add `word[0]` for each word,
   and return `result.toUpperCase()`.
