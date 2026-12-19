function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) resolve("Welcome in");
    else reject(new Error("Too young"));
  });
}

const p = wait(500);
console.log(p);
p.then(() => console.log("Half a second later:", p));
checkAge(20).then((message) => console.log(message));
checkAge(12).catch((error) => console.log("Rejected:", error.message));
