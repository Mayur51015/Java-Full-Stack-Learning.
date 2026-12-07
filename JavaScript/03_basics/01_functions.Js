function sayMyName(){
console.log("M");
console.log("A");
console.log("Y");
console.log("U");
console.log("R");
};
// sayMyName();

// function addTwoNumbers(num1 , num2){
//     console.log(num1 + num2)
// }

function addTwoNumbers(num1 , num2){
    // let result = num1 + num2
    // return result 
    return num1 + num2 
}


const result = addTwoNumbers(9,9);
// console.log("Result: ",result);

function loginUserMessage(username = "Vaibhu"){
    if(!username){
        console.log("Please Enter a username");
        return
    }
    return `${username} just logged in`
}
// console.log(loginUserMessage("Mayur"));
// console.log(loginUserMessage());

function calculateCertPrice(...num1){
    return num1
}
// console.log(calculateCertPrice(200,400,500,2000))

const user = {
    username: "Mayur",
    price:199
}
function handleObject(anyobject){
console.log(`Username is ${anyobject.username} and price is $ {anyobject.price}`);
}
handleObject(user);
handleObject({
    username: "Vaibhu",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

// console.log(returnSecondValue(myNewArray))
console.log(returnSecondValue([200,400,500,1000]));