const fruits = ["apple", "banana", "cherry"];
console.log(fruits[0], fruits.length, fruits.at(-1));
fruits.push("date");
const last = fruits.pop();
fruits.unshift("fig");
const first = fruits.shift();
console.log(fruits, last, first);
console.log(fruits.includes("banana"), fruits.indexOf("cherry"), fruits.lastIndexOf("kiwi"));
console.log(fruits.join(" + "));
