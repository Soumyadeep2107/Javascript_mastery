// let score = 33;// number
let score = "33";// string --> the type of score is now String

let score1 = "33abc"; // string containing non-numeric characters. When converted to a number, it will result in NaN (Not a Number).

// let convertNum = Number(score); // Converting string to the number data type. Number is a built-in function in JavaScript to convert data types

let convertNum = Number(score1); 
console.log(typeof convertNum); // to check the data type after conversion  
console.log(convertNum);
console.log(typeof score1);

// so NaN is of type number but it represents an invalid number

// let value = null; // when we try to convert null to number, it results in 0
let value = undefined; // when we try to convert undefined to number, it results in NaN
// Conversion game:
//"33"->33
//"33abc"->NaN
//null->0
//undefined->NaN
// true->1; false->0
// ""->0; " "->0; " 33 "->33

let isLoggedIn = 1;
let BooleanValue = Boolean(isLoggedIn); // Converting number to boolean
console.log(BooleanValue);
console.log(typeof BooleanValue);

let convertType = Number(value);
console.log(convertType);
console.log(typeof convertType);