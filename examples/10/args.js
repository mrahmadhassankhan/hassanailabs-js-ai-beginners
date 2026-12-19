import os from "node:os";

console.log(process.argv);
const name = process.argv[2];
if (!name) {
  console.error("Usage: node args.js <name>");
  process.exit(1);
}
console.log(`Hello, ${name}! Mode: ${process.env.MODE ?? "normal"}`);
console.log(os.platform(), os.cpus().length > 0, os.homedir());
