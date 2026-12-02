function doHomework (subject, whenDone) {
    console.log(`Doing ${subject} homework....`);
    whenDone();
} 

function celebrate() {
    console.log("Done! Time to play.");
}

doHomework("maths", celebrate); // callback
doHomework("English", () => console.log("Yay!")); // callback

// HIGHER ORDER FUNCTION
// A function that takes in a function

function calculate(x, y, operation) {
    return operation( x, y);
}

console.log(calculate(5, 10, (a, b) => a + b))
console.log(calculate(5, 10, (a, b) => a * b))
console.log(calculate(5, 10, (a, b) => a - b))

function addName (name, append) {
    return append(name)
}

console.log(addName("Esther", () => "Lagos is" + " Esther"))

function calculator(x, y, z, operation) {
    return operation( x, y, z);
}

console.log(calculator(5, 3, 2, (a, b, c) => a + b - c))
console.log(calculator(5, 3, 2, (a, b, c) => a / b * c))
console.log(calculator(5, 3, 2,(a, b, c) => a * b % c))