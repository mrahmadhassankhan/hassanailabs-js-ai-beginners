const double = (n) => n * 2;
const add = (a, b) => {
  const sum = a + b;
  return sum;
};
const makeUser = (name) => ({ name, admin: false });
console.log(double(4), add(2, 3), makeUser("Ana"));
const nums = [3, 1, 2];
nums.forEach((n) => console.log("item", n));
function twice(fn, value) {
  return fn(fn(value));
}
console.log(twice(double, 5));
