// Iterative Method
let n = 10;
let a = 0, b = 1;

console.log("Fibonacci Series (Iteration):");

for (let i = 0; i < n; i++) {
    console.log(a);
    let next = a + b;
    a = b;
    b = next;
}

// Recursive Method
function fibonacci(num) {
    if (num <= 1) {
        return num;
    }
    return fibonacci(num - 1) + fibonacci(num - 2);
}

console.log("\nFibonacci Series (Recursion):");

for (let i = 0; i < n; i++) {
    console.log(fibonacci(i));
}