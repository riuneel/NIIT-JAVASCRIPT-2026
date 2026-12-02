// numbers from 1 to 10
for (let x = 1; x <= 10; x++) {
    console.log(x)
}

//even numbers between 1 and 20
for (let i = 0; i <= 20; i++) {
    if (i % 2 == 0) {
        console.log(i)
    }
}

// numbers from 10 to 1
for (let p = 10; p >= 1; p--) {
    console.log(p)
}

// sum of numbers from 1 to 50
let num = 0
for (z = 0; z <= 50; z++) {
    num += z
}
console.log(num)

// multiplication table of 5 stopping at times 12
for (n = 1; n <= 12; n++) {
    let mult = 5 * n
    console.log('This is 5 times ' +n + ':' + mult)
}