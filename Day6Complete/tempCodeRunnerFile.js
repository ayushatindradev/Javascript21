// // // // Create an array of 5 cities.

// // // // Print 1st, 3rd, last
// // // let cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"];
// // // console.log(cities[0]);
// // // console.log(cities[2]);
// // // console.log(cities[cities.length - 1]);


// // // // Q2: Add “Jodhpur” to the start

// // // // Add “Pune” to the end
// // // // Remove last item

// // // cities.unshift("Jodhpur");
// // // cities.push("Pune");
// // // cities.pop();

// // // console.log(cities);

// // // // Given
// // // let nums = [2, 5, 8, 11, 14];
// // // // Print only even numbers
// // // for (let num of nums) {
// // //     if (num % 2 === 0) {
// // //         console.log(num);
// // //     }
// // // }
// // // // Create new array of squares (map)
// // // let squares = nums.map(n => n * n);
// // // console.log(squares);

// // let prices = [200, 500, 700, 1200];
// // // Use reduce() to calculate total price.
// // let totalPrice = prices.reduce((acc, price) => acc + price, 0);
// // console.log("Total Price:", totalPrice); // Total Price: 2600

// // Q5: Create an object-array:
// [
//  {name: "Ayush", age: 21},
//  {name: "Rohit", age: 19},
//  {name: "Meena", age: 23}
// ]
// Print names of all people > 20 (using filter)

let people = [
    { name: "Ayush", age: 21 },
    { name: "Rohit", age: 19 },
    { name: "Meena", age: 23 }
];

let above20 = people.filter(person => person.age > 20);
for (let person of above20) {
    console.log(person.name);
}

// Output:
// Ayush
// Meena