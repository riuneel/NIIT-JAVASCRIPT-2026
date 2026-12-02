// SECTION A 
// question 1
const name = " Chidinma Okafor ";
const trimbegin = name.trimStart();
const trimback = trimbegin.trimEnd();

console.log(trimback)
console.log(trimbegin)

// question 2
const word = "javascript";
const upper = word.toUpperCase();
const len = word.length

console.log(upper)
console.log(len)

// question 3
const city = "Lagos";

console.log(city.at(-1))
console.log(city.charAt(0))

// question 4
const question4 = "Welcome to TechCrush";

const contain = question4.includes("Tech")
console.log(contain)

// question 5
const file = "resume.pdf"

const ends = file.endsWith(".pdf")
const start = file.startsWith("cv")

console.log(ends)
console.log(start)

// question 6
const phrase = "I love coding";

const indexlove = phrase.indexOf("love")
console.log(indexlove)

// question 7
const laugh = "Ha"
console.log(laugh.repeat(3))

// question 8
const javatext = "JavaScript";

const slicejava = javatext.slice(4)
const subjava = javatext.substring(0,4)
console.log(slicejava)
console.log(subjava)

// PRACTICAL

// question 9
function emailfixer(word) {
    let trimbegin = word.trimStart();
    let trimend = trimbegin.trimEnd();
    let small = trimend.toLowerCase();
    console.log(small);
}

console.log(emailfixer(" Esther.Ogbu@Gmail.COM "));

// question 10
const fullname = "Ngozi Adaeze Bello";
const fullcase = fullname.toLowerCase();
const fullsplit = fullcase.split(" ");

const firstName = fullsplit.at(0)
const lastName = fullsplit.at(2)
const username = firstName + "_" + lastName

console.log(username)


// // question 11
let initials = "Tunde Bakare";
let initsplit = initials.split(" ");
let init = initsplit.at(0).at(0) + initsplit.at(1).at(0);

console.log(init)

// question 12
const msg = "I am a fronted developer";
const correct = msg.replace("fronted", "frontend")

console.log(correct)

// question 13
const phone = "0803-123-4567";
const phonenumber = phone.replaceAll("-", "");

console.log(phonenumber)

// question 14
const acct = "0123456789";
const four = acct.slice(-4);
const pin = four.padStart(10, "*")

console.log(pin)
// question 15
const sentence = "Backend development is fun";
const splitsentence = sentence.split(" ");
const senlen = splitsentence.length;
console.log(senlen)

// question 16
function reverse(word) {
    let splitp = word.split("").reverse().join("")
     console.log(splitp)
}
console.log(reverse("hello"))

// question 17
const lower = "nigeria";
const capitalise = lower.at(0).toUpperCase() + lower.slice(1);
console.log(capitalise)

// // question 18
const bio = "I am a software engineer who loves building products";
const truncated = bio.slice(0,20) + "...."
console.log(truncated)

// // question 19
function isPalindrome(str) {
    let word = str.toLowerCase();
    let removedspace = word.replaceAll(" ", "");
    let splitword = removedspace.split("").reverse().join("");

    if (splitword === removedspace) {
        console.log(`${str} is a Palindrome Word`);
        return true;
    } else {console.log(`${str} is not a palindrome word`); return false;}

}

console.log(isPalindrome("Level"))
console.log(isPalindrome("Nurses Run"))
console.log(isPalindrome("Lagos"))

// // question 20
function toTitleCase(str) {
    let word = str.split(" ");
    let capitalise = "";
    for (let i = 0; i < word.length; i++) {
        capitalise += word[i].at(0).toUpperCase() + word[i].slice(1) + " ";
    } return capitalise.trim();
}
console.log(toTitleCase("i love node and react"))

// // question 21
function countVowels(str) {
    let counter = 0;
    let word = str.toLowerCase();
    let vword = word.split("");
    for (let i = 0; i < vword.length; i++) {
        if (vword[i] === "a" || vword[i] === "e" || vword[i] === "i" || vword[i] === "o" || vword[i] === "u") {
            counter ++;
        }
    } return counter;
}
console.log(countVowels("TechCrush"))

// // question 22
function longestWord(sentence) {
    let longest = "";
    let word = sentence.split(" ");
    for ( let i = 0; i < word.length; i++) {
        if (word[i].length > longest.length) {
            longest = word[i]
        }
    } return longest;
}

console.log(longestWord("I enjoy programming in JavaScript"))