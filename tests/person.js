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