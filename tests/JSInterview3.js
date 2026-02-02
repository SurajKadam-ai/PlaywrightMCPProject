// Array example and operations

// Defining an array
let fruits = ['Apple', 'Banana', 'Cherry'];

//Access elements by index
console.log(fruits[0]); //output: Apple
console.log(fruits[2]); //output: Cherry

//Add an element to the end of the array
fruits.push('Date');
console.log(fruits); //output: ['Apple', 'Banana', 'Cherry', 'Date']

//Remove the last element from the array
let lastFruit = fruits.pop();
console.log(lastFruit); //output: Date
console.log(fruits); //output: ['Apple', 'Banana', 'Cherry']

//Add an element to the beginning of the array
fruits.unshift('Apricot');
console.log(fruits); //output: ['Apricot', 'Apple', 'Banana', 'Cherry']

//remove the first element from the array
let firstFruit = fruits.shift();
console.log(firstFruit); //output: Apricot
console.log(fruits); //output: ['Apple', 'Banana', 'Cherry']

//Find the index of an element
let index = fruits.indexOf('Banana');
console.log(index); //output: 1

//Remove an element by index
fruits.splice(index, 1);   // Removes 1 element at index 1
console.log(fruits); //output: ['Apple', 'Cherry']

// Iterate over the array
fruits.forEach(function (fruit, idx) {
    console.log(idx + ': ' + fruit);
});
//output:
//0: Apple
//1: Cherry