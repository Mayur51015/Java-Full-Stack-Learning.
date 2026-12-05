//  Arrays:-

const myArr = [0,1,2,3,4,5,true,"Mayur"];
console.log(myArr[3]); // access the the arry element by uisng the indexing and  [] bracket .

const myHeros = ["Ironman", "Spiderman", "Thor", "Hulk"];
console.log(myHeros[0]);

const myArr2 = new Array(1,2,3,4,5); //another methoad of declearing Arrays.
console.log(myArr2[3]);

// Array methoads:-
myArr.push(6); // push methoad is used to add the element at the end of the array.
myArr.push(7);
console.log(myArr);

myArr.unshift(-1); // unshift methoad is used to add the element at the start of the array.
console.log(myArr);

myArr.pop(); // pop methoad is used to remove the last element of the array.
console.log(myArr);

myArr.shift(); // shift methoad is used to remove the first element of the array.
console.log(myArr);

console.log(myArr.includes(3)); // includes methoad is used to check the element is present in the array or not.
console.log(myArr.includes(10));

console.log(myArr.indexOf(3)); // indexOf methoad is used to find the index of the element in the array.

const newArr = myArr.join();

console.log(myArr);
console.log(newArr); // join methoad is used to convert the array into a string.

// Slice, splice:- 

console.log("A", myArr);

const myn1 = myArr.slice(1, 3); // slice methoad is used to extract a part of the array and return a new array.

console.log(myn1);

console.log("B", myn1);


const myn2 = myArr.splice(1, 3);
console.log("c",myArr);
console.log(myn2);

