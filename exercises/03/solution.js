// Exercise 3: split a bill. Replace every ____ and run: node check.js
const bill = 87.5;
const people = 4;
const tipPercent = 10;

const tip = bill * tipPercent / 100;        // TODO 1: use the tip percent
const total = bill + tip;                   // TODO 2: the right operator
const each = total / people;

console.log(`Total: ${total.toFixed(2)}`);  // TODO 3: always 2 decimals
console.log(`Each: ${Math.ceil(each * 100) / 100}`); // TODO 4: round UP to a cent
console.log(`Sweets each: ${Math.floor(17 / people)}, left over: ${17 % people}`); // TODO 5
