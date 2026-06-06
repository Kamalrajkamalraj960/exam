// Area of Triangle
let base = 10;
let height = 5;

let area = (base * height) / 2;

console.log("Area of Triangle =", area);


// To take input from the user, we can use the readline module in Node.js
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter base: ", (base) => {
  rl.question("Enter height: ", (height) => {
    let area = (base * height) / 2;
    console.log("Area of Triangle =", area);
    rl.close();
  });
});