const d = new Date(2026, 0, 31, 9, 30);   // 31 January: months start at 0
console.log(d.getFullYear(), d.getMonth(), d.getDate(), d.getDay(), d.getHours());
d.setDate(d.getDate() + 1);
console.log(d.toISOString());
console.log(d.toLocaleDateString("en-GB"), d.toLocaleDateString("en-US"));
const start = Date.now();
console.log(typeof start, start > 1_700_000_000_000, d.getTime());
