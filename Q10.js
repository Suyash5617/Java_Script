// Q. We are giving array of marks of students. Filter out of the marks of student that scored 90.

// Q. Take a number n as input from user. Create an array of numbers from 1 to n.
// Q. Use the reduce method to calculate sum of all numbers in the array.
// Q. Use the reduce method to calculate productof all number int the array.

// let marks = [97, 64, 32, 49, 99, 96, 86];

// let toppers = marks.filter((val) => 
// {
//    return val > 90;
// });

// console.log(toppers);

let n = prompt("Enter a number : ");

let arr = [];

for (let i=1; i<=n; i++)
{
    arr[i- 1] = i; 
}

console.log(arr);


let sum = arr.reduce((res, curr) => 
{
    return res + curr;
})

console.log( "sum = ", sum);

let factorial = arr.reduce((res, curr) => 
    {
        return res * curr;
    })
    
    console.log( " factorial = ",  factorial);