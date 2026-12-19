const response = await fetch("http://localhost:3011/echo", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Sara", level: 1 }),
});
const data = await response.json();
console.log(response.status, data);
