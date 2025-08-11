// function hello(){
//     console.log("hello");
// }

// setTimeout(hello, 4000);  // timeout

// OR

// setTimeout(() => {
//     console.log("hello");
// }, 4000);  // timeout


//================================================
// callback function
//================================================

// function sum(a, b){
//     console.log(a+b);
// }

// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(1, 2, sum)

//================================================
// nesting
//================================================

// let age = 19;
// if(age >= 18) {
//     if(age >= 60){
//         console.log("senior");
//     } else{
//         console.log("middle");
//     }
// }else {
//     console.log("child");
// }

// function getData(dataId, getNextData){
//     setTimeout(()=> {
//         console.log("data", dataId);
//         if(getNextData){
//             getNextData();
//         }
//     }, 2000);
// }


//================================================
// promise
//================================================

// let promise = new Promise((resolve, reject) =>{
//     console.log("Iam a promise");
//     resolve("success");
//     reject("some error occured");
// });

// function getData(dataId, getNextData){
//     return new Promise((resolve, reject) =>{
//        setTimeout(()=> {
//          console.log("data", dataId);
//          if(getNextData){
//             getNextData();
//         }
//     }, 2000);
//     });
// }


// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("I am a promise");
//         resolve("success");
//         //reject("network error");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// });

// promise.catch((err) => {
//     console.log("rejected", err);
// });

function asyncFunction() {
    return new Promise((resolve, reject) =>  {
        setTimeout(() => {
            console.log("data1");
            resolve("success");
        }, 4000);
    });
}

function asyncFunction() {
    return new Promise((resolve, reject) =>  {
        setTimeout(() => {
            console.log("data2");
            resolve("success");
        }, 4000);
    });
}

// console.log("fetching data1...");
// let p1 = asyncFunction();
// p1.then((res) => {
//     console.log(res);
// });

// console.log("fetching data2...");
// let p2 = asyncFunction();
// p1.then((res) => {
//     console.log(res);
// });

// OR

// console.log("fetching data1...");
// let p1 = asyncFunction();
// p1.then((res) => {
//     console.log("fetching data2...");
//     let p2 = asyncFunction();
//     p2.then((res) => {});
// });

console.log("fetching data1...");
asyncFunction().then((res) => {
    console.log("fetching data2...");
    asyncFunction().then((res) => {});
});