export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export default function describe(n) {
  return `${n} is ${n % 2 === 0 ? "even" : "odd"}`;
}
