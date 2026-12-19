// Bonus 7: recursion and a callback
function factorial(n) {
  if (n === 0) return 1;          // the base case stops the recursion
  return n * factorial(n - 1);
}
function repeat(times, fn) {
  for (let i = 1; i <= times; i++) fn(i);
}
console.log(factorial(5), factorial(0));
repeat(3, (i) => console.log("round", i));
