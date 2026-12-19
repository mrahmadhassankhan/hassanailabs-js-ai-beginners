const reminder = setTimeout(() => console.log("You will never see this"), 500);
clearTimeout(reminder);

let count = 0;
const ticker = setInterval(() => {
  count++;
  console.log("tick", count);
  if (count === 3) {
    clearInterval(ticker);
    console.log("stopped");
  }
}, 300);
