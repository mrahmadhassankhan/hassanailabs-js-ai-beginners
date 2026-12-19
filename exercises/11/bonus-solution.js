// Bonus 11: a countdown, then three requests one after another.
// Start the practice server first, in a second terminal: node ../../examples/11/server.js
function countdown() {
  return new Promise((resolve) => {
    let n = 3;
    const timer = setInterval(() => {
      if (n > 0) {
        console.log(n--);
      } else {
        console.log("Go!");
        clearInterval(timer);
        resolve();
      }
    }, 1000);
  });
}

await countdown();
console.time("three requests");
for (let i = 1; i <= 3; i++) {
  const response = await fetch("http://localhost:3011/quote");
  const data = await response.json();
  console.log(i, data.quote);
}
console.timeEnd("three requests");
