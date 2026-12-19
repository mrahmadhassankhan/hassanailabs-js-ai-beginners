// Exercise 3: split a bill. Replace every ____ and run: node check.js
const bill = 87.5;
const people = 4;
const tipPercent = 10;

const tip = bill * ____ / 100;              // TODO 1: use the tip percent
const total = bill ____ tip;                // TODO 2: the right operator
const each = total / people;

console.log(`Total: ${total.____(2)}`);     // TODO 3: always 2 decimals
console.log(`Each: ${Math.____(each * 100) / 100}`); // TODO 4: round UP to a cent
console.log(`Sweets each: ${Math.floor(17 / people)}, left over: ${17 ____ people}`); // TODO 5
