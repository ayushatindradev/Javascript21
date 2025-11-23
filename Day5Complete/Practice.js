// Q1: Print numbers 1 to 20 using a for loop

for (let i = 1; i <= 20; i++) {
    console.log(i);
}

// Q2: Print only even numbers between 1–30
for (let i = 1; i <= 30; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Q3: Sum of numbers from 1 to 50
let sum = 0;
for (let i = 1; i <= 50; i++) {
    sum += i;
}
console.log("Sum from 1 to 50 is:", sum);


// Q4: Loop through this array:
// ["Ayush", "Atindra", "Coder", "JS Master"]

let names = ["Ayush", "Atindra", "Coder", "JS Master"];
for (let name of names) {
    console.log(name);
}
// Q5: Loop through this object:
// {
//   brand: "Apple",
//   price: 120000,
//   model: "iPhone 15"
// }

let product = {
    brand: "Apple",
    price: 120000,
    model: "iPhone 15"
};

for (let key in product) {
    console.log(key + ": " + product[key]);
}