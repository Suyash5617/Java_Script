
function Addtion(no1,no2)
{
    return no1+ no2

}
function Demo()
{
    return Addtion
}
let iRet  = 0
let Ans = 0
iRet = Demo()
Ans = iRet(10,11)
console.log("Addtion is:",Ans)
