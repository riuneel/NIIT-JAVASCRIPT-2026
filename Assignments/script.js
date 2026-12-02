document.addEventListener("DOMContentLoaded", () => {
    const name = 'Nabeel';
    alert(`Hello, ${name}`);
});

const age = 18;
console.log(`I am ${age} years old.`);

function isEven (n) {
    return n % 2 === 0;
};

console.log(isEven(24))
console.log(isEven(25))

const button = document.querySelector("#bgcolor")
button.addEventListener("click", () => {
    document.body.style.backgroundColor = 'red';
} );

const input = document.querySelector("#nameInput")
const output = document.querySelector("#output")
const btn = document.querySelector("#enter")

btn.addEventListener('click', () => {
    output.textContent =  `Hello, ${input.value}`;
})

const toggleBtn = document.querySelector("#darkmode");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
