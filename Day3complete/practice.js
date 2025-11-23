console.log("10" + 1); //101
console.log("10" - 1); //9
console.log(true + false); //1
console.log(!!"Ayush"); // true

let str = "42";
let num = +str;
console.log(num); // 42

// Use ternary
// age ≥ 18 → “Adult”, else “Minor”
let age = 20;
let category = age >= 18 ? "Adult" : "Minor";
console.log(category); // Adult

// Q4: Build a simple calculator (using switch)

// Input: a, b, operator (+ - * /)
let a = 10;
let b = 5;
let operator = "+";

switch (operator) {
    case "+":
        console.log(a + b);
        break;
    case "-":
        console.log(a - b);
        break;
    case "*":
        console.log(a * b);
        break;
    case "/":
        console.log(a / b);
        break;
    default:
        console.log("Invalid operator");
}
