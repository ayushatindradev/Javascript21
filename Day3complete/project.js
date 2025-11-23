// Mini Project (Operators Mastery)

// Make a function:

// calculate(a, b, operator)

// Supports:

// / % **
// Should return the answer.

// Example calls:

// console
function calculate(a, b, operator) {
    switch (operator) {
        case "/":
            return a / b;
        case "%":
            return a % b;
        case "**":
            return a ** b;
        default:
            return "Invalid operator";
    }
}

console.log(calculate(10, 2, "/"));  // 5
console.log(calculate(10, 3, "%"));  // 1
console.log(calculate(2, 3, "**"));   // 8