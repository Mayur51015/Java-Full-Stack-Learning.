// singleton:- 

// object literals:-

const mySym = Symbol("key1")

const JsUser = {
    name: "Mayur",
    "full Name": "Mayur Khandare",
    [mySym] : "myKey1",
    age: 20,
    location:"Pune",
    email:"nodemoon1718@gmail.com",
    isLoggedIn: false,
    lastLoginDays:["Monday","Saturday"]
}
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full Name"]);
// console.log(JsUser[mySym]);

JsUser.email = "hitesh@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello my vaibhavi");
}
JsUser.greetingTwo = function(){
    console.log(`Hello my vaibhavi, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());