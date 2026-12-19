total = 10;
console.log(globalThis.total);

with (Math) {
  console.log(max(3, 9), round(2.5));
}

console.log(eval("2 + 3 * 4"));
console.log(void 0, typeof globalThis);
