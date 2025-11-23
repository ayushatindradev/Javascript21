// // // // Write code:

// // // // If temp > 40 → “Bahar mat nikalna, mirchi ho jaoge 🌶️🥵”
// // // // Else → “Theek hai ghoom lo 😎”

// // // let temp = 45;

// // // if(temp > 40){
// // //     console.log("Bahar mat nikalna, mirchi ho jaoge 🌶️🥵");
// // // } else {
// // //     console.log("Theek hai ghoom lo 😎");
// // // }


// // // let a = 10;

// // // if(a) {
// // //   console.log("Truthy bhai 😎");
// // // } else {
// // //   console.log("Falsy bhai 😭");
// // // }
// // // Truthy bhai 😎

// // // Q3: Make a program:

// // // If userLoggedIn && isAdmin → “Welcome boss 👑”
// // // Else if userLoggedIn → “Welcome bhai 😎”
// // // Else → “Login kar na bhai 😤”

// // let userLoggedIn = true;
// // let isAdmin = false;

// // if(userLoggedIn && isAdmin) {
// //     console.log("Welcome boss 👑");
// // } else if(userLoggedIn) {
// //     console.log("Welcome bhai 😎");
// // } else {
// //     console.log("Login kar na bhai 😤");
// // }
// // // Welcome bhai 😎


// // switch-case

// // Input: day
// // Output:

// // Monday → "Kaam shuru 😭"

// // Friday → "Mood ON 😎"

// // Sunday → "Mummy ka kaam 🧹"

// let day = "Friday";

// switch(day) {
//     case "Monday":
//         console.log("Kaam shuru 😭");
//         break;
//     case "Friday":
//         console.log("Mood ON 😎");
//         break;
//     case "Sunday":
//         console.log("Mummy ka kaam 🧹");
//         break;
//     default:
//         console.log("Just another day 😐")  ;
// }       
// // Mood ON 😎

// Q5: Early return

// Function checkNumber(n):

// n < 0 → “Negative hai bhai 😒”

// else → “Positive ya Zero 👍”

function checkNumber(n) {
    if (n < 0) {
        return "Negative hai bhai 😒";
    }
    return "Positive ya Zero 👍";
}

console.log(checkNumber(-5)); // Negative hai bhai 😒
console.log(checkNumber(0));  // Positive ya Zero 👍
console.log(checkNumber(10)); // Positive ya Zero 👍