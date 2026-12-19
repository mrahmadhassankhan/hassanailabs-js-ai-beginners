// Bonus 3: a dice game
const a = Math.floor(Math.random() * 6) + 1;   // 1 to 6
const b = Math.floor(Math.random() * 6) + 1;
const sum = a + b;
console.log(`Rolls: ${a} and ${b}`);
console.log(`Sum: ${sum}`);
console.log(`In binary: ${sum.toString(2)}`);
