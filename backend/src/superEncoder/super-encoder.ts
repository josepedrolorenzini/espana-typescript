// Import the encryptors functions here.
const {
  caesarCipher,
  symbolCipher,
  reverseCipher,
} = require("./encryptors.js");
// Encryption Functions
/////////////////////////////////////////////

const encodeMessage = (str: any) => {
  // Use the encryptor functions here.
  return reverseCipher(symbolCipher(caesarCipher(str, 25)));
};

const decodeMessage = (str: any) => {
  // Use the encryptor functions here.
  return caesarCipher(symbolCipher(reverseCipher(str)), -25);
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
