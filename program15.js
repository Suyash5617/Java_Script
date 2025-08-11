function CountDigit(no)
{
    let iCnt = 0
    while(no != 0)
    {
        no = Math.floor(no / 10)
        console.log(no)
        iCnt++
    }
    return iCnt
}
let Value = 2833
let ret = 0

ret = CountDigit(Value)
console.log("Counting of Digit is:",ret)