const msg = "  Hello AI World  ";
console.log(msg.toUpperCase());
console.log(msg.toLowerCase());
console.log(`[${msg.trim()}]`);
console.log(`[${msg.trimStart()}]`, `[${msg.trimEnd()}]`);
const t = msg.trim();
console.log(t.includes("AI"), t.startsWith("Hello"), t.endsWith("!"));
console.log(t.indexOf("o"), t.lastIndexOf("o"), t.indexOf("z"));
