
/*
========================================
JAVASCRIPT WEEK 1 - DAY 6
TOPIC: ARRAYS
========================================
*/

// 1. Creating an Array

let fruits = ["Apple", "Banana", "Mango"];

console.log("Fruits:", fruits);


// 2. Accessing Array Elements

console.log("First fruit:", fruits[0]);
console.log("Second fruit:", fruits[1]);
console.log("Third fruit:", fruits[2]);


// 3. Array Length

console.log("Array length:", fruits.length);


// 4. Modifying Array Elements

fruits[1] = "Orange";

console.log("Modified fruits:", fruits);


// 5. push() - Add at the End

let numbers = [10, 20, 30];

numbers.push(40);

console.log("After push:", numbers);


// 6. pop() - Remove from the End

numbers.pop();

console.log("After pop:", numbers);


// 7. unshift() - Add at the Beginning

numbers.unshift(5);

console.log("After unshift:", numbers);


// 8. shift() - Remove from the Beginning

numbers.shift();

console.log("After shift:", numbers);


// 9. slice() - Extract Elements

let values = [10, 20, 30, 40, 50];

let slicedValues = values.slice(1, 4);

console.log("Slice result:", slicedValues);
console.log("Original after slice:", values);


// 10. splice() - Remove Elements

let colors = ["Red", "Blue", "Green", "Yellow"];

colors.splice(1, 2);

console.log("After splice:", colors);


// 11. splice() - Add Elements

let names = ["John", "David", "Peter"];

names.splice(1, 0, "Alex");

console.log("After adding:", names);


// 12. indexOf()

let animals = ["Dog", "Cat", "Lion"];

console.log("Index of Cat:", animals.indexOf("Cat"));
console.log("Index of Tiger:", animals.indexOf("Tiger"));


// 13. includes()

console.log("Has Dog:", animals.includes("Dog"));
console.log("Has Tiger:", animals.includes("Tiger"));


// 14. map() - Transform Elements

let originalNumbers = [1, 2, 3, 4, 5];

let doubled = originalNumbers.map(num => num * 2);

console.log("Doubled:", doubled);


// 15. filter() - Filter Elements

let ages = [12, 18, 21, 15, 25];

let adults = ages.filter(age => age >= 18);

console.log("Adults:", adults);


// 16. reduce() - Calculate Total

let prices = [100, 200, 300, 400];

let total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log("Total:", total);


// 17. forEach() - Loop Through Array

let subjects = ["JavaScript", "React", "Node.js"];

subjects.forEach(subject => {
    console.log("Subject:", subject);
});


// 18. find() - First Matching Element

let scores = [10, 25, 35, 45, 55];

let firstScore = scores.find(score => score > 30);

console.log("First score above 30:", firstScore);


// 19. findIndex() - First Matching Index

let index = scores.findIndex(score => score > 30);

console.log("First score index above 30:", index);


// 20. find() vs filter()

let testNumbers = [1, 2, 3, 4, 5];

let firstMatch = testNumbers.find(num => num > 3);
let allMatches = testNumbers.filter(num => num > 3);

console.log("find:", firstMatch);
console.log("filter:", allMatches);


// 21. Array Destructuring

let student = ["Keerthi", 24, "Frontend Developer"];

let [studentName, age, role] = student;

console.log(studentName);
console.log(age);
console.log(role);


// 22. Spread Operator

let firstArray = [1, 2, 3];
let secondArray = [4, 5, 6];

let combinedArray = [...firstArray, ...secondArray];

console.log("Combined:", combinedArray);


// 23. Copying an Array

let originalArray = [10, 20, 30];

let copiedArray = [...originalArray];

console.log("Original:", originalArray);
console.log("Copy:", copiedArray);


// 24. Nested Arrays

let matrix = [
    [1, 2],
    [3, 4],
    [5, 6]
];

console.log("Nested element:", matrix[1][0]);


// 25. Find Even Numbers

let allNumbers = [1, 2, 3, 4, 5, 6, 7, 8];

let evenNumbers = allNumbers.filter(num => num % 2 === 0);

console.log("Even numbers:", evenNumbers);


// 26. Square Every Number

let squareNumbers = [1, 2, 3, 4, 5];

let squares = squareNumbers.map(num => num * num);

console.log("Squares:", squares);


// 27. Calculate Product of All Numbers

let productNumbers = [2, 3, 4];

let product = productNumbers.reduce((result, num) => {
    return result * num;
}, 1);

console.log("Product:", product);


// 28. Sort Numbers in Ascending Order

let unsortedNumbers = [50, 10, 40, 20, 30];

let sortedNumbers = [...unsortedNumbers].sort((a, b) => a - b);

console.log("Sorted:", sortedNumbers);


// 29. Reverse an Array

let reverseNumbers = [1, 2, 3, 4, 5];

let reversed = [...reverseNumbers].reverse();

console.log("Reversed:", reversed);


// 30. Remove Duplicates

let duplicateNumbers = [1, 2, 2, 3, 3, 4, 5, 5];

let uniqueNumbers = [...new Set(duplicateNumbers)];

console.log("Unique numbers:", uniqueNumbers);


// ========================================
// PRACTICE QUESTIONS - SOLVE YOURSELF
// ========================================

/*
Q1. Create an array of 10 numbers and print all elements.

Q2. Find the sum of all elements in an array.

Q3. Find the largest number in an array.

Q4. Find the smallest number in an array.

Q5. Count how many even numbers are present.

Q6. Create a new array containing the squares
    of all numbers using map().

Q7. Filter numbers greater than 50.

Q8. Remove duplicate elements from an array.

Q9. Reverse an array without using reverse().

Q10. Find the second-largest number in an array.

Q11. Find the first number divisible by 5 using find().

Q12. Calculate the total price of products using reduce().

Q13. Find the index of a given element.

Q14. Merge two arrays using the spread operator.

Q15. Convert all names in an array to uppercase using map().
*/


// ========================================
// END OF DAY 6
// ========================================
