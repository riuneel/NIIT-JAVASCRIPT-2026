function checkNumber(number) {
    if (number % 2 === 0) {
        console.log(`${number} is an Even Number.`);
    } else {
        console.log(`${number} is an Odd Number.`);
    }
}

function checkValue(value) {
    if (value > 0) {
        console.log(`${value} is a Positive Number.`);
    } else if (value < 0) {
        console.log(`${value} is a Negative Number.`);
    } else {
        console.log(`${value} is Zero.`);
    }
}

function checkEligibility(age) {
    if (age >= 18) {
        return 'You are eligible to vote.';
    } else {
        return 'You are not eligible to vote.';
    }
}

function calculate(num1, num2, operator) {
    let answer;
    if (operator === '+') {
        answer = num1 + num2;
        console.log(`The addition of ${num1} and ${num2} is: ${answer}`);
    } else if (operator === '-') {
        answer = num1 - num2;
        console.log(`The subtraction between ${num1} and ${num2} is: ${answer}`);
    } else if (operator === '*') {
        answer = num1 * num2;
        console.log(`The multiplication of ${num1} and ${num2} is: ${answer}`);
    } else if (operator === '/') {
        if (num2 !== 0) {
            answer = num1 / num2;
            console.log(`The division of ${num1} by ${num2} is: ${answer}`);
        } else {
            console.log('Division by zero is not allowed.');
            answer = 'Division by zero is not allowed.';
        }
    } else {
        console.log('Invalid operator. Please use +, -, *, or /.');
        return 'Invalid operator';
    }
    return answer;
}

function calculateDiscount(price) {
    let discount = 0;
    if (price > 50000) {
        discount = price * 0.10;
        return price - discount;
    } else if (price >= 20000 && price <= 50000) {
        discount = price * 0.05;
        return price - discount;
    } else {
        console.log('No discount available.');
        return price;
    }
}

function calculateBonus(salary,years) {
    let bonus = 0;
    if (salary > 100000 && years >= 5) {
        bonus = salary * 0.20;
        return bonus;
    } else if (salary > 100000 || years >= 5) {
        bonus = salary * 0.10;
        return bonus;
    } else {
        console.log('You are not eligible for a bonus.');
        return 0;
    }
}

function withdrawMoney(balance, amount) {
    
    if (amount > balance) {
        return 'Insufficient balance.';
    } else if (amount <= 0) {
        return 'Invalid withdrawal amount.';
    } else if (amount > 100000) {
        return 'Withdrawal limit exceeded.';
    } else {
        balance -= amount;
        return `Withdrawal successful. New balance: ${balance}`;
    }
}


checkNumber(10);
checkNumber(7);
checkNumber(0);


checkValue(25);
checkValue(-12);
checkValue(0);


console.log(checkEligibility(20));
console.log(checkEligibility(15));
console.log(checkEligibility(18));


console.log(calculate(10, 5, '+'));
console.log(calculate(20, 4, '/'));
console.log(calculate(10, 0, '/'));


console.log(calculateDiscount(60000));
console.log(calculateDiscount(30000));
console.log(calculateDiscount(15000));


console.log(calculateBonus(150000, 6));
console.log(calculateBonus(120000, 2));
console.log(calculateBonus(80000, 2));


console.log(withdrawMoney(50000, 10000));
console.log(withdrawMoney(50000, 60000));
console.log(withdrawMoney(200000, 150000));