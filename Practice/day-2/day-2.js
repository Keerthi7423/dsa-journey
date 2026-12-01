// ==========================================
// JAVASCRIPT WEEK 1 — DAY 2
// TOPIC: OPERATORS & EXPRESSIONS
// ==========================================

// 1. ARITHMETIC OPERATORS

console.log(10 + 5);  // 15
console.log(10 - 5);  // 5
console.log(10 * 5);  // 50
console.log(10 / 5);  // 2
console.log(17 % 5);  // 2 (remainder)
console.log(2 ** 3);  // 8 (power)

// ==========================================
// 2. STRING CONCATENATION VS ADDITION
// ==========================================

console.log(10 + 5);       // 15
console.log("10" + 5);      // "105"
console.log("Hello " + "World"); // Hello World

// ==========================================
// 3. ASSIGNMENT OPERATORS
// ==========================================

let a = 10;

a += 5; // a = a + 5
console.log(a); // 15

a -= 3; // a = a - 3
console.log(a); // 12

a *= 2; // a = a * 2
console.log(a); // 24

a /= 4; // a = a / 4
console.log(a); // 6

a %= 4; // a = a % 4
console.log(a); // 2

// ==========================================
// 4. COMPARISON OPERATORS
// ==========================================

console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 <= 5);  // false

console.log(5 == "5");  // true
console.log(5 === "5"); // false

console.log(5 != "5");  // false
console.log(5 !== "5"); // true

// Prefer === and !==

// ==========================================
// 5. LOGICAL OPERATORS
// ==========================================

// AND (&&)
console.log(true && true);   // true
console.log(true && false);  // false

// OR (||)
console.log(true || false);  // true
console.log(false || false); // false

// NOT (!)
console.log(!true);  // false
console.log(!false); // true

// ==========================================
// 6. INCREMENT AND DECREMENT
// ==========================================

let count = 5;

count++;
console.log(count); // 6

count--;
console.log(count); // 5

// ==========================================
// 7. POST-INCREMENT (x++)
// ==========================================

let x = 5;

console.log(x++); // 5
console.log(x);   // 6

// x++ returns the current value first
// Then increments the value.

// ==========================================
// 8. PRE-INCREMENT (++x)
// ==========================================

let y = 5;

console.log(++y); // 6
console.log(y);   // 6

// ++x increments first
// Then returns the new value.

// ==========================================
// 9. POST-INCREMENT VS PRE-INCREMENT
// ==========================================

let p = 5;
let q = 5;

console.log(p++); // 5
console.log(++q); // 6

console.log(p); // 6
console.log(q); // 6

// ==========================================
// 10. OPERATOR PRECEDENCE
// ==========================================

console.log(10 + 5 * 2); // 20
console.log((10 + 5) * 2); // 30

console.log(20 - 5 * 2); // 10
console.log(10 / 2 + 3); // 8

// ==========================================
// 11. TYPE COERCION
// ==========================================

console.log("10" + 5); // "105"
console.log("10" - 5); // 5
console.log("10" * 2); // 20
console.log("10" / 2); // 5

// ==========================================
// 12. COMPLEX INCREMENT EXPRESSION
// ==========================================

let number = 10;

console.log(number++ + ++number); // 22

// Step 1: number++ returns 10, number becomes 11
// Step 2: ++number increments 11 to 12
// Step 3: ++number returns 12
// Step 4: 10 + 12 = 22

// ==========================================
// 13. COMMON MISTAKES
// ==========================================

// Mistake 1: String concatenation
console.log("10" + 5); // "105", not 15

// Mistake 2: Post-increment
let m = 5;
console.log(m++); // 5
console.log(m);   // 6

// Mistake 3: Pre-increment
let n = 5;
console.log(++n); // 6

// Mistake 4: Equality
console.log(5 == "5");  // true
console.log(5 === "5"); // false

// Mistake 5: Precedence
console.log(2 + 3 * 4);   // 14
console.log((2 + 3) * 4); // 20

// ==========================================
// 14. PRACTICE QUESTIONS
// TRY TO SOLVE WITHOUT LOOKING AT THE ANSWERS
// ==========================================

// EASY

// Q1. What is the output?
// console.log(20 + 10);

// Q2. What is the output?
// console.log(20 % 6);

// Q3. What is the output?
// let num = 10;
// num += 5;
// console.log(num);

// Q4. What is the output?
// console.log(10 === "10");

// Q5. What is the output?
// let value = 7;
// value++;
// console.log(value);


// MEDIUM

// Q6. What is the output?
// console.log(10 + 2 * 5);

// Q7. What is the output?
// console.log((10 + 2) * 5);

// Q8. What is the output?
// let x = 5;
// console.log(x++);
// console.log(x);

// Q9. What is the output?
// let y = 5;
// console.log(++y);

// Q10. What is the output?
// console.log(true || false && false);


// HARD

// Q11. What is the output?
// let a = 5;
// console.log(a++);
// console.log(a);

// Q12. What is the output?
// let b = 5;
// console.log(++b);
// console.log(b);

// Q13. What is the output?
// console.log(true && true || false);

// Q14. What is the output?
// console.log(10 + "5" - 2);

// Q15. What is the output?
// let x = 10;
// console.log(x++ + ++x);

// ==========================================
// DAY 2 COMPLETED
// ==========================================