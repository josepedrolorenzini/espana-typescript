import fs from "fs";
import path from "node:path";

let secretWord = null;
const dirname = import.meta.dirname;
const rutaJSON = path.resolve(
  import.meta.dirname,
  "../src/json",
  "languages.json",
);
const filePath = path.resolve("./fileOne.txt");

let readData = (err: NodeJS.ErrnoException | null, data: string): void => {
  console.log("dirname: " + dirname);
  console.log("rutaJSON: " + rutaJSON);
  console.log("filePath: " + filePath);

  if (!fs.existsSync(rutaJSON)) {
    fs.writeFileSync(
      rutaJSON,
      JSON.stringify(
        { languages: ["php", "javascript", "typescript", "python"] },
        null,
        2,
      ),
    );
    console.log(data);
  }

  try {
    fs.readFile(rutaJSON, "utf-8", (err, data) => {
      if (err) {
        console.error("Error reading file:", err);
        return;
      }
      console.log(data);
    });
  } catch (error) {
    console.error("Error reading file:", error);
  }
};

readData(null, "Reading file...");

///https://hernandezcastilloabogados.com/deroga-pp-ley-de-memoria-democratica/?utm_source=chatgpt.com
/*
const fs = require('fs');

let secretWord = null;


let readDataCallback = (err,data) => {
 if (err) {
    console.log(`Something went wrong: ${err}`);
  } else {
    console.log(`Provided file contained: ${data}`);
  }
}

fs.readFile("./fileOne.txt" , 'utf-8', readDataCallback) ; 
fs.readFile('./anotherFile.txt', 'utf-8', readDataCallback);
fs.readFile('./finalFile.txt', 'utf-8', readDataCallback);
*/
