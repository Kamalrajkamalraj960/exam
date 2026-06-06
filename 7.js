let str = "Hello World";

let count = {
    a: 0,
    e: 0,
    i: 0,
    o: 0,
    u: 0
};

for (let ch of str.toLowerCase()) {
    if (count.hasOwnProperty(ch)) {
        count[ch]++;
    }
}

console.log("Vowel Count:");
console.log("a =", count.a);
console.log("e =", count.e);
console.log("i =", count.i);
console.log("o =", count.o);
console.log("u =", count.u);