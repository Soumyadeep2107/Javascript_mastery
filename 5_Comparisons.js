console.log("2" >1); // true, because '2' is converted to number 2
console.log("02" ==2); // true, because '02' is converted to number 2
console.log("2" === 2); // false, strict equality checks both value and type
console.log(null == undefined); // true, both represent absence of value
console.log(null === undefined); // false, different types

// Avoid using relational operators with null and undefined.
console.log(null > 0); // false, null is converted to 0
console.log(null >= 0); // true, null is converted to 0
console.log(null==0); // false, null is only equal to undefined