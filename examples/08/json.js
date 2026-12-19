const msg = { role: "user", text: "Hi", sent: new Date(Date.UTC(2026, 0, 1)) };
const text = JSON.stringify(msg);
console.log(text);
console.log(JSON.stringify({ a: 1, b: [1, 2] }, null, 2));
const back = JSON.parse(text);
console.log(back.role, typeof back.sent);
const revived = JSON.parse(text, (key, value) => (key === "sent" ? new Date(value) : value));
console.log(revived.sent.getUTCFullYear());
