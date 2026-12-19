const names = ["Ana", "Ben", "Cy"];
for (let i = 0; i < names.length; i++) {
  console.log(i, names[i]);
}
for (const name of names) {
  console.log("Hello", name);
}
names.forEach((name, i) => console.log(`${i + 1}. ${name}`));
