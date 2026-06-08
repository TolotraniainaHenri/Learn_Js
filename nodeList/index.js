// NodeListe = static collection of HTML elements by (id, class, element)
//             can be created by using querrySelectorAll()
//               Simillar to an array, but no (map, filter, reduce)
//               NodeList won't update to automstically reflect changes


let buttons = document.querySelectorAll(".myButtons");

//ADD HTL/CSS PROPERTIES


buttons.forEach(button => {
   button.style.backgroundColor = "green";
   button.textContent += "😁";
});
// CLICK event listener 

buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.style.backgroundColor ="tomato";
    });
});

let vu = 0;
buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.style.backgroundColor = "hsl(240deg 96.49% 47.6%)"
        button.textContent ="😎";

    })
});

buttons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.style.backgroundColor = "hsl(202.66deg 100% 49.21%)";
        button.textContent = "🥰"
    })
})
//-------------------------------------------------------------------------
 
buttons = document.querySelectorAll(".myButtons");

// ADD ELEMENT 


const newButton = document.createElement("button"); //STEP 1
newButton.textContent = "Button 5"; // STEP 2
newButton.classList = "myButtons"; 
document.body.appendChild(newButton);// STEP 3

buttons = document.querySelectorAll(".myButtons");


// REMOVE AN ELEMENT 

buttons.forEach(button => {
    button.addEventListener("click", event => {
         event.target.remove();
         console.log(buttons);
    });
})
//Quand on clique le boutton ,un bouton est effache

