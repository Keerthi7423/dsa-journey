
/*
==================================================
JAVASCRIPT WEEK 1 - DAY 4
TOPIC: LOOPS IN JAVASCRIPT
==================================================

Topics:
1. for loop
2. while loop
3. do...while loop
4. break statement
5. continue statement
6. nested loops
7. infinite loops
8. pattern programming
9. coding problems
*/


// ==================================================
// 1. FOR LOOP
// ==================================================

console.log("1. FOR LOOP");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}


// ==================================================
// 2. EVEN NUMBERS
// ==================================================

console.log("\n2. EVEN NUMBERS");

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
}


// ==================================================
// 3. ODD NUMBERS
// ==================================================

console.log("\n3. ODD NUMBERS");

for (let i = 1; i <= 10; i += 2) {
    console.log(i);
}


// ==================================================
// 4. WHILE LOOP
// ==================================================

console.log("\n4. WHILE LOOP");

let a = 1;

while (a <= 5) {
    console.log(a);
    a++;
}


// ==================================================
// 5. DO...WHILE LOOP
// ==================================================

console.log("\n5. DO WHILE LOOP");

let b = 1;

do {
    console.log(b);
    b++;
} while (b <= 5);


// ==================================================
// 6. BREAK STATEMENT
// ==================================================

console.log("\n6. BREAK STATEMENT");

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        break;
    }

    console.log(i);
}


// ==================================================
// 7. CONTINUE STATEMENT
// ==================================================

console.log("\n7. CONTINUE STATEMENT");

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}


// ==================================================
// 8. MULTIPLICATION TABLE
// ==================================================

console.log("\n8. MULTIPLICATION TABLE");

let number = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
}


// ==================================================
// 9. SUM OF FIRST 10 NATURAL NUMBERS
// ==================================================

console.log("\n9. SUM OF FIRST 10 NUMBERS");

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Sum:", sum);


// ==================================================
// 10. FACTORIAL OF A NUMBER
// ==================================================

console.log("\n10. FACTORIAL");

let factorialNumber = 5;
let factorial = 1;

for (let i = 1; i <= factorialNumber; i++) {
    factorial *= i;
}

console.log("Factorial:", factorial);


// ==================================================
// 11. REVERSE COUNTING
// ==================================================

console.log("\n11. REVERSE COUNTING");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}


// ==================================================
// 12. NESTED LOOP
// ==================================================

console.log("\n12. NESTED LOOP");

for (let i = 1; i <= 3; i++) {

    for (let j = 1; j <= 2; j++) {

        console.log("i:", i, "j:", j);

    }
}


// ==================================================
// 13. RIGHT TRIANGLE STAR PATTERN
// ==================================================

console.log("\n13. STAR PATTERN");

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}


// ==================================================
// 14. REVERSE STAR PATTERN
// ==================================================

console.log("\n14. REVERSE STAR PATTERN");

for (let i = 5; i >= 1; i--) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "*";
    }

    console.log(pattern);
}


// ==================================================
// 15. NUMBER PATTERN
// ==================================================

console.log("\n15. NUMBER PATTERN");

for (let i = 1; i <= 5; i++) {

    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += j + " ";
    }

    console.log(pattern);
}


// ==================================================
// 16. SUM OF EVEN NUMBERS FROM 1 TO 10
// ==================================================

console.log("\n16. SUM OF EVEN NUMBERS");

let evenSum = 0;

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {
        evenSum += i;
    }

}

console.log("Even Sum:", evenSum);


// ==================================================
// 17. PRACTICE PROBLEMS - SOLVE YOURSELF
// ==================================================

/*
QUESTION 1:
Print numbers from 1 to 100.

QUESTION 2:
Print all even numbers from 1 to 50.

QUESTION 3:
Print all odd numbers from 1 to 50.

QUESTION 4:
Find the sum of numbers from 1 to 100.

QUESTION 5:
Find the factorial of 7.

QUESTION 6:
Print the multiplication table of 12.

QUESTION 7:
Reverse a number using a loop.

QUESTION 8:
Count how many digits are in a number.

QUESTION 9:
Check whether a number is prime.

QUESTION 10:
Print a pyramid star pattern.

Do not look for solutions immediately.
Try solving each problem independently.
*/


// ==================================================
// END OF DAY 4
// NEXT TOPIC: FUNCTIONS IN JAVASCRIPT
// ==================================================
