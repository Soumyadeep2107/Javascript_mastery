let value=3;
let negValue = -value;
console.log(negValuevalue);

// console.log(value);
// console.log(2 + 3); // Addition
// console.log(2 - 3); // Subtraction
// console.log(2 * 3); // Multiplication
// console.log(2 / 3); // Division
// console.log(2 % 3); // Modulus
// console.log(2 ** 3); // Exponentiation

let str1 = "Hello ";;
let str2 = "World!";
console.log(str1 + str2); // String concatenation

console.log(str1 + value); // String concatenation with number
console.log("2" + 3); // String concatenation due to string operand --> "23"
console.log("2"+2+3); // "223" --> left to right evaluation
console.log(2+3+"2"); // "52" --> left to right evaluation

// We can avoid all these type of using the paranthesis
console.log("2"+(2+3)); // "25" --> paranthesis has higher precedence so evaluated first
let num1, num2, num3;
num1 = num2 = num3 = 5; // right to left evaluation // not suggested to do like this.
console.log(num1, num2, num3);

// Increment and Decrement operators( Prefix and Postfix ).
// let a= 3;
// let b=2;
// let res= a++ + b;
// console.log(res); // prints 5 as a++ returns the value of a first and then increments it;
// console.log(a); // prints 4 as a is incremented after the previous operation


let a = 3;
let b =2
let res = ++a + b;
console.log(res); // prints 6 as ++a increments the value of a first and then returns it
console.log(a); // prints 4 as a is already incremented in the previous operation