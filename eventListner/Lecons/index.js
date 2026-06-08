//eventListener = Listner for specific events to creat interactive web pages
//                events: click, mouseover, mouseout .addEventListener(event, callback);


const myBox = document.getElementById("myBox");

function changeColor(event){
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "OUCH! ";
}

myBox.addEventListener("click", changeColor);


// OU  
/*
myBox.addEventListener("click",event => {
    event.target.style.backgroundColor = "tomato";
    event.target.textContent = "OUCH! ";
})
    */


   myBox.addEventListener("mouseover",event => {
    event.target.style.backgroundColor = "yellow";
    event.target.textContent = "WAO! wAO";
});



   myBox.addEventListener("mouseout",event => {
    event.target.style.backgroundColor = "lightgreen";
    event.target.textContent = "Click Me !";
});


