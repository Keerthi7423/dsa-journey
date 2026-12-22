// Part A – Using a temporary variable
// let a = 10;
// let b = 20;

// let temp = a;
// a = b;
// b = temp;

// console.log(a);
// console.log(b);


// Part B – Without a temporary variable

let a1 = 10;
let b1 = 20;

a1=a1 + b1;
b1=a1 - b1;
a1=a1 - b1;

console.log(a1);
console.log(b1);