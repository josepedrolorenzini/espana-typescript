
import * as http from "node:http";
import { connectDB } from "./db/mongodbConn.js";
import type { Db } from "mongodb";
import fs from 'node:fs/promises';
import type {MetaGraph} from "./types/metaGraph.js";
import { console } from "inspector/promises";

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    // Connect once when server starts
    const db: Db = await connectDB();

    const server = http.createServer( async (req, res) => {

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
        return;
      }

      //rick morty json
      if (req.method === "GET" && req.url === "/api/rickmorty") {
        try {
        const rickMortyURL = "https://rickandmortyapi.com/api/character" ;
        const response = await fetch(rickMortyURL);
        const data = await response.json(); 
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
        } catch (error) {
          console.error("Error fetching data from Rick and Morty API:", error);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Internal Server Error" }));
        }
        return;
      }

      // using fetch 
      if (req.method === "GET" && req.url?.startsWith("/api/gettypicode")) {
        try {
        const urlParams = new URLSearchParams(req.url.split('?')[1]);
        const id = urlParams.get('id');
        const apiUrl = id
  ? `https://jsonplaceholder.typicode.com/todos/${id}`
  : "https://jsonplaceholder.typicode.com/todos";
        const response = await fetch(apiUrl);
        const data = await response.json();
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));
        }  
        catch (error) {
          console.error("Error fetching data from Typicode:", error);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Internal Server Error" }));
        }
        return;
      }


      // using GraphQL meta 
      if (req.method === "GET" && req.url?.split("?")[0] === "/api/metaGraphPage") {
        const accessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

        if (!accessToken) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Facebook access token is missing" }));
          return;
        }

        try {
          const host = "graph.facebook.com";
          const apiVersion = 'v27.0';
          const fbUrl = new URL(`https://${host}/${apiVersion}/me/posts`);

          fbUrl.searchParams.set(
            "fields",
            "id,message,created_time,story,full_picture,permalink_url",
          );
          fbUrl.searchParams.set("limit", "100");

          const fbResponse = await fetch(fbUrl,{
            method: "GET",
            headers: {
              "Authorization": `Bearer ${accessToken}`,
              "Accept": "application/json",
            },
          })
          const fbData = await fbResponse.json();

          console.log("Facebook Graph API response:", fbData);
          if (!fbResponse.ok) {
            res.writeHead(fbResponse.status, { "Content-Type": "application/json" });
            res.end(JSON.stringify(fbData));
            return;
          }

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(fbData));
          
        } catch (error) {
          console.error("Error fetching Facebook data:", error);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Internal Server Error" }));
        }
        return;

      }

      // profile page
      if (req.method === "GET" && req.url?.split("?")[0] === "/api/meta") {
        
        try {

          const accessToken = process.env.FACEBOOK_Profile_ACCESS_TOKEN;

          if (!accessToken) {
            throw new Error("Facebook access token is missing");
          }

        const url = `https://graph.facebook.com/v27.0/me?fields=id,name,email,about&access_token=${accessToken}`; 

        const response = await fetch(url, {
          method:"GET",
          headers: {
             "Authorization": `Bearer ${accessToken}`,
             "Accept": "application/json"} ,
        });

        const data: MetaGraph = await response.json();
        console.log("Facebook Graph API response:", data);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(data));

        } catch (error) {
          console.error("Error fetching Facebook data:", error);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Internal Server Error" }));
        }
        return;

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
