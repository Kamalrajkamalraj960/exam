// Program to generate a pyramid pattern

let rows = 5;

for (let i = 1; i <= rows; i++) {
    let pattern = "";

    // Spaces
    for (let j = 1; j <= rows - i; j++) {
        pattern += " ";
    }

    // Stars
    for (let k = 1; k <= (2 * i - 1); k++) {
        pattern += "*";
    }

    console.log(pattern);
}

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter number of rows: ", (rows) => {
    for (let i = 1; i <= rows; i++) {
        let pattern = " ".repeat(rows - i) + "*".repeat(2 * i - 1);
        console.log(pattern);
    }
    rl.close();
});