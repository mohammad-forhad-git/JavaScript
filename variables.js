/*
console.log("hello javascript")

document.getElementById('title').innerHTML = 'Hello World';

let sum = 50+50;
console.log(sum);

if(sum > 100){
    console.log("Expensive");
}else{
    console.log('Cheap');
}

function sayHello(name){
    console.log(`Hello ${name}`);
}
sayHello('shovo');

let firstName = 'Ali';
console.log(firstName);    */                          
//Javascript variables

let firstName; //camel case is more preferable
let FirstName;
//reserve keyword cannot be used as variables

/*
var variable
You can re declare(problematic sometimes)
You can re assign
Global scoped
var is hosted 
*/

/*
var a = 10;
var a =  20;
a = 'Bangladesh';
{
    var blocked = '30'
    console.log(a);
}
console.log();
console.log(a);
*/

/*
1*let variable
2*You can't re declare
3*You can re assign
4*block scoped
(if (true) {
    let x = 100;
}
console.log(x); // ❌ Error

👉 {} block এর বাইরে access করা যাবে না)
5*let  is not hosted 
console.log(c); // ❌ Error , not hoisted
let c = 30;
*/

/*
1* const variable
2* You can not re declare
3* You cannot re assign
4* blocked scoped
5* const is not hosted 
*/