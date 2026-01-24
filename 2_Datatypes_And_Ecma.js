"use strict"; // Enabling strict mode for better error checking and everything would be according to the latest standards
console.log("Datatypes in JavaScript:");

let Name = "Soumyadeep"; // String datatype
let age = 21; // Number datatype
let isStudent = true; // Boolean datatype
let address; // Undefined datatype --> variable declared but not assigned any value
let phoneNumber = null; // Null datatype

//number => 2 to the power of 53 -1
// bigint
//string => ""
//null => standalone value representing 'no value'
//undefined => variable declared but not assigned any value
//boolean => true/false
//symbol => unique and immutable datatype --> to create unique identifiers for object properties

//objects => collection of key-value pairs

console.log(typeof Name); // string

//-----------some quirky behavior of JS datatypes-----------
console.log(typeof undefined); // undefined
console.log(typeof null); // object (this is a known quirk in JavaScript)
