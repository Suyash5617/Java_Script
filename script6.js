// inheritance

// class Parent{
//     hello() {
//         console.log("hello");
//     }
// }

// class Child extends Parent{}

// let obj = new Child();

// class Person{
//     eat(){
//         console.log("eat");
//     }

//     sleep(){
//         console.log("sleep");
//     }
// }

// class Engineer extends Person {
//     work(){
//         console.log("solve problem , build something");
//     }
// }

// let sakshiObj = new Engineer();


//===================================================================
// SuperKeyword
//===================================================================

// class Person{
//     constructor(name)
//     {
//         this.species = "homo sapiens";
//         this.name = name;
//     }
//     eat(){
//         console.log("eat");
//     }

// }

// class Engineer extends Person {
//     constructor(name){
//         super(name); // to invoke parent class constructor
        
//     }
//     work(){
//         console.log("solve problem , build something");
//     }
// }


// let engObj = new Engineer("Rushi");

// =======================================================
//  Error Handling
//======================================================

let a = 5;
let b = 10;
console.log("a = ", a);
console.log("b = ", b);
console.log("a+b = ", a + b);

try{
    console.log("a+b =", a + c); // error
}catch(err){
    console.log(err);
}

console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
console.log("a+b = ", a + b);
