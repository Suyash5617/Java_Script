function CheckPerfect(Brr)
{
    let Max = Brr[0]
    for(let i = 0;i< Brr.length;i++)
    {
        if(Brr[i] > Max)
        {
            Max = Brr[i]
        }
    }
    return Max
}
Arr = [10,11,12,13,14,15]

ret = Maximum(Arr)
console.log("Maximum number is:",ret)