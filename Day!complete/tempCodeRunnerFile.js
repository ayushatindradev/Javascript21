// redeclare.
// ⭐ Mini Project (5 minutes)

// Make a small script:

// "User Profile using const + let"

// Store your name, age, city

// Increase your age by 1

// Try changing your name (should give error)

// Print final object
const userprofile ={
    name : 'Ayush',
    age : 21,
    city : 'New York'
}
userprofile.age += 1;
userprofile.name = 'John'; // This will give an error if uncommented
console.log(userprofile);