import http from "node:http";

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "ok", env: process.env.NODE_ENV || "dev" }));
});

server.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});