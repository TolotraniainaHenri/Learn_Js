const myButton = document.getElementById("myButton");
const MyImg = document.getElementById("MyImg");


myButton.addEventListener("click",event => {

   if (MyImg.style.display === "none"){
    //MyImg.style.display = "block";
    MyImg.style.visibility = "visible";
    myButton.textContent ="Hide";

   }
   else{
 myButton.textContent = "Show";
  MyImg.style.visibility = "hidden";
 //MyImg.style.display = "none";
   }
   
});