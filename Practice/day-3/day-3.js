
// ======================================================
// JAVASCRIPT WEEK 1 — DAY 3
// TOPIC: CONDITIONAL STATEMENTS & DECISION MAKING
// ======================================================

// DAY 3 TOPICS
// 1. if statement
// 2. if...else statement
// 3. else if statement
// 4. Nested if
// 5. switch statement
// 6. Ternary operator
// 7. Logical operators
// 8. Truthy and Falsy values
// 9. Common mistakes
// 10. Interview practice questions


// ======================================================
// 1. IF STATEMENT
// ======================================================

// An if statement executes code when a condition is true.

let age = 20;

if (age >= 18) {
    console.log("Adult");
}

// Output: Adult

// Explanation:
// age = 20
// age >= 18
// 20 >= 18 is true
// Therefore, the if block executes.


// Another example

let temperature = 35;

if (temperature > 30) {
    console.log("It is hot");
}

// Output: It is hot


// Example when condition is false

let weather = 20;

if (weather > 30) {
    console.log("It is hot");
}

// Output: No output


// ======================================================
// 2. IF...ELSE STATEMENT
// ======================================================

// if...else executes one block when true
// and another block when false.

let marks = 30;

if (marks >= 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Output: Fail


// Example: Voting eligibility

let votingAge = 17;

if (votingAge >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}

// Output: Not eligible to vote


// ======================================================
// 3. ELSE IF STATEMENT
// ======================================================

// Used when we have multiple conditions.

let studentMarks = 85;

if (studentMarks >= 90) {
    console.log("Grade A");
} else if (studentMarks >= 75) {
    console.log("Grade B");
} else if (studentMarks >= 50) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// Output: Grade B

// Important:
// JavaScript checks conditions from top to bottom.
// The first true condition executes.
// Remaining conditions are skipped.


// Example: Positive, Negative or Zero

let number = 0;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// Output: Zero


// ======================================================
// 4. NESTED IF STATEMENT
// ======================================================

// An if statement inside another if statement.

let applicantAge = 25;
let income = 30000;

if (applicantAge >= 21) {

    if (income >= 25000) {
        console.log("Loan eligible");
    } else {
        console.log("Insufficient income");
    }

} else {
    console.log("Age requirement not met");
}

// Output: Loan eligible

// Explanation:
// Step 1: Check applicantAge >= 21.
// Step 2: If true, check income >= 25000.
// Step 3: Both conditions are true.
// Step 4: Print Loan eligible.


// ======================================================
// 5. SWITCH STATEMENT
// ======================================================

// switch is useful when comparing one value
// against multiple specific cases.

let day = 3;

switch (day) {

    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    case 3:
        console.log("Wednesday");
        break;

    case 4:
        console.log("Thursday");
        break;

    case 5:
        console.log("Friday");
        break;

    default:
        console.log("Invalid day");
}

// Output: Wednesday

// break:
// Stops execution from continuing into the next case.

// default:
// Executes when no case matches.

// Important:
// switch case matching uses strict equality (===).


// ======================================================
// 6. TERNARY OPERATOR
// ======================================================

// Short form of if...else.

// Syntax:
// condition ? valueIfTrue : valueIfFalse;

let userAge = 20;

let result = userAge >= 18
    ? "Eligible"
    : "Not eligible";

console.log(result);

// Output: Eligible


// Equivalent if...else

let checkAge = 20;
let eligibility;

if (checkAge >= 18) {
    eligibility = "Eligible";
} else {
    eligibility = "Not eligible";
}

console.log(eligibility);


// ======================================================
// 7. LOGICAL OPERATORS
// ======================================================

// AND (&&)
// Both conditions must be true.

console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && true);  // false

let driverAge = 22;
let hasLicense = true;

if (driverAge >= 18 && hasLicense) {
    console.log("Can drive");
} else {
    console.log("Cannot drive");
}

// Output: Can drive


// OR (||)
// At least one condition must be true.

console.log(true || false);   // true
console.log(false || true);   // true
console.log(false || false);  // false

let score = 75;
let attendance = 80;

if (score >= 70 || attendance >= 90) {
    console.log("Qualified");
} else {
    console.log("Not qualified");
}

// Output: Qualified

// Explanation:
// score >= 70 is true.
// attendance >= 90 is false.
// true || false = true.


// NOT (!)
// Reverses a Boolean value.

console.log(!true);   // false
console.log(!false);  // true

let isLoggedIn = false;

if (!isLoggedIn) {
    console.log("Please login");
}

// Output: Please login


// ======================================================
// 8. TRUTHY AND FALSY VALUES
// ======================================================

// JavaScript converts values to Boolean
// when evaluating them in conditions.

// FALSY VALUES:
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

// TRUTHY VALUES:
// "Hello"
// "0"
// "false"
// 1
// -1
// []
// {}

// Example: Truthy

if ("JavaScript") {
    console.log("String is truthy");
}

// Output: String is truthy


// Example: Falsy

if (0) {
    console.log("Runs");
} else {
    console.log("Zero is falsy");
}

// Output: Zero is falsy


// Empty string

if ("") {
    console.log("Runs");
} else {
    console.log("Empty string is falsy");
}

// Output: Empty string is falsy


// Empty array is truthy

if ([]) {
    console.log("Array is truthy");
}

// Output: Array is truthy


// Empty object is truthy

if ({}) {
    console.log("Object is truthy");
}

// Output: Object is truthy


// ======================================================
// 9. COMMON MISTAKES
// ======================================================

// Mistake 1: Using = instead of comparison operators.

let userNumber = 20;

// = assigns a value.
// === compares values and types.

// Correct comparison:
if (userNumber === 20) {
    console.log("Number is 20");
}


// Mistake 2: Incorrect condition order.

let grade = 95;

// Incorrect approach:
// if (grade >= 50) {
//     console.log("Grade C");
// } else if (grade >= 90) {
//     console.log("Grade A");
// }

// Correct approach:

if (grade >= 90) {
    console.log("Grade A");
} else if (grade >= 50) {
    console.log("Grade C");
}


// Mistake 3: Forgetting break.

let selectedDay = 1;

switch (selectedDay) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;

    default:
        console.log("Invalid");
}


// Mistake 4: Confusing && and ||.

// && means BOTH conditions must be true.
// || means AT LEAST ONE condition must be true.


// ======================================================
// 10. REAL-WORLD CODING EXAMPLES
// ======================================================

// Example 1: Check even or odd

let evenNumber = 8;

if (evenNumber % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}


// Example 2: Find the largest of two numbers

let firstNumber = 50;
let secondNumber = 30;

if (firstNumber > secondNumber) {
    console.log("First number is largest");
} else if (secondNumber > firstNumber) {
    console.log("Second number is largest");
} else {
    console.log("Both numbers are equal");
}


// Example 3: Find the largest of three numbers

let a = 10;
let b = 20;
let c = 15;

if (a > b && a > c) {
    console.log("A is largest");
} else if (b > a && b > c) {
    console.log("B is largest");
} else if (c > a && c > b) {
    console.log("C is largest");
} else {
    console.log("Some numbers are equal");
}


// Example 4: Login validation

let username = "admin";
let password = "admin123";

if (username === "admin" && password === "admin123") {
    console.log("Login successful");
} else {
    console.log("Invalid credentials");
}


// Example 5: Discount calculation

let purchaseAmount = 6000;

if (purchaseAmount >= 5000) {
    console.log("20% discount");
} else if (purchaseAmount >= 2000) {
    console.log("10% discount");
} else {
    console.log("No discount");
}


// ======================================================
// 11. DAY 3 INTERVIEW PRACTICE QUESTIONS
// ======================================================

// EASY
// Choose A, B, C or D.

// Q1. What is the output?
//
// let age = 20;
// if (age >= 18) {
//     console.log("Adult");
// }
//
// A. Adult
// B. 20
// C. true
// D. No output


// Q2. What is the output?
//
// let number = 7;
// if (number % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }
//
// A. Even
// B. Odd
// C. 7
// D. Error


// Q3. What is the output?
//
// let marks = 30;
// if (marks >= 35) {
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }
//
// A. Pass
// B. 30
// C. Fail
// D. Error


// Q4. What is the output?
//
// let temperature = 25;
// if (temperature > 30) {
//     console.log("Hot");
// } else {
//     console.log("Normal");
// }
//
// A. Hot
// B. Normal
// C. 25
// D. No output


// Q5. What is the output?
//
// let isLoggedIn = true;
// if (isLoggedIn) {
//     console.log("Welcome");
// } else {
//     console.log("Please login");
// }
//
// A. Please login
// B. true
// C. Welcome
// D. Error


// MEDIUM

// Q6. What is the output?
//
// let marks = 85;
// if (marks >= 90) {
//     console.log("Grade A");
// } else if (marks >= 75) {
//     console.log("Grade B");
// } else if (marks >= 50) {
//     console.log("Grade C");
// } else {
//     console.log("Fail");
// }
//
// A. Grade A
// B. Grade B
// C. Grade C
// D. Fail


// Q7. What is the output?
//
// let age = 22;
// let hasLicense = false;
// if (age >= 18 && hasLicense) {
//     console.log("Can drive");
// } else {
//     console.log("Cannot drive");
// }
//
// A. Can drive
// B. Cannot drive
// C. true
// D. Error


// Q8. What is the output?
//
// let number = 0;
// if (number > 0) {
//     console.log("Positive");
// } else if (number < 0) {
//     console.log("Negative");
// } else {
//     console.log("Zero");
// }
//
// A. Positive
// B. Negative
// C. Zero
// D. No output


// Q9. What is the output?
//
// let day = 3;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     default:
//         console.log("Invalid day");
// }
//
// A. Monday
// B. Tuesday
// C. Wednesday
// D. Invalid day


// Q10. What is the output?
//
// let age = 20;
// let result = age >= 18 ? "Eligible" : "Not eligible";
// console.log(result);
//
// A. Eligible
// B. Not eligible
// C. true
// D. 20


// HARD

// Q11. What is the output?
//
// let a = 10;
// let b = 20;
// let c = 15;
//
// if (a > b && a > c) {
//     console.log("A is largest");
// } else if (b > a && b > c) {
//     console.log("B is largest");
// } else {
//     console.log("C is largest");
// }
//
// A. A is largest
// B. B is largest
// C. C is largest
// D. Error


// Q12. What is the output?
//
// let age = 25;
// let income = 30000;
//
// if (age >= 21) {
//     if (income >= 25000) {
//         console.log("Loan eligible");
//     } else {
//         console.log("Insufficient income");
//     }
// } else {
//     console.log("Age requirement not met");
// }
//
// A. Age requirement not met
// B. Insufficient income
// C. Loan eligible
// D. Error


// Q13. What is the output?
//
// let username = "";
// let password = "admin123";
//
// if (username && password) {
//     console.log("Login successful");
// } else {
//     console.log("Enter credentials");
// }
//
// A. Login successful
// B. Enter credentials
// C. admin123
// D. Error


// Q14. What is the output?
//
// let score = 75;
// let attendance = 80;
//
// if (score >= 70 || attendance >= 90) {
//     console.log("Qualified");
// } else {
//     console.log("Not qualified");
// }
//
// A. Qualified
// B. Not qualified
// C. 75
// D. Error


// Q15. What is the output?
//
// let x = 10;
//
// if (x > 5) {
//     if (x < 15) {
//         console.log("A");
//     } else {
//         console.log("B");
//     }
// } else {
//     console.log("C");
// }
//
// A. A
// B. B
// C. C
// D. No output


// ======================================================
// 12. YOUR DAY 3 TEST RESULT
// ======================================================

// Easy:   5/5
// Medium: 5/5
// Hard:   3/5
//
// TOTAL: 13/15
// PERCENTAGE: 86.67%
//
// Revision areas:
// 1. Logical OR (||)
// 2. Combining multiple conditions
// 3. Truthy and falsy values


// ======================================================
// 13. DAY 3 REVISION CHECKLIST
// ======================================================

// [ ] I understand if statements.
// [ ] I understand if...else.
// [ ] I understand else if.
// [ ] I understand nested if.
// [ ] I understand switch and break.
// [ ] I understand ternary operator.
// [ ] I understand &&, || and !.
// [ ] I understand truthy and falsy values.
// [ ] I can trace conditions step by step.
// [ ] I completed all 15 interview questions.
// [ ] I can write examples without copying.


// ======================================================
// DAY 3 COMPLETED
// NEXT: DAY 4 — LOOPS
// ======================================================
