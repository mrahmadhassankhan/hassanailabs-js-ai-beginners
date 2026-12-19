// Bonus 9: which texts are valid JSON?
const inputs = ['{"ok": true}', "{oops", "[1, 2, 3]", "hello", '"just text"'];
const rows = [];

console.time("report");
for (const input of inputs) {
  try {
    JSON.parse(input);
    console.count("good");
    rows.push({ input, result: "ok" });
  } catch (error) {
    console.count("bad");
    rows.push({ input, result: error.message });
  }
}
console.table(rows);
console.timeEnd("report");
