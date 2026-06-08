// DOM = DOCUMENT OBJET MODEL

// Object{} that represents the page you see in the web browser and provides
//             you with an API with API to interact with it .
//             web browser constructs the DOM when it loads an HTML document ,
//             and structures all the elements in a tree.like representation.
//             Javascript can access the DOM to dynamically
//             Change the caontent , structure,and style of a web page.

/*document.title = "My website";

document.body.style.backgroundColor="Black";

console.dir(document);*/
const username = " Henri Tolotraniaina";
const welcomeMsg = document.getElementById("welcome-msg");

welcomeMsg.textContent += username === "" ? ` Guest` : username;


// ==> Il affiche Henri Tolotraniaina ,et Si le username est vide :il affichera Guest

console.dir(document);


// element selectors = Methode used to target and manipulate HTML elements
//                     They allow you to select one or multiple HTML elements
//                     from rhe DOM (DOCUMENT Object Model)
//


//1.document.getElementById()
//2.document.getElementsByClassName()
//3.document.getElementsByTagName()
//4.document.querySelector()
//5.document.querySelectorAll()
//-------------------------------------------------------------------

const myHeading = document.getElementById("my-heading");
myHeading.style.backgroundColor = "yellow";
myHeading.style.textAlign = "center";

//-----------------------------------------------------------------
const fruits = document.getElementsByClassName("fruits");

//fruits[2].style.backgroundColor = "yellow";

for(let fruits of fruit){
    fruit.style.backgroundColor = "yellow";
}

// il fait couleur yellow sur chaque fruit

Array.from(fruits).forEach(fruit => {
    fruit.style.backgroundColor = "yellow";
})

// if fait couleur yellow sur chaque fruit
console.log(fruits);
//----------------------------------------------------------------

const h4Elements = document.getElementsByTagName("h4");
const liElement = document.getElementsByTagName("li");


for (let h4Element of h4Elements){
    h4Element.style.backgroundColor = "yellow";
}

for (let liElement of liElement){
    liElement.style.backgroundColor = "lightgreen";
}

h4Elements[0].style.backgroundColor = "yellow";
// il fait la couleur yellow sur le premier h1

Array.from(h4Elements).forEach(liElement => {
    h4Element.style.backgroundColor = "yellow";
});

Array.from(liElement).forEach(liElement = {liElement.style.backgroundColor = "lightgreen"
});
//--------------------------------------------------------------------

const element = document.querySelector(".fuits");
const element = document.querySelector("ol");
const foods  = document.querySelectorAll("li");


foods[0].style.accentColor = "yellow";

foods.forEach(food => {food.style.backgroundColor = "yellow"});

window.alert(element);









