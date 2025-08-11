
// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newclass"));


// let div = document.querySelector("div");

// div.style.backgroundColor  = "green";

// div.style.backgroundColor  = "purple";

// div.style.fontSize = "25px";

// div.innerText = "Hello";

//---------------------------------------------------
// insert Element

// let newBtn = document.createElement("button");
// newBtn.innerText = "click me!";
// console.log(newBtn);

// let div = document.querySelector("div");
// div.append(newBtn); // Button is end

// let div = document.querySelector("div");
// div.prepend(newBtn); // Button is first

// let div = document.querySelector("div");
// div.before(newBtn); // div ke first Button is first

// let div = document.querySelector("div");
// div.After(newBtn); // div ke first Button is first

//  OR

let newHeading = document.createElement("h1");
newHeading.innerHTML = "<i>Hi, I am new!</i>";

document.querySelector("body").prepend(newHeading);

// remove 

// let para = document.querySelector("p");
// para.remove();

// newHeading.remove();