// Program to find the sum of natural numbers up to a given input

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", (n) => {
    n = Number(n);

    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    console.log("Sum =", sum);
    rl.close();
});