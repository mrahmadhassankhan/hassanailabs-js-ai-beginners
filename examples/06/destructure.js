const reply = { role: "model", text: "Sure!", tokens: 12 };
const { role, text } = reply;
const { tokens: used, cost = 0 } = reply;
console.log(role, text, used, cost);
const [first, second] = ["a", "b", "c"];
const [, , third] = ["a", "b", "c"];
console.log(first, second, third);
