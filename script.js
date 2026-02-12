//How JS os executed
var n=2;
function square(num){
    var ans=num*num;
    return ans;
}
var sq2=square(n);
var sq4=square(4);
console.log(sq2);
console.log(sq4);

//Hoisting
getName();
console.log(x);
var x=7;
function getName(){
    console.log("Hello");
}

//Functions
var x=1;
a();
b();
console.log(x);
function a(){
    var x=10;
    console.log(x);
}
function b(){   
    var x=100;
    console.log(x);
}   

//undefined vs not defined
console.log(a);
var a = 10;

console.log(b);

//Lexical scope
function outer() {
  let x = 10;
  function inner() {
    console.log(x);
  }
  return inner;
}
let fn = outer();
fn();

//var,let and const
console.log(a);
var a = 10;
console.log(a);

let b = 20;
if (true) {
  let b = 30;
  console.log(b);
}
console.log(b);

const c = 40;
console.log(c);

//callback functions
function sayHi(cb) {
  cb();
}
sayHi(function () {
  console.log("Hi");
});


// FEC.js
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));

// GEC.js
var globalVar = "Hello";
function show() {
  console.log(globalVar);
}
show();

// callstack.js
function first() {
  second();
}
function second() {
  third();
}
function third() {
  console.log("Call Stack");
}
first();

// closure.js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}
const counter = outer();
counter();
counter();

// const.js
const PI = 3.14;
const person = { name: "John" };
person.name = "Doe";
console.log(PI, person);

// eventLoop.js
console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 0);
console.log("End");

// hoisting.js
console.log(a);
var a = 10;

// let.js
let x = 5;
x = 10;
console.log(x);

// scope.js
function testScope() {
  let a = 1;
  if (true) {
    let b = 2;
    console.log(a, b);
  }
}
testScope();

// shadowing.js
let value = 100;
function show() {
  let value = 200;
  console.log(value);
}
show();
console.log(value);

// var.js
var num = 1;
var num = 2;
console.log(num);

// windowObject.js
var name = "Global";
console.log(window.name);
