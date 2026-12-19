let count = 3;
while (count > 0) {
  console.log("count", count);
  count--;
}
let tries = 0;
do {
  tries++;
} while (tries < 0);
console.log("tries", tries);
for (let n = 1; n <= 6; n++) {
  if (n === 2) continue;
  if (n === 5) break;
  console.log("n", n);
}
