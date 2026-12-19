function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function makeTea() {
  console.log("Boiling water...");
  await wait(500);
  console.log("Steeping...");
  await wait(500);
  return "Tea is ready";
}

const message = await makeTea();
console.log(message);
