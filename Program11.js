function Summetion(Brr)
{
    let sum = 0
    for(let i = 0;i< Brr.length;i++)
    {
        sum += Brr[i];
    }
    return sum
}
Arr = [10,11,12,13,14,15]

ret = Summetion(Arr)
console.log("Addition is:",ret)