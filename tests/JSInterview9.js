//double equality operator (==) performs type coercion, which means it converts the operands to the same type before making the comparison. This can lead to unexpected results, as it may consider different types as equal. For example:
console.log(0 == false); // Output: true
console.log('' == false); // Output: true
console.log(null == undefined); // Output: true
//triple equality operator (===) does not perform type coercion. It checks both the value and the type of the operands. If the types are different, it returns false without attempting to convert them. For example:
console.log(0 === false); // Output: false
console.log('' === false); // Output: false
console.log(null === undefined); // Output: false
//In summary, use the triple equality operator (===) when you want to ensure that both the value and type are the same, and use the double equality operator (==) when you want to allow for type coercion in comparisons.  

//Creating JavaScript array objects of students with their names and scores
let students = [
    { name: "Alice", score: 85 },
    { name: "Bob", score: 92 },
    { name: "Charlie", score: 78 },
    { name: "David", score: 90 },
    { name: "Eve", score: 35 },
    { name: "Frank", score: 40 },
    { name: "Grace", score: 28 },
    { name: "Heidi", score: 45 }
];

//filter the students who score more than 36
let highScoringStudents = students.filter(student => student.score > 36);
console.log("Students with scores greater than 36:", highScoringStudents);

//Update the students who score more than 36 to pass and update name to uppercase
let updatedStudents = highScoringStudents.map(student => {
    return {
        name: student.name.toUpperCase(),
        score: student.score,
        status: "Pass"
    };
});
console.log("Updated students:", updatedStudents);

//Total score of passing students
let totalScore = updatedStudents.reduce((total, student) => total + student.score, 0);
console.log("Total score of passing students:", totalScore);
