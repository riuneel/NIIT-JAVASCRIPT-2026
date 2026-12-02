// let names = ['nabeel','ayomi','charles','praise','malik']

// console.log(names[3])
// console.log(names.length)
// console.log(names.pop()) // removes the last item in an array if no argument/parameter is passed. return type is number, it return the new legth og the array
// console.log(names.push('david')) // add whatever argument or parameter was passed in, into the specified array. return type is number, it return the new legth og the array
// console.log(names.unshift('jeff')) // add the parameter/argument passed in to the beginning of the array. return type is number, it return the new legth og the array
// console.log(names.shift('jeff')) // removes the from the beginning of the array. return type is number, it return the new legth og the array
// console.log(' this is the new list: ' + names)

// let replaced = names.unshift()
// let newName = replaced.shift('Mrs')
// console.log(names)

// HIGHER ORDER ARRAY METHODS
// ForEach is the same as Map but it does not not return a new array, unlike a MAP. They are also LOOPS, always assigns MAPS to a VARIABLE

const products = [
    {name: "Rice", price: 45000, inStock: true},
    {name: "Beans", price: 12000, inStock: false},
    {name: "Garri", price: 8000, inStock: true},
    {name: "Yam", price: 6500, inStock: true}
]

// products.forEach(p => {
//     console.log(p.name);
// });

// products.forEach(p => {
//     console.log(p.inStock === true);
// });

// products.forEach((p, i) => {
//     console.log(`${i + 1}. ${p.name}`);
// });

// let arrOfNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// arrOfNums.forEach(num => {
//     console.log(`${num * 2} = ${num * 2}`)
// })

MAP
const getNames = products.map(p => p.name)
const getPrices = products.map(p => {
    return p.price
})
console.log(getPrices)
console.log(getNames)

const mult = products.map(p => {
    return p.price * 2
})

console.log(mult)

CLASSWORK

const names = ["Esther", "Blessing", "Steph", "Aanu"]
const appendNames = names.map(names => `NIIT_IKD ${names}` )

console.log(appendNames)

const places = [
    {city: "Lagos", population: "230000"},
    {city: "Abuja", population: "100000"},
   {city: "Abeokuta", population: "50000"},
    {city: "Ibadan", population: "12000"}
]

// const cities = places.map (c => c.city)
// console.log(cities)

// const population = places.map (p => p.population)
// console.log(population)

// const appendNigeria = places.map( n => `Nigeria_${n.city}`)
// console.log(appendNigeria)

//FILTER
const filterOne = products.filter(p => p.inStock === true)
console.log(filterOne)

const cityFilter = places.filter( pop => pop.population >= 100000)
console.log(cityFilter)

const searchBox = products.filter(p => p.name.toLowerCase().includes(p.name.toLowerCase()))
console.log(searchBox)
console.log("Git Testing Commit")