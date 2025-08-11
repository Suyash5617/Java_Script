// Q1. Creat a function using the "function" keyword that takes a String as an argument &
//   returns the number of vowels in the string.

// Q2. Create an arrow function to perform the same task.


function countVowels(str)
{
    let count = 0;
    for(const char of str)
    {
        if(char === "a" || char === "e" ||char === "i" ||char === "o" ||char === "u")
        {
           count++;
        }
    }
   console.log(count);
}

const countVow = (str) => 
{
    let count = 0;
    for(const char of str)
    {
        if(char === "a" || char === "e" ||char === "i" ||char === "o" ||char === "u")
        {
            count++;
        }
    }
    return count;
}    
