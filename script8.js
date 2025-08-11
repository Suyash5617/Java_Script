// async function hello() {
//     console.log("hello");
// }

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => { 
//         console.log("weather data");
//         resolve(200)
//         }, 2000)
//     });
// }

// async function getWWeatherData() {
//     await api();
// }

function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataId);
            resolve("success");
        }, 2000);
    });
}

//=========================
// Async-awit 
//=========================

async function getAllData() {
    console.log("getting data1...");
    await getData(1);
    console.log("getting data2...");
    await getData(2);
    console.log("getting data3...");
    await getData(3);
}

//======================================================
//  IIFE - immediately Invoked Function Exoression
//======================================================

(async function getAllData() {
    console.log("getting data1...");
    await getData(1);
    console.log("getting data2...");
    await getData(2);
    console.log("getting data3...");
    await getData(3);
})();

//======================================
// promise Chain
//======================================

// console.log("getting data1....");
// getData(1)
//   .then((res) => {
//     console.log("getting data2....");
//     return getData(2);
//   })
//   .then((res) => {
//     console.log("getting data3....");
//     return getData(3);
//   })
//   .then((res) => {
//     console.log(res);
//   });

//======================================
// callback hell
//======================================

// getData(1, () => {
//     console.log("getting data2.....");
//     getData(2, () => {
//         console.log("getting data3.....");
//         getData(2, () => {
//             console.log("getting data4.....");
//             getData(4);
//         });
//     });        
// });