// Caclulator Program


const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input ;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
   try{
        display.value = eval(display.value); //Convertit le text afficher en calcul Mathematique
   }
   catch(error){
    display.value = "ERROR";
   }
}