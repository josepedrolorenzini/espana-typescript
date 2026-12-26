// Import the encryptors functions here.
import { caesarCipher, symbolCipher, reverseCipher } from "./encryptors.js";
// const {
//   caesarCipher,
//   symbolCipher,
//   reverseCipher,
// } = require("./encryptors.js");

// Encryption Functions
/////////////////////////////////////////////

const encodeMessage = (str: any) => {
  // Use the encryptor functions here.
  try {
    const encodedMessage = reverseCipher(symbolCipher(caesarCipher(str, 25)));
    console.log("Encoded message:", encodedMessage);
    return reverseCipher(symbolCipher(caesarCipher(str, 25)));
  } catch (error) {
    console.error("Error encoding message:", error);
    throw new Error("Error encoding message: " + error);
  }
};

const decodeMessage = (str: any) => {
  // Use the encryptor functions here.
  try {
    const decodedMessage = reverseCipher(symbolCipher(caesarCipher(str, 25)));
    console.log("Decoded message:", decodedMessage);
    return caesarCipher(symbolCipher(reverseCipher(str)), -25);
  } catch (error) {
    console.error("Error decoding message:", error);
    throw new Error("Error decoding message: " + error);
  }
};

// User input / output.

const handleInput = (userInput: any) => {
  const str = userInput.toString().trim();
  let output;
  if (process.argv[2] === "encode") {
    output = encodeMessage(str);
  }
  if (process.argv[2] === "decode") {
    output = decodeMessage(str);
  }

  process.stdout.write(output + "\n");
  process.exit();
};

// Run the program.
process.stdout.write("Enter the message you would like to encrypt...\n> ");
process.stdin.on("data", handleInput);
