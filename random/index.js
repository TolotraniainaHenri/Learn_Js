//RANDOM NUMBER 

const myButton = document.getElementById("myButton");
const mylabel = document.getElementById("mylabel");
const min = 1;
const max = 6;

let randomNum;

myButton.onclick = function(){
    randomNum = Math.floor(Math.random()* max) + min;
    mylabel.textContent = randomNum;
}
