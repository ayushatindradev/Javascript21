// Q1: Predict output
console.log("5" + 3); // "53" (string concatenation)
console.log("5" - 3); // 2 (string converted to number)
console.log(true + false); // 1 (true=1, false=0)
console.log(null + 1); // 1 (null=0)
console.log(undefined + 1); //NaN


// 2.
console.log(typeof []); // object
console.log(typeof null); // object (JS bug)
console.log(typeof 123n); // bigint
  

// : Write a function isEmpty(value)
// Returns true if value is null, undefined, or ""
function isEmpty(value) {
    return value === null || value === undefined || value === "";
}


console.log(Boolean("0"));  // true
console.log(Boolean([])); // true
console.log(Boolean(""));   // false
