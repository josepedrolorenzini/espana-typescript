import * as readline from "readline";

type objeto1 = {
  name: string;
  age?: string | number;
  city?: string;
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const name = rl.question("What is your name? ", (name) => {
  const age = rl.question("What is your age? ", (age) => {
    const city = rl.question("What is your city? ", (city) => {
      const objeto: objeto1 = { name, age, city };
      console.log(objeto);
      rl.close();
    });
  });
});
