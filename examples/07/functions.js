function greet(name) {
  return `Hello, ${name}!`;
}
function price(amount, tax = 0.2) {
  return amount + amount * tax;
}
console.log(greet("Sara"), greet());
console.log(price(100), price(100, 0));
const shout = function (text) {
  return text.toUpperCase() + "!";
};
console.log(shout("hi"));
