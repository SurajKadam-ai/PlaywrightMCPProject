//Import the student class for testing
const Student = require('../tests/student.js');

//Create an object of the Student class
const student = new Student('Alice', 20, 'A');

//Call the method to get student details
console.log(student.getStudentDetails()); // Output: Alice, Age: 20, Grade: A