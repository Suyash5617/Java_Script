// Array Method
// 1. push method 

// let foodItems  = ["potate", "apple", "litchi", "tomato"];

// foodItems.push("chips", "burger", "paneer");

// console.log(foodItems);

// // 2. pop method 

// let foodItems  = ["potate", "apple", "litchi", "tomato"];
// let deletedItems = foodItems.pop();
// console.log(foodItems);
// console.log("deleted", deletedItems )

// // 3. concat method

// let marvel_Heroes = ["thor", "spiderman", "ironman"];
// let dc_Heroes = ["superman", "batman"];
// let indianHeroes = ["shaktiman", "khrish"]

// let heroes = marvel_Heroes.concat(dc_Heroes, indianHeroes);

// console.log(heroes);

// 4. slice method

let arr = [1, 2, 3, 4, 5, 6, 7];

// arr.splice(2, 2, 101, 102);

// Add Element
arr.splice(2, 0, 101);

// Delete Element
arr.splice(3, 1); 

// Replace Element
arr.splace(3, 1, 101);