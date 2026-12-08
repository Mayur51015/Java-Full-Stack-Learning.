const user = {
    username: "Mayur",
    price: 999,

    welcomeMessage: function() {
        console.log(`Hi! ${this.username} , welcome to website`);
        console.log(this);
    }

}

user.welcomeMessage()
user.username = "Vaibhu..."
user.welcomeMessage()

// console.log(this);

// function chai(){
//     let username = "Mayur"
//     console.log(this.username);
// }

// chai()

// const chai = function () {
//     let username = "Mayur"
//     console.log(this.username);
// }

const chai =  () => {
    let username = "Mayur"
    console.log(this);
}


// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )

const addTwo = (num1, num2) => ({username: "Mayur"})


console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()