const prices = { tea: 2, cake: 4, juice: 3 };
console.log(Object.keys(prices), Object.values(prices));
console.log(Object.entries(prices));
for (const key in prices) {
  console.log(key, prices[key]);
}
const chat = [
  { role: "user", text: "Hello" },
  { role: "model", text: "Hi! How can I help?" },
];
for (const m of chat) console.log(`${m.role}: ${m.text}`);
