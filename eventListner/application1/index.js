// eventListener = Listener for specifique events to creat innteractive
//                       events : keydown, keyup
//                       document.addEventListener(event, callback);

const myBox = document.getElementById("myBox");

document.addEventListener("keydown", event => {
    console.log("KEYDOWN détecté - Touche:", event.key);
    myBox.textContent = "😮";
    myBox.style.backgroundColor = "tomato";
});

document.addEventListener("keyup", event => {  
    console.log("KEYUP détecté - Touche:", event.key);
    myBox.textContent = "😂";
    myBox.style.backgroundColor = "lightblue";  
});


//Keyup = Quand on clique un bouton et en meme temps, le curseur en dehors de cette element
//        il affichera cette emoji😂 et il indique le bouton ou le touche que vous avez toucher
//keydown = c'est le contraire,Au moment ou je presse le bouton il affichera l'emoji😮