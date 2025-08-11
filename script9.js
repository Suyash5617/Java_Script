const URL = 'https://official-joke-api.appspot.com/random_joke';
const factsPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");


// let promise = fetch(URL);
// console.log(promise);

// const getFacts = async () => {
//     console.log("getting data...");
//     let responce = await fetch(URL);
//     console.log(responce);  // JSON Format
//     let data = awaitresponce.json();
//      //console.log(data[0].text);
//      factsPara.innerText = data[0].text;
// };

function getFacts() {
    fatch(URL)
      .then((responce) => {
        return responce.json();
      })
      .then((data) => {
        console.log(data);
        factsPara.innerText = data[2].text;
      });
}

btn.addEventListener('click', getFacts);

