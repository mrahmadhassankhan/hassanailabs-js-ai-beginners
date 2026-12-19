const response = await fetch("http://localhost:3011/quote");
console.log(response.ok, response.status);
const data = await response.json();
console.log(data.quote, "by", data.author);

const missing = await fetch("http://localhost:3011/nothing-here");
console.log(missing.ok, missing.status);
console.log(await missing.text());
