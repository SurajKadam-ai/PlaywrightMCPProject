//Import the Person class from the main codebase
const Person = require('../tests/person.js');
//Define the Student class that extends Person
class Student extends Person {
    constructor(name, age, garde) {
        //Call the parent class constructor using super
        super(name, age); // Call the parent class constructor
        this.garde = garde;
    }

    // Method to get student's details
    getStudentDetails() {
        //call the parent method using super
        const parentDetails = super.getDetails();
        return `${parentDetails}, Grade: ${this.garde}`;
    }
}

// Export the Student class for use in other files
module.exports = Student;