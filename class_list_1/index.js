// classList = Element property in JavaScript used to interact
//             with an element's list of classes (CSS classes)
//              Allows you to make reusable classe for many elements
//              accross yours webpage.


// add()
//  remove()
// toggle (REMOVE if present,Add if not)
// replace(oldclass, newClass)
//  contains()


const myButton= document.getElementById("myButton");
const myH1 = document.getElementById("myH1");

myButton.classList.add("enabled");  // Ajouter une class
myH1.classList.add("enabled");
//myButton.classList.remove("enabled");  // Supprimer une class 
myButton.classList.add("hover");

myButton.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += "🤗";
    }
    else{
        event.target.classList.replace("enabled","disabled");
    }
});


myH1.addEventListener("click", event => {
    if(event.target.classList.contains("disabled")){
        event.target.textContent += "🤗";
    }
    else{
        event.target.classList.replace("enabled","disabled");
    }
});
