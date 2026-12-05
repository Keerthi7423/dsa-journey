
/*
==================================================
JAVASCRIPT WEEK 1 - DAY 5
TOPIC: FUNCTIONS IN JAVASCRIPT
==================================================

Topics:
1. Function declaration
2. Parameters and arguments
3. Return statement
4. Function expression
5. Arrow functions
6. Default parameters
7. Function hoisting
8. Scope
9. Callback functions
10. Closures
*/


// ==================================================
// 1. FUNCTION DECLARATION
// ==================================================

console.log("1. FUNCTION DECLARATION");

function greet() {
    console.log("Hello JavaScript");
}

greet();


// ==================================================
// 2. PARAMETERS AND ARGUMENTS
// ==================================================

console.log("\n2. PARAMETERS AND ARGUMENTS");

function add(a, b) {
    console.log(a + b);
}

add(10, 20);


// ==================================================
// 3. RETURN STATEMENT
// ==================================================

console.log("\n3. RETURN STATEMENT");

function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log("Result:", result);


// ==================================================
// 4. FUNCTION EXPRESSION
// ==================================================

console.log("\n4. FUNCTION EXPRESSION");

const welcome = function() {
    return "Welcome to JavaScript";
};

console.log(welcome());


// ==================================================
// 5. ARROW FUNCTION
// ==================================================

console.log("\n5. ARROW FUNCTION");

const subtract = (a, b) => {
    return a - b;
};

console.log(subtract(20, 10));


// ==================================================
// 6. IMPLICIT RETURN
// ==================================================

console.log("\n6. IMPLICIT RETURN");

const square = number => number * number;

console.log(square(5));


// ==================================================
// 7. DEFAULT PARAMETERS
// ==================================================

console.log("\n7. DEFAULT PARAMETERS");

function sayHello(name = "Guest") {
    return "Hello " + name;
}

console.log(sayHello());
console.log(sayHello("Keerthi"));


// ==================================================
// 8. FUNCTION HOISTING
// ==================================================

console.log("\n8. FUNCTION HOISTING");

displayMessage();

function displayMessage() {
    console.log("Function hoisting works!");
}


// ==================================================
// 9. GLOBAL SCOPE
// ==================================================

console.log("\n9. GLOBAL SCOPE");

let globalName = "JavaScript";

function showName() {
    console.log(globalName);
}

showName();


// ==================================================
// 10. FUNCTION SCOPE
// ==================================================

console.log("\n10. FUNCTION SCOPE");

function showAge() {
    let age = 24;
    console.log("Age:", age);
}

showAge();


// ==================================================
// 11. LEXICAL SCOPE
// ==================================================

console.log("\n11. LEXICAL SCOPE");

function outer() {
    let x = 100;

    function inner() {
        console.log("Outer variable:", x);
    }

    inner();
}

outer();


// ==================================================
// 12. CALLBACK FUNCTION
// ==================================================

console.log("\n12. CALLBACK FUNCTION");

function process(callback) {
    callback();
}

function sayGoodMorning() {
    console.log("Good Morning!");
}

process(sayGoodMorning);


// ==================================================
// 13. CALLBACK WITH PARAMETERS
// ==================================================

console.log("\n13. CALLBACK WITH PARAMETERS");

function calculate(a, b, callback) {
    return callback(a, b);
}

function addition(a, b) {
    return a + b;
}

function multiplication(a, b) {
    return a * b;
}

console.log("Addition:", calculate(10, 20, addition));
console.log("Multiplication:", calculate(10, 20, multiplication));


// ==================================================
// 14. CLOSURES
// ==================================================

console.log("\n14. CLOSURES");

function counter() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const resultCounter = counter();

console.log(resultCounter());
console.log(resultCounter());
console.log(resultCounter());


// ==================================================
// 15. EVEN OR ODD USING FUNCTION
// ==================================================

console.log("\n15. EVEN OR ODD");

function checkEvenOdd(number) {

    if (number % 2 === 0) {
        return "Even";
    }

    return "Odd";
}

console.log(checkEvenOdd(10));
console.log(checkEvenOdd(7));


// ==================================================
// 16. LARGEST OF TWO NUMBERS
// ==================================================

console.log("\n16. LARGEST NUMBER");

function findLargest(a, b) {

    if (a > b) {
        return a;
    }

    if (b > a) {
        return b;
    }

    return "Both numbers are equal";
}

console.log(findLargest(10, 20));


// ==================================================
// 17. FACTORIAL USING FUNCTION
// ==================================================

console.log("\n17. FACTORIAL");

function factorial(number) {

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5));


// ==================================================
// 18. REVERSE A STRING USING FUNCTION
// ==================================================

console.log("\n18. REVERSE STRING");

function reverseString(str) {

    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("JavaScript"));


// ==================================================
// 19. SUM OF NUMBERS USING FUNCTION
// ==================================================

console.log("\n19. SUM OF NUMBERS");

function sumNumbers(number) {

    let sum = 0;

    for (let i = 1; i <= number; i++) {
        sum += i;
    }

    return sum;
}

console.log(sumNumbers(10));


// ==================================================
// 20. FUNCTION WITH MULTIPLE PARAMETERS
// ==================================================

console.log("\n20. MULTIPLE PARAMETERS");

function calculateTotal(price, quantity, discount = 0) {

    let total = price * quantity;

    return total - discount;
}

console.log(calculateTotal(100, 3));
console.log(calculateTotal(100, 3, 50));


// ==================================================
// 21. PRACTICE PROBLEMS - SOLVE YOURSELF
// ==================================================

/*
QUESTION 1:
Write a function to find the largest of three numbers.

QUESTION 2:
Write an arrow function to check whether a number
is positive, negative or zero.

QUESTION 3:
Write a function to calculate the factorial of 7.

QUESTION 4:
Write a function to reverse a string.

QUESTION 5:
Write a function to check whether a string is
a palindrome.

QUESTION 6:
Write a function to count the digits in a number.

QUESTION 7:
Write a function to check whether a number is prime.

QUESTION 8:
Write a function to calculate the sum of digits.

QUESTION 9:
Create a counter using closures.

QUESTION 10:
Create a function that accepts another function
as an argument and executes it.

IMPORTANT:
Solve these problems independently.
Do not immediately copy solutions.
*/


// ==================================================
// END OF DAY 5
// NEXT TOPIC: ARRAYS IN JAVASCRIPT
// ==================================================
