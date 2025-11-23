// // // // // // // Q1:

// // // // // // // Create a string " Hello JS Master Ayush "
// // // // // // // Remove spaces → print clean string
// // // // // // let str = " Hello JS Master Ayush ";
// // // // // // let cleanStr = str.trim();
// // // // // // console.log(cleanStr);

// // // // // Q2:

// // // // // Check if "JavaScript is awesome" contains "awesome"

// // // // let phrase = "JavaScript is awesome";
// // // // console.log(phrase.includes("awesome")); // true

// // // Q3:

// // // Take "AyushAtindra"
// // // Print first 5 characters
// // // Print last 3 characters
// // let name = "AyushAtindra";
// // console.log(name.slice(0, 5)); // Ayush
// // console.log(name.slice(-3));   // dra

// // // Q4:

// // // Input string: "I love JavaScript"
// // // Convert to:
// // // "I LOVE JAVASCRIPT"
// // let inputStr = "I love JavaScript";
// // let upperStr = inputStr.toUpperCase();
// // console.log(upperStr); // "I LOVE JAVASCRIPT"

// String reverse function (without using reverse())
// Use loop.
// Input: "Ayush"
// Output: "hsuyA"

// Solution:
let s = "Ayush";
let reversed = "";
for (let char of s) {
    reversed = char + reversed;
}
console.log(reversed); // hsuya

// Alternative solution using split, join