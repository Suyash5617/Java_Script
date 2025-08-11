function CountDigit(no)
{
    let iDigit = 0
    let iSum = 0
    while(no != 0)
    {
        iDigit = no % 10
        no = Math.floor(no / 10)
        iSum = iSum +  iDigit
        
    }
    return iSum
}
let Value = 2833
let ret = 0

ret = CountDigit(Value)
console.log("Summation  of Digit is:",ret)