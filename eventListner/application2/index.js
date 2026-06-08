const myBox = document.getElementById("myBox");
const moveAmount = 10;

let x = 0;
let y = 0;

console.log("myBox= 2",myBox);

document.addEventListener("keydown", event => {
    
console.log("Bouton detecte = ",event.key);

  if (event.key.startsWith("Arrow")) {
        event.preventDefault();
     
        switch(event.key) {
            case "ArrowUp":
                y -= moveAmount;
                break;
            case "ArrowDown":
                y += moveAmount;
                break;
            case "ArrowLeft":
                x -= moveAmount;
                break;
            case "ArrowRight":
                x += moveAmount;
                break;
        }

   
    myBox.style.top = 10 + "px";
    myBox.style.left = 10 + "px";
        
        // DEBUG : Affiche la position dans la console
        console.log(`Position : x=${x}, y=${y}`);
    }

});