// Create variables for name, age, and salary. Print their values and data types.
let name = "yara"
console.log("name =",name)
console.log(typeof name) 
let age = 20 
console.log("age = ",age)
console.log(typeof age)
let salary = 10000
console.log(salary)
console.log(typeof age)

// Take two numbers as input and print their sum
const a = 10
const b = 40
const c = a+b
console.log("sum = ",c)

// Convert "123" into a number and multiply it by 2.
let str = "123"
let num = parseInt(str);
res=num*2
console.log("the no = ",num)
console.log("the num*2",res)

// Create a list/array of fruits and print the first element.
let fruits=["black berry","cherry","plum"]
console.log("the 1st element = ",fruits[0])

// Create a dictionary/object for a student and print all details.
let person = {
    name: "yara",
    age: 20,
    city: "calicut"

};
console.log(person)

// Check whether a given value is an integer or a string.
let value="string"
console.log(typeof value)

// Count the number of elements in a list/array.
console.log("Number of fruits in the list = " ,fruits.length);

// Replace an element in a list/array with a new value.
let language = ["manderin","thai","french"]
console.log(typeof language)
console.log(language)
language.push("philipino")

// Print all keys from a dictionary/object.
person = {
    name: "yara",
    age: 19,
    city: "calicut"
};
console.log(person.name)

// Print all values from a dictionary/object.
console.log("keys:",Object.keys(person));

// Print all values from a dictionary/object.
console.log("values:",Object.values(person));

