// assigning the html id's to javascripts variables
const counter = document.querySelector('#count');
const plusBtn = document.querySelector('#plus');
const minusBtn = document.querySelector('#subtract');
const resetBtn = document.querySelector('#reset');

// initialise count
let count = 0;

// update the counter on the html and the display
function show () {counter.textContent = count;}

// count handlers
plusBtn.addEventListener('click', () => { count++; show(); });
minusBtn.addEventListener('click', () => { count--; show(); });
resetBtn.addEventListener('click', () => { count = 0; show(); });