// Two types of datatypes in JavaScript:
// 1. Primitive datatypes
// 7 types of primitive datatypes in JavaScript:
// a. Number
// b. String
// c. Boolean
// d. Null
// e. Undefined
// f. Symbol
// g. BigInt
const num = 42; // Number
const str = "Hello, World!"; // String
const bool = true; // Boolean
const n = null; // Null
let undef; // Undefined;
let Undefined; // Undefined
let bignumber= 9007199254741991n; // BigInt

const sym1= Symbol("123"); // Symbol
const sym2= Symbol("123");
console.log(sym1===sym2); // false, as each symbol is unique
console.table([sym1, sym2]);

// 2. Non-primitive or reference datatypes (Objects)
// a. Object(Key - Value pairs)
const obj = {
    name: "Soumyadeep",
    age: 24,
    city: "Kolkata"
};

console.log(typeof obj); // object
// b. Array
const arr = [1, 2, 3, 4, 5];
// c. Function
//we can store the function in a variable
console.log(typeof arr); // object

const func = function() {
    return "Hello from function";
};
console.log(typeof func); // function