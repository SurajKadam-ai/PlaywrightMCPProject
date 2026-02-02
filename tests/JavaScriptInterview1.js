const person = {
    name: "Alice",
    age: 30,
    greet: function () {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}

console.log(person.greet());

// Expected output: "Hello, my name is Alice and I am 30 years old."

function sayHello() {
    return "Hello, World!";
}

const HelloMessage = sayHello();
console.log(HelloMessage);

const greet = function () {
    return "This is an anonymous function.";
}
console.log(greet);

