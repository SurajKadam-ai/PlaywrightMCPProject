//null concept in JavaScript
let emptyValue = null;
console.log("The value of emptyValue is:", emptyValue); // Output: The value of emptyValue is: null

//typeof null
console.log("The type of emptyValue is:", typeof emptyValue); // Output: The type of emptyValue is: object

//Checking null in conditional statements
if (emptyValue === null) {
    console.log("emptyValue is null"); // Output: emptyValue is null
} else {
    console.log("emptyValue is not null");
}

//Using null in functions
function checkNull(value) {
    if (value === null) {
        console.log("The value is null");
    } else {
        console.log("The value is not null");
    }
}
checkNull(emptyValue); // Output: The value is null

//null in arrays
let arrayWithNull = [1, 2, null, 4];
console.log("Array with null:", arrayWithNull); // Output: Array with null: [ 1, 2, null, 4 ]

//null in objects
let objectWithNull = {
    name: "John",
    age: null
};
console.log("Object with null:", objectWithNull); // Output: Object with null: { name: 'John', age: null }

//null vs undefined
let undefinedValue;
console.log("The value of undefinedValue is:", undefinedValue); // Output: The value of undefinedValue is: undefined

if (undefinedValue === null) {
    console.log("undefinedValue is null");
} else {
    console.log("undefinedValue is not null"); // Output: undefinedValue is not null
}

//Setting a variable to null
let anotherValue = 5;
console.log("Before setting to null, anotherValue:", anotherValue); // Output: Before setting to null, anotherValue: 5
anotherValue = null;
console.log("After setting to null, anotherValue:", anotherValue); // Output: After setting to null, anotherValue: null

//null in JSON
let jsonString = '{"name": "Alice", "age": null}';
let jsonObject = JSON.parse(jsonString);
console.log("Parsed JSON object:", jsonObject); // Output: Parsed JSON object: { name: 'Alice', age: null }
console.log("Age in JSON object:", jsonObject.age); // Output: Age in JSON object: null

//null in comparisons
console.log("Is null equal to undefined?", null == undefined); // Output: Is null equal to undefined? true
console.log("Is null strictly equal to undefined?", null === undefined); // Output: Is null strictly equal to undefined? false

//null in arithmetic operations
console.log("null + 5:", null + 5); // Output: null + 5: 5
console.log("null * 2:", null * 2); // Output: null * 2: 0
console.log("null - 3:", null - 3); // Output: null - 3: -3
console.log("null / 2:", null / 2); // Output: null / 2: 0

//null in logical operations
console.log("null || 'default':", null || 'default'); // Output: null || 'default': default
console.log("null && 'value':", null && 'value'); // Output: null && 'value': null

//null in loops
let count = 0;
while (count < 3) {
    console.log("Count is:", count);
    count++;
}

// Output:
// Count is: 0
// Count is: 1
// Count is: 2
//null in try-catch-finally
try {
    let result = null;
    if (result === null) {
        throw new Error("Result is null");
    }
} catch (error) {
    console.log("Caught an error:", error.message); // Output: Caught an error: Result is null
} finally {
    console.log("Finally block executed"); // Output: Finally block executed
}
//null in functions with default parameters
function greet(name = null) {
    if (name === null) {
        console.log("Hello, Guest!");
    } else {
        console.log("Hello, " + name + "!");
    }
}
greet(); // Output: Hello, Guest!
greet("Alice"); // Output: Hello, Alice!

//null in class properties
class Car {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
        this.owner = null; // Owner is initially null
    }
    getCarDetails() {
        return `${this.brand} ${this.model}, Owner: ${this.owner}`;
    }
}

let myCar = new Car("Toyota", "Corolla");
console.log(myCar.getCarDetails()); // Output: Toyota Corolla, Owner: null

myCar.owner = "Bob";
console.log(myCar.getCarDetails()); // Output: Toyota Corolla, Owner: Bob

// Exporting Car class for use in other files
module.exports = Car;
//Define the parent class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    // Method to get person's details
    getDetails() {
        return `${this.name}, Age: ${this.age}`;
    }
}

// Export the Person class for use in other files
module.exports = Person;