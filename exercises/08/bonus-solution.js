// Bonus 8: a birthday counter. Run: node bonus-solution.js 2026-07-14
const target = new Date(process.argv[2] ?? "2026-07-14");
const today = new Date();
const days = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
if (days < 0) {
  console.log("That date has passed.");
} else {
  console.log(`Days left: ${days}`);
}
console.log(`It is a ${target.toLocaleDateString("en-GB", { weekday: "long" })}.`);
