// Write a code which can give grades to student according to thir score.
//   1. 90-100 - A
//   2. 70-89 - B
//   3. 60-69 - C
//   4. 50-59 - D
//   5. 0-49 - E


// let score = 75;
let score = prompt("Enter your score (0-100) : ")
let grade;

if(score >= 90 && score <= 100)
{
    grade = "A";
}    
else if(score >= 70 && score <= 89)
{
    grade = "B";
} 
else if(score >= 60 && score <= 79)
{
    grade = "c";
}
else if(score >= 50 && score <= 59)
{
    grade = "D";
}
else if(score >= 0 && score <= 49)
{
    grade = "F";
}

console.log("According to your score, your grade was : ", grade)