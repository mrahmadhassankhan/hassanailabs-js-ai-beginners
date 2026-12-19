import describe, { add, PI as pie } from "./math.js";
import * as math from "./math.js";

console.log(add(2, 3), pie);
console.log(describe(7));
console.log(Object.keys(math));
console.log(math.add(10, 20), math.default(4));
