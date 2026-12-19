// Exercise 4: a cinema ticket. Run: node starter.js 10 Mon   Check: node check.js
const age = Number(process.argv[2]);   // the first word after the file name
const day = process.argv[3];           // the second word: Mon, Tue ... Sun

let price;
if (age <= 12) {                       // TODO 1: 12 or younger
  price = 5;
} else if (age >= 65) {                // TODO 2: a second test
  price = 6;
} else {
  price = 10;
}

switch (day) {                         // TODO 3: what do we switch on?
  case "Tue":
    price = price - 2;                 // cheap Tuesday
    break;                             // TODO 4: stop here
  case "Sat":
  case "Sun":
    price = price + 1;                 // weekend
}

const group = age >= 18 ? "adult" : "young";      // TODO 5: the ternary
console.log(`${group} ticket: ${price}`);
