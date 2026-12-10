const userEmail = "M@gmail.com"

if (userEmail) {
    console.log("Got the User mail")
} else {
    console.log("Dont have the User mail")
}

// falsy values 

// false, 0, -0, BigInt 0n,"", null, undefined,NaN

// truty values 
//  "0" , 'false'," ", [], {}, function(){}

// if (userEmail.length === 0) {
//     console.log("Array is empty");
// }

// const emptyObj = {}

// if (Object.keys(emptyObj).length === 0) {
//     console.log("biggest is empty");
// }

// Nullish Coalescing Operator(??): null undefined

let vall;
// val1 = 5 ?? 10
// val1 = null // 10
val1 = null ?? 10 ?? 20

console.log(vall)

// Ternary operators

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ?? console.log("less Than 80") ; console.log("more than 80")