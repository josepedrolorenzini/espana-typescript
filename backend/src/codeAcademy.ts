import fs from "node:fs/promises";
import path from "node:path";
import * as http from "node:http";

const server = http.createServer(async (req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    // console.log(path);
    // console.log("__dirname:", __dirname);
    // console.log("Archivo actual:", __filename);

    console.log("import.meta.dirname:", import.meta.dirname);
    res.end("Hello World!");
    return;
  }

  if (req.method === "GET" && req.url === "/api/codeacademy") {
    try {
      const data = await fs.readFile("./src/codeAcademy.json", "utf-8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    } catch (error) {
      console.error("Error reading codeAcademy.json:", error);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Internal Server Error" }));
    }
  }
});

server.listen(3005, () => {
  console.log("Server is running on http://localhost:3005");
});
