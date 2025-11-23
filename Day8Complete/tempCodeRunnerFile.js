// // // Create an object:
// // let laptop = {
// //   brand: "Apple",
// //   model: "M2 Air",
// //   price: 120000
// // };

// // // Print brand & price.
// // console.log("Brand:", laptop.brand);
// // console.log("Price:", laptop.price);



// // Q2

// // Add new keys:
// // color: "silver"
// // year: 2023
// // Then print updated object.
// let laptop = {
//   brand: "Apple",
//   model: "M2 Air",
//   price: 120000
// };

// laptop.color = "silver";
// laptop.year = 2023;

// console.log(laptop);

// Create
let student = {
  name: "Ayush",
  age: 21,
  city: "Jodhpur",
  greet() {
     return "Hello " + this.name;
  }
};
// Call student.greet().
console.log(student.greet());