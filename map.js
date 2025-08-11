// 1.Map
//let nums = [67, 52, 39];

// nums.map((val) => 
// {
//     console.log(val);
// });

// let newArr = nums.map((val) =>
// {
//     return val * val;
// });

// console.log(newArr);
//------------------------------------------------

// 2. filter

// let arr = [1, 2, 3, 4, 5, 6, 7];

// let evenArr = arr.filter((val) => 
// {
//     return val % 2 !== 0; 
// });

// console.log(evenArr);

// --------------------------------------------------
 
// 3. Reduce

// let arr = [1, 2, 3, 4];

// const output = arr.reduce((res, curr) => 
// {
//    return res + curr;
// });

// console.log(output);

//  find the largest number.

let arr = [5, 6, 2, 1, 3];

const output = arr.reduce((prev, curr) => 
{
   return prev > curr ? prev : curr;
});

console.log(output);


