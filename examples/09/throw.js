function divide(a, b) {
  if (b === 0) throw new Error("Cannot divide by zero");
  return a / b;
}
try {
  console.log(divide(10, 2));
  console.log(divide(1, 0));
  console.log("never printed");
} catch (error) {
  console.log("Caught:", error.message);
}
console.log("The program keeps going");
