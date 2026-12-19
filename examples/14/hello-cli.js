#!/usr/bin/env node
// A script you can run like a command: chmod +x hello-cli.js, then ./hello-cli.js
const words = process.argv.slice(2).join(" ");
console.log("Hello from a command!", words ? `You said: ${words}` : "No words given.");
