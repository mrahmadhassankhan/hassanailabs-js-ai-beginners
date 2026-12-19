// Bonus 6: a menu report
const menu = { tea: 2, cake: 4.5, juice: 3, soup: 6 };
for (const item in menu) {
  console.log(`${item}: ${menu[item].toFixed(2)}`);
}
let best = "";
for (const [item, price] of Object.entries(menu)) {
  if (best === "" || price > menu[best]) best = item;
}
console.log(`Most expensive: ${best}`);
let total = 0;
for (const price of Object.values(menu)) total += price;
console.log(`Total: ${total.toFixed(2)}`);
