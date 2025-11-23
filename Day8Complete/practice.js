// // // // // // Create an object:
// // // // // let laptop = {
// // // // //   brand: "Apple",
// // // // //   model: "M2 Air",
// // // // //   price: 120000
// // // // // };

// // // // // // Print brand & price.
// // // // // console.log("Brand:", laptop.brand);
// // // // // console.log("Price:", laptop.price);



// // // // // Q2

// // // // // Add new keys:
// // // // // color: "silver"
// // // // // year: 2023
// // // // // Then print updated object.
// // // // let laptop = {
// // // //   brand: "Apple",
// // // //   model: "M2 Air",
// // // //   price: 120000
// // // // };

// // // // laptop.color = "silver";
// // // // laptop.year = 2023;

// // // // console.log(laptop);

// // // // Create
// // // let student = {
// // //   name: "Ayush",
// // //   age: 21,
// // //   city: "Jodhpur",
// // //   greet() {
// // //      return "Hello " + this.name;
// // //   }
// // // };
// // // // Call student.greet().
// // // console.log(student.greet());

// // // 4. Make an array of 3 objects:
// // [
// //  { title: "Book1", price: 500 },
// //  { title: "Book2", price: 300 },
// //  { title: "Book3", price: 700 }
// // ]

// // Print the titles of books costing more than ₹400.

// let books = [
//   { title: "Book1", price: 500 },
//   { title: "Book2", price: 300 },
//   { title: "Book3", price: 700 }
// ];

// for (let book of books) {
//   if (book.price > 400) {
//     console.log(book.title);
//   }
// }


let user = {
   name: "Ayush",
   address: {
        city: "Jodhpur",
        pincode: 342001
   },
   skills: ["JS", "React", "C++"]
};

// Print:

// city

// pincode

// 2nd skill

console.log("City:", user.address.city);
console.log("Pincode:", user.address.pincode);
console.log("2nd Skill:", user.skills[1]);