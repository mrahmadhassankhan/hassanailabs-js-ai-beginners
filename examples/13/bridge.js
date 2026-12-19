import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { shout } = require("./old.cjs");
console.log(shout("from a module"));

const file = fileURLToPath(import.meta.url);
console.log(file);
console.log(pathToFileURL(file).href === import.meta.url);
