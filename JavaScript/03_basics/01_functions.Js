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
console.log(loginUserMessage());
