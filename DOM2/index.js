// --------------------- EXAMPLE 1 <h1> ------------------------

// STEP 1 CREAT THE ELEMENT 
const newH1 = document.createElement("h1");


// STEP 2 ADD ATTRIBUTES/PROPRETIES
newH1.textContent = "I like PIZZA!";

newH1.id = "myh1";
newH1.style.color = "tomato";
newH1.style.textAlign = "center";

// STEP 3 APPEND ELEMENT TO DOM
document.body.append(newH1);  // en Haut 


document.body.prepend(newH1); // en Bas 

document.getElementById("box1").append(newH1);
document.getElementById("box1").prepend(newH1);

const box2 = document.getElementById("box4");
document.body.insertBefore(newH1. box4); // affiche au dessues 

const boxes = document.querySelectorAll(".box");
document.body.insertBefore(newH1, boxes[4]);


// REMOVE HTML ELEMENT 

document.getElementById("box1").removeChild(newH1);
