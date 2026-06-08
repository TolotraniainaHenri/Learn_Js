/*console.log(`Hello`);
console.log (`I like Pizza`);

document.getElementById("myh1").textContent=(`Hello Henri`);
let age=25;
console.log(`You are ${age} years old`);

------------------------Affichage de valeur par rapport a id----------------
let nom="Henri";
let age=25;
let student=true;

document.getElementById("p1").textContent=nom;
document.getElementById("p2").textContent=age;
document.getElementById("p3").textContent=student;

let username;
document.getElementById("submit").onclick=function(){
    username = document.getElementById("text").value;
    console.log(username);
    document.getElementById("myh2").textContent=username;
}

let age=window.prompt("How old are you?")
age+=1;
console.log(age,typeof age);

 //----------------------------- Math ------------------------------

 console.log(Math.PI);
 console.log(Math.E);

// va dans le console

let x = 2.7;
let y = 3;
let z = 8;
//z = Math.round(x);    ===> 3
//z = Math.floor(x);    ===> 2
//z = Math.ceil(x);     ===> 3  
//z = Math.trunc(x);    ===> 2  
//z = Math.pow(x,y);
//z = Math.sqrt(x);
//z = Math.log(x);
//z = Math.sin(x);
//z = Math.cos(x);
//z = Math.tan(x);
//z = Math.abs(x);
//z = Math.sign(x);

let max = Math.max(x,y,z);
let min = Math.min(x,y,z);

let randomNum =Math.random() * 5;    // nombre aleatoire [0,5]
 
console.log(randomNum);

--------------------------------------------------------------------------------------------------------------
//IF STATEMENT = if condition is true ,execute some code if not ,do something else 

    let time = 7;
    if (time < 12){
        console.log("Good morning!");
    }
    else{
        console.log("Good Afternoon!");
    }
      
   let isStudent = true;

  if(isStudent){
    console.log("You are student!");
    }
   else {
    console.log("You are NOT a student!");
    }

  // ------------------------------------------------------------------------------------------------------
 // ternary operator = a shortcut to if{}  and else{} statements helps to assign a variable based on a condition ? codeIftrue : codeIffalse;
 
 let age = 10;
 let message = age >=18 ? "you are an adult " : "You're a minor ";
 console.log(message);

 let time =  9;
 let greeting = time < 9 ?"Good morning" : "Good afternoon!";
 console.log(greeting);

 let purchaseAmount = 99;    //Amount = Montant 
 let discount = purchaseAmount >= 100 ? 10 : 0;
 console.log(`Your total is $ ${purchaseAmount - purchaseAmount*(discount)}`);

//------------------------------------------------------------------------------------------------------------------------------
//SWITCH = can be an effecient replacement to many else if statements
let day = 8;

switch(day){
    case 1 : 
         console.log(`Its is Monday`);
         break; 
    case 2 : 
         console.log(`Its is Tuesday`);
          break;
    case 3 : 
         console.log(`Its is Wednesday`);
         break;
    case 4 : 
        console.log(`Its is Thursday`);
        break;
    case 5 : 
        onsole.log(`Its is Friday`);
         break;
    case 6 : 
        console.log(`Its is Saturday`);
        break;
    case 7: 
        console.log(`Its is Sunday`);
       break ;
    default :
        console.log(`${day} is not a day`);
} 

let testScore = 80;
let leterGrade;
switch(true){
    case testScore >= 90 :
        leterGrade = "A";
          break;
    case testScore >= 80 :
        leterGrade = "B";
          break;
    case testScore >= 70 : 
        leterGrade ="C";
          break;
    case testScore >=60 :
        leterGrade = "D";
         break;

}
console.log(leterGrade);
 
//-------------------------------------------- STRING ----------------------------------------------------------------------

//String Methode = allow you to manipulate and work with text(string)

let username = " HenriCode"

//username.charAt(0);     ===> H
//username.indexOf("H");    ===> 0  
//username.length;          ===> 9
//username = username.toLowerCase();   ==> hericode
//username = username.toUpperCase();   ===> HENRICODE
//username = username.repeat(3);       ===> HenriCodeHenriCodeHenriCode
//username = username .startsWith(" ");  ===> return true si le text commence par un espace
//username = username.endsWith("O");     ===>return false  si le texte n'est pas finir PAR O 

let phoneNumber = "03460460-26"
//phoneNumber = phoneNumber.replace("-","/"); ==> 03460460/26
//phoneNumber = phoneNumber.padStart(15,"E");  ===>EEEE03460460-26
//phoneNumber = phoneNumber.padEnd (15,"E");  ===>03460460-26EEEE 
const fullName = "Henri Rabe";
let firstName = fullName.slice(-3);  // slice(-3) ===> abe slice(0,2) ==> Hen

console.log(firstName);
//-------------------------------------------------------------------------------------------------------------------------
Methode Chaining = calling one method after another in on continuous line of code .

//------ NO MATHODE CHAINING -----
let username = window.prompt("Enter your username: ");
username = username.trim();
let letter = username.charAt(0);
letter = letter.toUpperCase();

let extrachar = username.slice(1);
extrachars = extrachar.toLowerCase();
username = letter + extrachars;

console.log(username);     HEnri   ===> Henri 
//-----------------------METHODE CHAINING-----------------------------

let username = window.prompt("Enter your username: ");
username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

console.log(username);     hEnrI ==> Henri

//----------------------------LOGICAL OPERATOR-----------------------------------------------------------------

//logical operators = used to combine or manipilate Boolean values (true or false)


// AND = &&
// OR = ||
// NOT = !

// = assignement operator 
// == comparaison operator 
// === strict equality operator(compare if value $ datatype ARE EQUAL)
// != inequality operator 
// !== strict inequality operator

const PI = 3.14;

if (PI === 3.14 ){
    console.log("That is Pi");
}
else {
    console.log("That is NOT Pi");
}
//-------------------------------- While loop ------------------------------
// while loop = repeat some code WHILE some Condition is true

let username= "";
while (username === "" || username === null ){
    username = window.prompt(`Enter your name `);
}

console.log(`Hello ${username} !`);


do {  code

}
while(condition)

//--------------------------------------------------------------------

let loggedIn = false ; 
let username;
let password;

while(!loggedIn){
    username = window.prompt(`Enter your username`);
    password = window.prompt(`Enter your password`);

    if( username === "myusername" && password === "mypassword"){
     console.log("You are loged in !");
    }
    else {
        console.log(`Invalid credentials! Please try again `);
    }
}
//------------------------------------------ FOR -------------------------------------

//for loop = repeat some code a LIMITED amount of times 

for (let i = 1 ;i<=10;i++)
{
    window.alert(i);   // affiche directement 
    console.log(i);    // affiche sur console
}


//-------------------------------------------- FUNCTION --------------------------- 

//function = A section of reusable code .
//           Declare code once ,use it whenever you want .
//           Call the function to execute that code .

function happyBirthday(username, age ){
    console.log("Happy Birthday to you");
    console.log(`Happy birthday ${username}`);
    console.log(`You are ${age}`);
}

happyBirthday(`Henri`,25);


function add(x,y){
 let result = x+y;
 return result;
}
let answer = add(2,5);
console.log(answer);   ==> 7

------------------------------------------------------------------------

function subtract(x,y){
   
    return x - y ;
}
function multiply(x,y){
    return x*y ;
}

function divide(x,y){
    return x/y ;
}

function isEven(number){
    return number % 2 === 0 ? true : false ;
}
function isValidEmail(email){
    if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }
}

console.log(isValidEmail("Henri@gmail.com"));      ===> true 
console.log(isValidEmail("Henrigmail.com"));       ===> false

//--------------------------------------------------TABLEAU ----------------------
//Array = a variable like structure that can hold more than 1 value 

let fruits = ["apple","orange","banana"];


//fruits.push("coconut");   ===> on addition sur table
//fruits.pop();             ===> contraire de push
//fruits.unshift("mango");   ===> mango , apple ,orange ,banana
//fruits.shift();              ===> orange , banana


//let numfruits = fruits.length;         ===> longuere 3
//let index = fruits.indexOf("apple");   ===> 0 


//    for (let fruits of fruit){
//             console.log(fruit);                     ====> apple ,orange ,banana

//                      }

fruits.sort().reverse();                              ===> renverse la tbl


  for (let i=0;i<fruits.length;i++ ){
       console.log(fruits[i]);
    }

//--------------------------------------------------------------------------------
// spread operator = ... allow an iterable such as an 
//                        array or tring to be expanded 
//                        into separate elements (unpacks the elements)
//

let number = [1,2,5,6];
//let Max = Math.max(...number);      ===> max= 6
//let min = Math.min(...number);       ===> min = 1


let username = "Henri Code ";
// let letter= [...username].join("-");     ===> H-e-n-r-i- -C-o-d-e-

let vegetables = ["carrots","celery","potatoes"];
let fruits = ["apple","orange","banana"];

let foods = [...fruits,...vegetables];     ===> vegetables + fruits
let foods = [...fruits,...vegetables,"eggs","milk"];  ===> vegetables + fruits + "eggs","milk"

console.log(fruits);

//-----------------------------------------------------------------------------------
//    rest parameters = (...rest)  allow a function work with  a variable                   
//                                number of arguments by bundling them into on array 
//
//                       spread = expends an array into separate elements 
//                         rest = bundeles separate elements into an array

function openFridge(...foods){
    console.log(...foods);}

function getFood(...foods){
    return foods ;
}

const food1 = "pizza";
const food2 = "hamburger";
const food3 = "hotdog";
const food4 = "sushi";
const food5 = "ramen";

// openFridge(food1,food2,food3,food4,food5);     ===> text = pizza hamburger hotdog sushi ramen 

const foods = getFood(food1,food2,food3,food4,food5);
console.log(foods);                               ===> table qui contient food1 --- -food2

//---------------------------------------------------RANDOM PASSWORD GENERATOR ---------------------------------

function generatePassword(length,includeLowercase,includeUppercase,includeNumbers,includesSymbols){
     const lowercaseChars = "abcdefgklmnopqrtuvwxyz";
     const uppercaseChars = "ABCDEFGKLMNOPRSTUVWXYZ";
    const numberChars = "0123456789";
    const symbolChars = "!@£$½¥()_+-*";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includesSymbols  ? symbolChars: "";
    
    if( length <= 0){
        return `(Password lenght must be at least 1)`
    }
    if(allowedChars.length === 0){
        return `(At least 1 of character needs to be selected )`;
    }
    for(let i = 0;i< length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

   // console.log(allowedChars);   // ===> abcdefgklmnopqrtuvwxyzABCDEFGKLMNOPRSTUVWXYZ0123456789!@£$½¥()_+-*

    return password;
}

const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = false;
const includesSymbols = false;


const password = generatePassword(passwordLength,
                    includeLowercase,
                   includeUppercase,
                    includeNumbers,
                   includesSymbols);


console.log(`Generated password : ${password}`);      // On obtient des beaucoups passwords

//------------------------------------------------ CAllBACK ------------------------------------------

//callback = a function that is passed as an argument 
//           to another function.

Hello(wait);                              // ==> il fait Hello , Wait 
//goodBey();

function Hello(callback){
    console.log("HELLO");
    callback();
}
function wait(){
    console.log("Wait");
}
function leave(){
    console.log("leave");
}
function goodBey(){
    console.log("GOOD BEY");
}
//-----------------------------------------------------

sum(displayConsole,1 ,2);                  // ===> 3

 
function sum(callback,x ,y){

    let result = x + y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
}


//------------------------------------------- forEach()----------------------------
// forEach  = methpde used to iterate over the element of an array and apply aspecified function (callback) to each element

//                  array, forEach (callback)
//                   element ,index ,array are provided

let number = [1, 2, 3, 4, 5];
//number.forEach(display);
number.forEach(double);             // ===>  1 2 3 4 5 


function double(element,index,array){
    array[index] = element * 2;

}
function triple(element,index, array){
    array[index] = element * 3;
}
function display(element){
    console.log(element);
}

//------------------------------------- .map() ---------------------------------------
  //  .map() = accepts a callback and apllies that function to each element of an array ,then return a new array

const number = [1, 2, 3, 4, 5];

const squares = number.map(square);

console.log(squares);               // ===> (5) [1, 4, 9, 16, 25]

function square(element){
    return Math.pow(element, 2);
}




const students = ["Rija","Mamy","Rabe"];

const studentSuper = students.map(uppercase);
const studentInf = students.map(lowercase);

console.log(studentSuper);          // ====> (3) ['RIJA', 'MAMY', 'RABE']
console.log(studentInf);          //  ====>   (3) ['rija', 'mamy', 'rabe']

function uppercase(element){
    return element.toUpperCase();
}
function lowercase(element){
    return element.toLowerCase();
}


//--------------------------------------- .filter() -------------------------------------------------

// .filter() = creates a new array by filtering out elements
//
 let numbers= [1, 2, 3, 4, 5, 6, 7];

 let evenNums= numbers.filter(isEven);
 let oddNum = numbers.filter(isOdd);

 console.log(evenNums);                   // ===> (3) [2, 4, 6]
 console.log(oddNum);                     // ===> (4) [1, 3, 5, 7]

 function isEven(element){
    return element % 2 === 0;
 }

function isOdd(element){
    return element % 2 !== 0;
 }
  
// --------------------------------- function declaration ----------------------------------------


// define a reusable block of code that performs spesific task


function hello(){
  console.log("Hello!");
  }
--------------------------------------------------------------------------
 //function expression = a way to define functions as values or variables 

const hello = function(){ 
    console.log("Hello!");}

hello();

------------------------------------------------------------------------
setTimeout(
function (){
  console.log("Hello!");
  }
, 3000);

=====> Hello 

 //------------------------------------------------ ARROW FUNCTION ----------------------

 // arrow function = a concise way to write function expressions good for simple fonction that you are only once (parametre)same code

 const hello = () => console.log("Hello");
 
hello();   // ====> Hello

  

// -------------------------------------  Object  -------------------------------
// objet = A collection of related properties and / or metgode can represent real word objet (people ,products, place)
// objet = {key : value function()}

//----------------------------------This ---------------
// this = preference to the object where THIS is used (the object depends on the immediate context ) 
//  person.name = this.name

const persone1 = {
    firstname : "Henri",
    lastname :"RABESIHARISON",
    age : 26,
    isStudent : true,
    sayHello : function(){console.log(`Hi, I am ${this.firstname}`)},
    sayGoodBey : function(){console.log("Good Bey")},
};

const persone2 = {
    firstname : "Fanaja",
    lastname : "RAKOTOMALALA",
    age : 21,
    isStudent : true,
    sayHello : () => {console.log(`Hello I am ${this.firstname}`)},
    sayGoodBey : function(){console.log("Good Bey")}
};

console.log(persone1.firstname);
console.log(persone1.lastname);
console.log(persone1.isStudent);
console.log(persone1.age);
persone1.sayHello();
persone2.sayGoodBey();

========>

    Henri
cours.js:598 RABESIHARISON
cours.js:599 true
cours.js:600 26
cours.js:584 Hi, I am Henri
cours.js:594 Good Bey

//------------------------------------Contructor ------------------------------

//       coantructor = special methode for define the properties and methods of objets 
//

const car1 = {
    make: "Ford",
    model: "Mustang",
    year: 2024,
    color: "red",
    drive : function(){console.log(`You drive the ${this.make}`)},

}
const car2 = {
    make: "Chevrolet",
    model: "Camaro",
    year: 2024,
    color: "bleu",
    drive : function(){console.log(`You drive the ${this.model}`)},
}

car1.drive();
car2.drive();

//----------------------------------------

//constructeur 

function Car(make, model, years, color){
    this.make = make,
    this.model = model,
    this.years = years,
    this.color = color,
    this.drive = function(){console.log(`You drive the ${this.model}`)}
}

const car1 = new Car("Ford", "Mustang", 2026, "red");
const car2 = new Car("Chevrolet", "Camaro", 2025, "blue");
const car3 = new Car("Dodge", "Charger", 2026, "silver");


console.log(car1.make);
console.log(car1.model);
console.log(car1.years);
console.log(car1.color);


console.log(car2.make);
console.log(car2.model);
console.log(car2.years);
console.log(car2.color);

console.log(car3.make);
console.log(car3.model);
console.log(car3.years);
console.log(car3.color);


//------------------------------- Class ------------------

//class = (E56 featur) provides a more structured and cleaner way to 
//             work with objets compared to trditional constructor funtions
//             ex. static keyword , encapsulation, inheritance

function Product(name, price){
    this.name = name;
    this.price = price;
    
    this.displayProduct = function(){
        console.log(`Product:  ${this.name}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
    }
    this.calculateTotal = function(salesTax){
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05;

const product1 = new Product("Shirt", 19.99);
const product2 = new Product("Pants",22.50);
const product3 = new Product("Underwear",100.00);

product1.displayProduct();

const totalPrice = product1.calculateTotal(salesTax);

console.log(`Total Price (with tax): $${totalPrice.toFixed(2)}`);

=======> 
    Product:  Shirt
cours.js:686 Price: $19.99
cours.js:703 Total Price (with tax): $20.99

//------------------------------------------- static -------------

// static = keyword that defines properties or methods  thats belong to a class itself 
//                  to a class itself rather the objets created 
//                  from that class (class owns anything static ,not the objects)

class MathUtil{
    static PI = 3.14159;

    static getDiameter(radius){
        return radius * 2;
    }
    static getCircumference(radius){
        return 2 * this.PI * radius;
    }
    static getArea(radius){
        return this.PI * radius * radius;
    }
}

console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10));
console.log(MathUtil.getArea(10));

// ===============> 
    3.14159
cours.js:731 20
cours.js:732 62.8318
cours.js:733 314.159

//--------------------------------application--
class User{
    static userCount = 0;

    constructor(username){
        this.username = username;
        User.userCount++;
    }
    sayHello(){
        console.log(`Hello, My username is ${this.username}`);
    }
}

const user1 = new User("Henri");
const user2 = new User("Fanaja");
const user3 = new User("Lafatra");

console.log(user1.username);
console.log(user1.sayHello);
console.log(user1.userCount);

//---------------------------inheritance --------------------
// inheritance = allows new class to inherit preperties and methods 
//                from an existing class (parent -->child)
//                 helps with code reusability

class Animal{
    alive = true;

    eat(){
        console.log(`This  ${this.name} is eating`);
    }
    sleep(){
        console.log(`This ${this.name} is sleeping`);
    }
}

class Rabbit extends Animal{
     name = "rabit";
}
class Fish extends Animal{
    name = "Fish";
}
class Hawk extends Animal{
    name = "hawk";
}

const rabbit = new Rabbit();
const fish = new Fish();
const hawk = new Hawk();

rabbit.eat();
rabbit.sleep();

// --------------------------------------- super ------------------

// super  = keyword is used in classes to call the constructor or acces the properties and methods of parent (superclass)
//        this = his object
//        super = the parent 

class Animal{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
}

class Rabbit extends Animal{

    constructor(name, age, runSpeed){
        super(name, age);
        this.runSpeed = runSpeed;
    }
}

class Fish extends Animal{

    constructor(name, age, swimSpeed){
        super(name,age);
        swimSpeed = swimSpeed
    }
}

class Hawk  extends Animal{
    constructor(name,age,flySpeed){
          super(name, age);
        this.flySpeed = flySpeed;
    }
}
const rabbit = new Rabbit("rabbit", 1, 25);
const fish = new Fish("fish", 2, 12);
const hawk = new Hawk("Hawk", 3, 50);

console.log(rabbit.name);
console.log(rabbit.age);
console.log(rabbit.runSpeed);

// =============>
rabbit
cours.js:835 1
cours.js:836 25


//-------------------------------- set  get -----------------------

// get = special method that makes a property readable (visible)

// setter = special method that makes a property writeable 

// validate and modify a value when reading / writing a property


class Rectangle{

    constructor(width, heigth){
        this.width = width;
        this.heigth = heigth;
    }
}

const rectangle = new Rectangle(-100000, "pizza");

console.log(rectangle.width);
console.log(rectangle.heigth);

// ====>  -100000
//         pizza




class Rectangle{

    constructor(width,heigth){
        this.heigth = heigth;
        this.width = width;
        
    }

    set width(newWidth){
        if (newWidth>0){
            this._width = newWidth;
        }
        else {
            console.error("with must be positif number");
        }
    }
    set heigth(newHeigth){
        if(newHeigth>0){
            this._heigth = newHeigth;
        }
        else{
            console.error("Heigth must be psitive number");
        }
    }
    get width(){
        return `${this._width}cm`;
    }
    get heigth(){
        return `${this._heigth}cm`;
    }
    get area(){
        return `${(this._heigth * this._width).toFixed(2)}cm`;
    }
}

const rectangle = new Rectangle(2,4);

console.log(rectangle.width);
console.log(rectangle.heigth);
console.log(rectangle.area);

// ====>  
//         2cm
//         910 4cm
 //        8.00cm

//---------------------------- date --------------------

const date = new Date();

date.setFullYear(2026);
date.setMonth(0);
date.setDate(1);
date.setHours(2);
date.setMinutes(3);

console.log(date);


// ===> Thu Jan 01 2026 02:03:55 GMT+0300 (heure normale d’Afrique de l’Est)

const date1 = new Date("2026-12-30");
const date2 = new Date("2027-12-31");

if (date2 > date1){
    console.log("Happy New Year!");
}

// ====> Happy New Year!


//----------------------------------------------- Closure ---------------------------

// closure = A fonoction defined inside of another function,the inner function has acces to the
//            variables and scope of the outer function .
//             Allow for private variables and state maintenance used frequently 
//             in JS frameworks: React , Vue ,Angular ;

function outer(){

    let message = "Hello";

    function inner(){
        console.log(message);
    }
    inner();
}

message = "Goodbey";

outer();


// ======> Hello



function createCouter(){

    let count = 0;
    function increment(){
        count++;
        console.log(`Count increase to ${count}`);
    }
    return {increment};
}

const couter = createCouter();

couter.increment();



// =====> Count increase to 1 ;



//----------------------------- setTimeout() ------------------
// setTimeout() = function in Java  Script that allows you to schedule the execution of a fonction after an amount of time (millisecodes)
//                Times are approximate (variables based on the Java script)


//               setTimeout (callback, delay);

function sayHello(){
    window.alert("Hello");
}

setTimeout(sayHello, 5000);   

// =======> if affiche un message Hello appres 5000 milli second


// clearTimeout(timeoutId) = can cancel a timeout before it triggers

const timeoutId = setTimeout( () => window.alert("Hello"),4000);

clearTimeout(timeoutId);
// CETT FUNCTION PERMET D'EFFACER UN TIMEOUT



let timeoutId;

function startTimer(){
    timeoutId = setTimeout(()=> window.alert("Hello"),4000);
}

function clearTimer(){
    clearTimeout(timeoutId);
    console.log("CLEARED");
}


//------------------------------------------- Error -----------------------

//Error = An Objetct that is creat to represent a problem that occurs often with user input or establishing a connection
// try {} = Enclose code that might potentially cause an error 
// catch {} = Catch and handle any thrown Errors from try { }
// finally { } = (optional) Always executes, Used mostly for clean up 
//                ex. close files, close connection, release resourses

//Erreur : Un objet créé pour représenter un problème qui survient fréquemment lors de la saisie par l'utilisateur ou lors de l'établissement d'une connexion. 
//try {} : Encadre le code susceptible de provoquer une erreur. 
//catch {} : Intercepte et gère toutes les erreurs lancées depuis le bloc try {}. 
//finally {} : (Optionnel) S'exécute toujours, utilisé principalement pour le nettoyage (par exemple : fermer des fichiers, fermer une connexion, libérer des ressources). 



try{
    console.log(x);

// NETWORK ERRROS 
// PROMISE REJECTION
// SECURTY ERRORS
}
catch(error){
    console.log(error);
}
finally{
    //close FILES
    //Close connection
    // release resources ->Libérer les 
    console.log("This always executes");
}

console.log("you have to reached the end")
*/
//----------------------------------------------

try{
     const dividend = Number(window.prompt("Entrer a dividend: "));
     const divisor = Number(window.prompt("Enter a division: "));

    if(divisor == 0 ){
        throw new Error("you can't divide by zero!");   //  il affiche infinity
    }
    if(isNaN(dividend) || isNaN(divisor)){
        throw new Error("Values must be a number");    //Car il affichera un mot NaN si vous inserer un caractere ou texte      
    }

    const result = dividend / divisor;

    console.log(result);
window.alert(result);
}
catch(error){
    console.log(error);      // il afiche l'erreur sur console
                             
    window.alert(error);    // il affiche l'erreur sur l'ecran  
}






