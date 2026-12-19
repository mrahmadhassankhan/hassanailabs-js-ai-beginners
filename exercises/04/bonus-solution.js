// Bonus 4: a password checker. Run: node bonus-solution.js MySecret42
const password = process.argv[2] ?? "";
const hasDigit = /[0-9]/.test(password);
if (password.length >= 10 && hasDigit) {
  console.log("strong");
} else if (password.length >= 8) {
  console.log("ok");
} else {
  console.log("weak");
}
