const map = new Map();
map.set("Ana", 10).set("Ben", 7);
map.set(42, "a number key");
console.log(map.get("Ana"), map.has("Cy"), map.size);
map.delete(42);
for (const [name, score] of map) console.log(name, score);
console.log([...map.entries()], [...map.keys()]);
