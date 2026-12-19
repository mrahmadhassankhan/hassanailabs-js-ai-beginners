let total = 0;
function addToTotal(n) {
  total += n;            // side effect: changes total
}
function addPure(a, b) {
  return a + b;          // pure: same input, same output
}
addToTotal(5); addToTotal(5);
console.log(total, addPure(5, 5), addPure(5, 5));
function countdown(n) {
  if (n === 0) return "Go!";
  return n + " " + countdown(n - 1);
}
console.log(countdown(3));
