
// /*
// ========================================
// JAVASCRIPT WEEK 1 - DAY 7
// COMPLETE REVISION
// ========================================
// */


// // ========================================
// // 1. VARIABLES
// // ========================================

// var name = "Keerthi";
// let age = 24;
// const country = "India";

// console.log(name);
// console.log(age);
// console.log(country);


// // ========================================
// // 2. DATA TYPES
// // ========================================

// let studentName = "Keerthi";
// let studentAge = 24;
// let isDeveloper = true;
// let salary;
// let value = null;

// console.log(typeof studentName);
// console.log(typeof studentAge);
// console.log(typeof isDeveloper);
// console.log(typeof salary);
// console.log(typeof value);


// // ========================================
// // 3. OPERATORS
// // ========================================

// let a = 10;
// let b = 5;

// console.log("Addition:", a + b);
// console.log("Subtraction:", a - b);
// console.log("Multiplication:", a * b);
// console.log("Division:", a / b);
// console.log("Modulus:", a % b);
// console.log("Exponent:", a ** b);

// console.log("Equal:", 10 == "10");
// console.log("Strict Equal:", 10 === "10");


// // ========================================
// // 4. CONDITIONAL STATEMENTS
// // ========================================

// let marks = 85;

// if (marks >= 90) {
//     console.log("Grade A");
// } else if (marks >= 75) {
//     console.log("Grade B");
// } else {
//     console.log("Grade C");
// }


// // Ternary Operator

// let ageCheck = 20;

// let eligibility = ageCheck >= 18
//     ? "Eligible"
//     : "Not Eligible";

// console.log(eligibility);


// // Switch

// let day = 2;

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     default:
//         console.log("Invalid day");
// }


// // ========================================
// // 5. LOOPS
// // ========================================

// // For loop

// for (let i = 1; i <= 5; i++) {
//     console.log("For:", i);
// }


// // While loop

// let i = 1;

// while (i <= 5) {
//     console.log("While:", i);
//     i++;
// }


// // Do while loop

// let j = 1;

// do {
//     console.log("Do while:", j);
//     j++;
// } while (j <= 5);


// // Break

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) {
//         break;
//     }

//     console.log("Break:", i);
// }


// // Continue

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) {
//         continue;
//     }

//     console.log("Continue:", i);
// }


// // ========================================
// // 6. FUNCTIONS
// // ========================================

// // Function declaration

// function greet() {
//     console.log("Hello JavaScript");
// }

// greet();


// // Parameters and arguments

// function add(a, b) {
//     return a + b;
// }

// console.log("Addition:", add(10, 20));


// // Function expression

// const subtract = function(a, b) {
//     return a - b;
// };

// console.log("Subtraction:", subtract(20, 5));


// // Arrow function

// const multiply = (a, b) => {
//     return a * b;
// };

// console.log("Multiplication:", multiply(5, 4));


// // Implicit return

// const divide = (a, b) => a / b;

// console.log("Division:", divide(20, 5));


// // Default parameters

// function welcome(name = "Guest") {
//     console.log("Welcome", name);
// }

// welcome();
// welcome("Keerthi");


// // Function hoisting

// sayHello();

// function sayHello() {
//     console.log("Function hoisting example");
// }


// // ========================================
// // 7. SCOPE
// // ========================================

// // Global scope

// let globalMessage = "Global variable";

// function showGlobal() {
//     console.log(globalMessage);
// }

// showGlobal();


// // Function scope

// function functionScope() {
//     let message = "Inside function";
//     console.log(message);
// }

// functionScope();


// // Block scope

// if (true) {
//     let blockMessage = "Inside block";
//     console.log(blockMessage);
// }


// // ========================================
// // 8. CALLBACK FUNCTION
// // ========================================

// function processUser(name, callback) {
//     console.log("User:", name);
//     callback();
// }

// function completed() {
//     console.log("Process completed");
// }

// processUser("Keerthi", completed);


// // ========================================
// // 9. CLOSURE
// // ========================================

// function counter() {
//     let count = 0;

//     return function() {
//         count++;
//         return count;
//     };
// }

// let increment = counter();

// console.log("Counter:", increment());
// console.log("Counter:", increment());
// console.log("Counter:", increment());


// // ========================================
// // 10. ARRAYS
// // ========================================

// let fruits = ["Apple", "Banana", "Mango"];

// console.log("Fruits:", fruits);
// console.log("First fruit:", fruits[0]);
// console.log("Array length:", fruits.length);


// // Modify array

// fruits[1] = "Orange";

// console.log("Modified:", fruits);


// // ========================================
// // 11. ARRAY METHODS
// // ========================================

// let numbers = [10, 20, 30];

// numbers.push(40);
// console.log("Push:", numbers);

// numbers.pop();
// console.log("Pop:", numbers);

// numbers.unshift(5);
// console.log("Unshift:", numbers);

// numbers.shift();
// console.log("Shift:", numbers);


// // ========================================
// // 12. SLICE AND SPLICE
// // ========================================

// let original = [10, 20, 30, 40, 50];

// let sliced = original.slice(1, 4);

// console.log("Slice:", sliced);
// console.log("Original:", original);


// let spliceArray = [10, 20, 30, 40];

// spliceArray.splice(1, 2);

// console.log("Splice:", spliceArray);


// // ========================================
// // 13. MAP
// // ========================================

// let values = [1, 2, 3, 4, 5];

// let doubled = values.map(num => num * 2);

// console.log("Doubled:", doubled);


// // ========================================
// // 14. FILTER
// // ========================================

// let evenNumbers = values.filter(num => num % 2 === 0);

// console.log("Even numbers:", evenNumbers);


// // ========================================
// // 15. REDUCE
// // ========================================

// let total = values.reduce((sum, num) => {
//     return sum + num;
// }, 0);

// console.log("Total:", total);


// // Reduce with a non-zero initial value

// let reduceResult = [1, 2, 3].reduce((sum, num) => {
//     return sum + num;
// }, 5);

// console.log("Reduce result:", reduceResult);


// // ========================================
// // 16. FOREACH
// // ========================================

// values.forEach(num => {
//     console.log("Number:", num);
// });


// // ========================================
// // 17. FIND AND FINDINDEX
// // ========================================

// let scores = [10, 20, 30, 40, 50];

// let firstMatch = scores.find(num => num > 25);

// let firstIndex = scores.findIndex(num => num > 25);

// console.log("Find:", firstMatch);
// console.log("Find index:", firstIndex);


// // ========================================
// // 18. SPREAD OPERATOR
// // ========================================

// let first = [1, 2, 3];
// let second = [4, 5, 6];

// let combined = [...first, ...second];

// console.log("Combined:", combined);


// // ========================================
// // 19. ARRAY DESTRUCTURING
// // ========================================

// let student = ["Keerthi", 24, "Developer"];

// let [studentName, studentAge, studentRole] = student;

// console.log(studentName);
// console.log(studentAge);
// console.log(studentRole);


// // ========================================
// // 20. NESTED ARRAYS
// // ========================================

// let matrix = [
//     [1, 2],
//     [3, 4],
//     [5, 6]
// ];

// console.log("Nested value:", matrix[1][0]);


// // ========================================
// // 21. METHOD CHAINING
// // ========================================

// let chainNumbers = [1, 2, 3, 4, 5];

// let chainResult = chainNumbers
//     .filter(num => num % 2 !== 0)
//     .map(num => num * 2)
//     .reduce((total, num) => total + num, 0);

// console.log("Chaining result:", chainResult);


// // Expected output: 18


// // ========================================
// // 22. PRACTICAL CODING PROBLEMS
// // ========================================


// // Problem 1: Even or Odd

// function checkEvenOdd(num) {
//     return num % 2 === 0 ? "Even" : "Odd";
// }

// console.log(checkEvenOdd(10));
// console.log(checkEvenOdd(7));


// // Problem 2: Factorial

// function factorial(num) {
//     let result = 1;

//     for (let i = 1; i <= num; i++) {
//         result *= i;
//     }

//     return result;
// }

// console.log("Factorial:", factorial(5));


// // Problem 3: Sum of Array

// function sumArray(arr) {
//     return arr.reduce((total, num) => total + num, 0);
// }

// console.log("Array sum:", sumArray([10, 20, 30]));


// // Problem 4: Find Largest Number

// function findLargest(arr) {
//     return Math.max(...arr);
// }

// console.log("Largest:", findLargest([10, 50, 20, 80, 30]));


// // Problem 5: Reverse String

// function reverseString(str) {
//     return str.split("").reverse().join("");
// }

// console.log("Reversed:", reverseString("JavaScript"));


// // Problem 6: Count Even Numbers

// function countEven(arr) {
//     return arr.filter(num => num % 2 === 0).length;
// }

// console.log("Even count:", countEven([1, 2, 3, 4, 5, 6]));


// // Problem 7: Remove Duplicates

// function removeDuplicates(arr) {
//     return [...new Set(arr)];
// }

// console.log("Unique:", removeDuplicates([1, 2, 2, 3, 3, 4]));


// // Problem 8: Check Prime Number

// function isPrime(num) {
//     if (num <= 1) {
//         return false;
//     }

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }

//     return true;
// }

// console.log("Prime:", isPrime(7));
// console.log("Prime:", isPrime(10));


// // Problem 9: Palindrome

// function isPalindrome(str) {
//     let reversed = str.split("").reverse().join("");

//     return str === reversed;
// }

// console.log("Palindrome:", isPalindrome("madam"));


// // Problem 10: Find Second Largest Number

// function secondLargest(arr) {
//     let unique = [...new Set(arr)];

//     unique.sort((a, b) => b - a);

//     return unique.length >= 2 ? unique[1] : null;
// }

// console.log("Second largest:", secondLargest([10, 50, 20, 80, 30]));


// // ========================================
// // 23. YOUR UNSOLVED PRACTICE QUESTIONS
// // ========================================

// /*
// 1. Find the smallest number in an array.

// 2. Find the second-smallest number in an array.

// 3. Count the vowels in a string.

// 4. Find the sum of digits of a number.

// 5. Print multiplication table of 12.

// 6. Check whether a number is an Armstrong number.

// 7. Find common elements between two arrays.

// 8. Sort an array without using sort().

// 9. Find the frequency of each element in an array.

// 10. Create a counter using closures.

// IMPORTANT:
// Try solving these without looking at previous examples.
// */


// // ========================================
// // END OF WEEK 1
// // ========================================

// // console.log("Congratulations! Week 1 Completed!");
