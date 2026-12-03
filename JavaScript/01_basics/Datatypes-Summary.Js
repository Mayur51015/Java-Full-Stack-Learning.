
// Primitive Datatypes

// 7 categories of primitive datatypes in JavaScript:

// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol
// 7. BigInt

const score = 100;
const scoreValue = 100.3;

const isLoggedIn = false;
const outsideTemp = null;

let userEmail;

const id = Symbol('123');
const anotherId = Symbol('123');

console.log(id === anotherId); // false

const bigNumber = 1234567890123456789012345678901234567890n;


// Reference Datatypes (Non-Primitive)

// 1. Array
// 2. Object
// 3. Function

const heros = ["shaktiman", "naagraj", "doga", "daredevil"];

let myObj = {
    name: "Mayur",
    age: 22,
};

const myfunction = function() {
    console.log("Hello Mayur");
};

console.log(typeof score);
console.log(typeof scoreValue);
console.log(typeof isLoggedIn);
console.log(typeof outsideTemp);
console.log(typeof userEmail);
console.log(typeof id);
console.log(typeof bigNumber);
console.log(typeof heros);
console.log(typeof myfunction);


//  Stack (Primitive) and Heap (Non-Primitive) Memory

let myname = "Mayur"

let anothername = myname

anothername = "Mayur Khandare"

console.log(Mayur);
console.log(anothername);

let user = {
    email:"user@google.com",
    uip:"user@ybl"
}

let userTwo = userOne

userTwo.email = "mayur@google,com"

console.log(userOne.email);
console.log(userTwo.email);
