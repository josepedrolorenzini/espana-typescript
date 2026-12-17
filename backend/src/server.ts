
import * as http from "node:http";
import { connectDB } from "./db/mongodbConn.js";
import type { Db } from "mongodb";
import fs from 'node:fs/promises';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    // Connect once when server starts
    const db: Db = await connectDB();

    const server = http.createServer(async (req, res) => {

      // CORS
      res.setHeader( "Access-Control-Allow-Origin", "http://localhost:5173" );
      res.setHeader( "Access-Control-Allow-Methods", "GET, POST, OPTIONS" );
      res.setHeader("Access-Control-Allow-Headers", "Content-Type" );

      if (req.method === "OPTIONS") {
        res.writeHead(204);
        res.end();
        return;
      }

      // Home
      if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, {  "Content-Type": "text/plain" });
        res.end("Hello World!");
      }

      // Read files

      if(req.method === "GET" && req.url === "/fs/readfile") {
          // res.writeHead(200, { "Content-Type": "text/plain" });
          res.writeHead(200, { "Content-Type": "application/json" });
          const data = await fs.readFile('./perfil.json', 'utf-8');
          res.end(JSON.stringify({ message: "File read successfully", myProfile: JSON.parse(data) }));
      }

      // read files the empleos
      else if(req.method === "GET" && req.url === "/fs/readfileempleos") {
          res.writeHead(200, { "Content-Type": "application/json" });
          const data = await fs.readFile('./empleos.json', 'utf-8');
          res.end(JSON.stringify({ message: "File read successfully", empleos: JSON.parse(data) }));
      }
      // read files the empleos

      // Health
      else if (req.method === "GET" && req.url === "/health" ) {
        res.writeHead(200, {"Content-Type": "application/json"});

        res.end(JSON.stringify({ 
          status: "ok",
          uptime: process.uptime()
        }));
      }

      // Submit data
      else if (req.method === "POST" && req.url === "/api/submit") {

        let body = "";
        req.on("data", chunk => {
          body += chunk.toString();
        });

        req.on("end", () => {
          try {
            const parsedData = JSON.parse(body);
            console.log(parsedData);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Success", data: parsedData}));

          } catch {

            res.writeHead(400, {"Content-Type": "application/json"});
            res.end(JSON.stringify({ error: "Invalid JSON"}));
          }
        });
      }

      // Test MongoDB
      else if ( req.method === "GET" &&  req.url === "/testMongodbconnection") {
        res.writeHead(200, { "Content-Type": "application/json"  });

        res.end(JSON.stringify({ message: "MongoDB initialized",database: db.databaseName}));
      } else if( req.method === "GET" && req.url === "/createMongodbuser") {
        try{

          const users = db.collection("users");
          const result = await users.find().toArray();
          res.writeHead(200, {
            "Content-Type": "application/json"
          });
          res.end(JSON.stringify({
            message: "Users retrieved successfully",
            data: result
          }));
        }catch(error){
          console.error("Error creating MongoDB user:", error);
          res.writeHead(500, {
            "Content-Type": "application/json"
          });
          res.end(JSON.stringify({
            error: "Internal Server Error"
          }));
        }
        
      } else if (req.method === "POST" && req.url === "/api/cryptoPrice") {

         let body = "";
         req.on("data", chunk => {
          body += chunk.toString();
        });

        req.on("end" , () =>{
          try{
            const parsedData = JSON.parse(body);
            console.log(parsedData);
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Crypto price request received", data: parsedData}));
          }
          catch(error){
            console.error("Error processing crypto price request:", error);
            res.writeHead(500, {
              "Content-Type": "application/json"
            });
            res.end(JSON.stringify({
              error: "Internal Server Error"
            }));
          }
        })
        

        // res.writeHead(200, { "Content-Type": "application/json" });
        // res.end(JSON.stringify({ message: "Crypto price endpoint hit" }));

      } else {
        res.writeHead(404);
        res.end("Not Found");
      }
    });

    server.listen(PORT, () => {
      console.log(
        `🚀 Server running at http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error);
    process.exitCode = 1;
  }
}

startServer();
