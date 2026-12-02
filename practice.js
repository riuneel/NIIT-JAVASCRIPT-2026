// function calculate(num1, num2, operation) {
//     return operation(num1, num2)
// }

// console.log(calculate(20, 5, (num1, num2) => 20 + 5));
// console.log(calculate(20, 5, (num1, num2) => 20 * 5));
// console.log(calculate(20, 5, (num1, num2) => 20 / 5));

// function greetUser(name, greeting) {
//     return greeting(`${name}`);
// }

// console.log(greetUser("David", name => `Welcome, ${name}!`));

// const students = [
//     { name: "David", score: 85, passed: true },
//     { name: "Esther", score: 45, passed: false },
//     { name: "John", score: 72, passed: true },
//     { name: "Sarah", score: 90, passed: true },
//     { name: "Peter", score: 35, passed: false }
// ];

// students.forEach(n => {
//     console.log(n.name)
// })

// students.forEach((n, i) => {
//     console.log(`${i + 1}. ${n.name}`)
// })

// students.forEach(n => {
//     if (n.passed === true) {
//         console.log(n.name)
//     }
// })

// students.forEach(n => {
//     let x = 0;
//     for(let i = 0; i < students.length; i++ ){
//         if (n.score < 100) {
//             x = 100 - n.score;
//             console.log(`${n.name} needs ${x} more marks`)
//         }
//     } 
// })

// const products = [
//     { name: "Laptop", price: 450000, inStock: true },
//     { name: "Mouse", price: 15000, inStock: true },
//     { name: "Keyboard", price: 25000, inStock: false },
//     { name: "Monitor", price: 180000, inStock: true },
//     { name: "USB Cable", price: 5000, inStock: false }
// ];

// products.forEach( p => {
//     console.log(p.name)
// })

// products.forEach( p => {
//    let stock = "";
//     for(let i = 0; i < products.length; i++ ){
//         if (p.inStock === true) {
//             stock = p.name;
//             console.log(stock)
//         }
//     } 
// })

// products.forEach( p => {
//    let price = "";
//     for(let i = 0; i < products.length; i++ ){
//         if (p.price > 20000) {
//             price = p.name;
//             console.log(price)
//         }
//     } 
// })

// let total = 0;
// products.forEach(p => {
//     total += p.price;
// })
// console.log(total)

const products = [
    { name: "Laptop", price: 250000, inStock: true, category: "Electronics" },
    { name: "Phone", price: 150000, inStock: false, category: "Electronics" },
    { name: "Shoes", price: 45000, inStock: true, category: "Fashion" },
    { name: "Watch", price: 30000, inStock: true, category: "Fashion" },
    { name: "Tablet", price: 120000, inStock: false, category: "Electronics" },
    { name: "Bag", price: 25000, inStock: true, category: "Fashion" }
];

const productNames = products.map(names => names.name)
console.log(productNames)

const productPrices = products.map(prices => prices.price)
console.log(productPrices)

const doublePrices = products.map(double => {
    return double.price * 2
})
console.log(doublePrices)

const inStocked = products.filter(i => i.inStock === true)
console.log(inStocked)

const exspensive = products.filter(p => p.price >= 100000)
console.log(exspensive)

const fashion = products.filter(f => f.category === "Fashion")
console.log(fashion)

const ikorodu = products.map(con => "NIIT_IKD - " + con.name)
console.log(ikorodu)

const conditions = products.filter(c => {
    return c.inStock === true && c.price < 50000
})
console.log(conditions)

let total
const discount = products.map(discounted => {
    let disc = discounted.price * 0.1
    total = discounted.price - disc
    return `${discounted.name}, discountedPrice: ${total}`
})
console.log(discount)

const filterMap = products.filter(f => f.inStock === true).map(f => f.name)
console.log(filterMap)

const cheapProducts = products
   .filter(cheap => cheap.price < 100000)
   .map(ch => ch.name);

console.log(cheapProducts)

const cheaperProducts = products
   .filter(cheaper => cheaper.inStock === true && cheaper.price < 50000)
   .map(cheaper => cheaper.name);

console.log(cheaperProducts)
console.log("The Third Commit")