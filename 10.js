// Factorial using Iteration

let n = 5;
let fact = 1;

for (let i = 1; i <= n; i++) {
    fact *= i;
}

console.log("Iteration Factorial =", fact);


// Factorial using Recursion

function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

console.log("Recursion Factorial =", factorial(n));