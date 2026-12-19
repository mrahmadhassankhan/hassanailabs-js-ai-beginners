import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
const name = await rl.question("What is your name? ");
const city = await rl.question("Which city are you in? ");
console.log(`Hello ${name}, enjoy your day in ${city}!`);
rl.close();
