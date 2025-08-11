function Calculator(fun,mun)
{
  console.log(fun(11,12))
  console.log(mun(11,4))
}
function Addtion(no1,no2)
{
    return no1+ no2

}
function Subtraction(no1,no2)
{
    return no1 - no2

}
Calculator(Addtion,Subtraction)
