// A tiny practice server for lessons 11 and 12. Start it in a second terminal: node server.js
// Intermediate lesson 15 shows how to write servers like this one.
import http from "node:http";

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  if (req.method === "GET" && req.url === "/quote") {
    res.end(JSON.stringify({ quote: "Simple is better than clever.", author: "Ana" }));
  } else if (req.method === "POST" && req.url === "/echo") {
    let body = "";
    for await (const chunk of req) body += chunk;
    const data = JSON.parse(body);
    res.end(JSON.stringify({ youSent: data, reply: `Hello, ${data.name}!` }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  }
});
server.listen(3011, () => console.log("Practice server on http://localhost:3011"));
