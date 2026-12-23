import { GoogleGenAI } from "@google/genai";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import * as dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function main() {
  const rl = readline.createInterface({ input, output });

  const userInput = await rl.question("Escriba su pregunta: ");
  rl.close();

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: userInput,
    config: {
      systemInstruction: "Eres un profesor de programación claro y directo.",
    },
  });

  console.log(response.text);
}

main().catch(console.error);
