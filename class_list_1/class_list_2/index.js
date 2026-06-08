// classList = Element property in JavaScript used to interact
//             with an element's list of classes (CSS classes)
//              Allows you to make reusable classe for many elements
//              accross yours webpage.


let bouttons = document.querySelectorAll(".myButtons");

bouttons.forEach(bouton => {
    bouton.addEventListener("mouseover",event => {
        event.target.classList.toggle("hover");
    })
});

bouttons.forEach(bouton => {
    bouton.addEventListener("mouseout",event => {
        event.target.classList.toggle("hover");
    });
});

bouttons.forEach(boutton => {
    boutton.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += "🦊";
    }
    else{
        event.target.classList.replace("hover","disabled");
    }
});
});