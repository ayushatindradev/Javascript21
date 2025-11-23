// Given full name string:
// let fullName = "Ayush Atindra";
// Output:

// username → lowercase + no spaces

// first 3 letters of first name + last 3 letters of last name

// example → "ayu" + "dra" = "ayudra"

let fullName = "Ayush Atindra";
let lowerNoSpace = fullName.toLowerCase().replace(" ", "");
console.log("Username:", lowerNoSpace);