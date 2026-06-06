let num = 153;
let digits = num.toString().length;

function armstrongSum(n) {
    if (n === 0) {
        return 0;
    }
    let digit = n % 10;
    return Math.pow(digit, digits) + armstrongSum(Math.floor(n / 10));
}

if (armstrongSum(num) === num) {
    console.log(num + " is an Armstrong Number");
} else {
    console.log(num + " is not an Armstrong Number");
}