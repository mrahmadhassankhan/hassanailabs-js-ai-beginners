// Bonus 2: initials and a web address
const fullName = "  ada lovelace  ";
const clean = fullName.trim();                 // "ada lovelace"
const parts = clean.split(" ");                // [ "ada", "lovelace" ]
const initials = (parts[0][0] + parts[1][0]).toUpperCase();
console.log(initials);
console.log(clean.replaceAll(" ", "-"));
