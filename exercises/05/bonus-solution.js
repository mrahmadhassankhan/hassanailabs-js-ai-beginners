// Bonus 5: a times table and a grid
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}
for (let row = 0; row < 3; row++) {
  const cells = [];
  for (let col = 1; col <= 3; col++) {
    cells.push(row * 3 + col);
  }
  console.log(cells.join(" "));
}
