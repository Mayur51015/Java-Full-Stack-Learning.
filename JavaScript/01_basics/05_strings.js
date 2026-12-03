const name = "Mayur"
const repoCount = 60

// console.log(name +" "+ repoCount +" "+ "Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('Mavi-Vaibhavi');

console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);

console.log(gameName.charAt(2));
console.log(gameName.indexOf('v'));

const newString = gameName.substring(0 , 13);
console.log(newString);

const anotherString = gameName.slice(-8 , 13);
console.log(anotherString);

const newStringOne = "  Mayur-vaibhvai ";
console.log(newStringOne.trim());

const url= "https://mayur.com/Form.html";
console.log(url.replace("https", "http"));

console.log(url.includes("mayur"));  
console.log(url.includes("Vaibhavi"));

console.log(gameName.split('_'))