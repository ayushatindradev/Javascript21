// // // let person = {
// // //     name :"Ayush",
// // //     age:21,
// // //     city:"Delhi"
// // // };

// // // for(let key in person){
// // //     console.log(key + ": " + person[key]);
// // // }

// // // console.log(person.name);
// // // console.log(person['age']);

// // // person.country = "India";
// // // console.log(person);

// // // for(let key in person){
// // //     console.log(key, "->", person[key]);
// // // }

// // let users = [
// //     {name:"ayush", age:21},
// //     {name:"atindra", age:22},
// //     {name:"john", age:25},
// //     {name:"doe", age:20},
// // ];
// // for(let user of users){
// //     console.log(user.name + " is " + user.age + " years old.");
// // }


// let car = {
//     brand: "BMW",
//     start(){
//         console.log("Car Started");
//     }
// };
// car.start();

let student ={
    name:"Ayush",
    greet(){
        console.log("Hello "+ this.name);
    }

};

student.greet();