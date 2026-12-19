const { shout } = require("./old.cjs");
const path = require("node:path");

console.log(shout("hello"));
console.log(path.basename(__filename));
