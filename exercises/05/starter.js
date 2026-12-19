// Exercise 5: a shopping list. Replace every ____ and run: node check.js
const list = ["milk", "bread"];
list.____("eggs");                     // TODO 1: add eggs at the end
list.____("tea");                      // TODO 2: add tea at the start
console.log(list.____(", "));          // TODO 3: tea, milk, bread, eggs

// TODO 4: print each item with its number: 1. tea, 2. milk ...
for (let i = 0; i < ____; i++) {
  console.log(`${i + 1}. ${list[i]}`);
}

// TODO 5: count the items with more than 4 letters
let long = 0;
for (const item of list) {
  if (____) long++;
}
console.log(`Long names: ${long}`);
