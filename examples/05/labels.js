const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(grid[1][2], grid.length);
outer: for (const row of grid) {
  for (const cell of row) {
    if (cell === 2) continue outer;
    if (cell === 8) break outer;
    console.log(cell);
  }
}
check: {
  if (grid.length > 2) break check;
  console.log("never printed");
}
