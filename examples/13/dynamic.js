import settings from "./settings.json" with { type: "json" };
console.log(settings.model);

const wantMaths = process.argv[2] === "maths";
if (wantMaths) {
  const { add } = await import("./math.js");
  console.log("Loaded only when needed:", add(1, 1));
}

const status = await new Promise((resolve) => setTimeout(() => resolve("ready"), 200));
console.log("Top-level await:", status);
