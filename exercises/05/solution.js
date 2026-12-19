// Exercise 5: a shopping list. Replace every ____ and run: node check.js
const list = ["milk", "bread"];
list.push("eggs");                     // TODO 1: add eggs at the end
list.unshift("tea");                   // TODO 2: add tea at the start
console.log(list.join(", "));          // TODO 3: tea, milk, bread, eggs

// TODO 4: print each item with its number: 1. tea, 2. milk ...
for (let i = 0; i < list.length; i++) {
  console.log(`${i + 1}. ${list[i]}`);
}

// TODO 5: count the items with more than 4 letters
let long = 0;
for (const item of list) {
  if (item.length > 4) long++;
}
console.log(`Long names: ${long}`);
