const age = 15;
const hasTicket = true;
if (age >= 18) {
  console.log("Adult price");
} else if (age >= 13) {
  console.log("Teen price");
} else {
  console.log("Child price");
}
if (hasTicket && age >= 13) console.log("Welcome in");
const label = age >= 18 ? "adult" : "minor";
console.log(label);
