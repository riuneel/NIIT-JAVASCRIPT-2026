// let studentName = prompt('Full Name: ')
// let course = prompt('Course Name: ')
// let tutor = 'Esther Uzomma'


// let sentence = `My fullname is ${studentName}, I am currently studying ${course} and My tutor is ${tutor}`
// // document.write(sentence); // ovewrites the html and directly inouts it on the webpage instead of console.

// // OR

// // Find the HTML element by its ID and change its text
// document.getElementById('greeting').textContent = sentence;

// // console.log(sentence)

// let sigUpPassword = "Nabeel123 "
// let savedPassword = sigUpPassword.trim()
// let signInPassword = "Nabeel123 "

// if(savedPassword === signInPassword) {
//     console.log('Logged In')
// } else {
//     console.log('failed')
// }

// const test = " Nabeel ";
// let trimmedStart = test.trimStart()
// let trimmedEnd = test.trimEnd()

// console.log(test)
// console.log(trimmedEnd)
// console.log(trimmedStart)

// const example = "I love JavaScript";

// let includeWord = example.includes("love") // return type boolean
// let startWith = example.startsWith("I")  // return type boolean
// let endWith = example.endsWith("Script")  // return type boolean
// let indexWord = example.indexOf("love")  // return type of word position, else -1, only takes the first instance of the word even if there are multiple in the same text body
// let indexLast = example.lastIndexOf("t") // return the position of the last letter or word

// console.log(includeWord)
// console.log(startWith)
// console.log(endWith)
// console.log(indexWord)
// console.log(indexLast)

// const word = "Rabiu Muhammed Nabeel";

// let slicedWord = word.slice(0, 6) // give it an index to start the slicing anf the second index for where it should stop
// let slicedEnd = word.slice(-6) // starts counting from the negative of the last word from zero
// let slicedMiddle = word.slice(6, 14)
// let subWord = word.substring(6, 14)
// let atWord = word.at(6)
// let charWord = word.charAt(7)

// console.log(slicedWord)
// console.log(slicedEnd)
// console.log(slicedMiddle)
// console.log(subWord)
// console.log(atWord)
// console.log(charWord)

// let article = "esther is a woman, esther loves reading, esther can teach."

// let replacing = article.replace("esther", "Esther")
// let rep = article.replace(article.substring(18, 25), "she")

// console.log(replacing)
// console.log(rep)

// let travis = "fein "
// let repeated = travis.repeat(20)
// console.log(repeated)

// const fullname = "Nabeel-Muhammed-Rabiu"

// let commasplit = fullname.split(",")
// let spacesplit = fullname.split(" ")
// let hsplit = fullname.split("-")

// console.log(commasplit)
// console.log(spacesplit)
// console.log(hsplit)

// let newString = "She is a nice girl, but she can be mean sometimes"
// let  splitstring = newString.split(" ")

// let joined = splitstring.join(" ")

// console.log(splitstring)
// console.log(joined)

// let palindrome = 'madam'
// let split = palindrome.split("").reverse().join("")

// if (palindrome) {
//     console.log(`${palindrome} is a Palindrome`)
// } else {
//     console.log("It is not a palindrome")
// }
// console.log(split)

// function palind(word) {
//     let splitp = word.split("").reverse().join("")

//     if (word === splitp) {
//         console.log(`${word} is a Palindrome`)
//     } else {
//         console.log("It is not a palindrome")
//     } console.log(splitp)
// }
// console.log(palind("madam"))