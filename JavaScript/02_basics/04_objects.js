// const tinderUser = new Objects();
const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Vaibhavi"
tinderUser.isLoggedIn = false
const regularUser = {
    email:"some@gmail.com",
    fullname: {
        userfullName: {
            firstname: "Vaibhavi",
            Middlename: "Mayur",
            lastname: "Khandare"
        }
    }
}


// console.log(regularUser.fullname.userfullName.firstname);

// Object.assign():- 

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4:"b"}
const obj4 = {5: "a", 6:"b"}

// const obj3 = {obj1, obj2}/
// const obj3 = Object.assign({},obj1, obj2, obj4)

const obj3 = {...obj1,...obj2,...obj4}
// console.log(obj3)

const users = [
    {
        id: 1,
        email:"abc@gmail.com"
    },
    {
        id: 1,
        email:"abc@gmail.com"
    },
    {
        id: 1,
        email:"abc@gmail.com"
    },
]

users[1].email
console.log(tinderUser);

console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
// console.log(Object.bind(tinderUser));

console.log(tinderUser.hasOwnProperty('isLoggedIn'));

// Lecture No. 17 Objects Destructuring.

const course = {
    coursename: "Js in Hindi",
    price:"999",
    courseInstructor: "Mayur"
}

// course.courceInstructor

const{courseInstructor:instructor} = course
console.log(instructor);


// {
//     "name": "Mayur",
//     "coursename":"Js in hindi",
//     "price":"false"
// };

[
    {},
    {},
    {}
]