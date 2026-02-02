// 'var' is function-scoped or globally-scoped and can be redeclared and updated.

function varExample() {
    var x = 10;
    if (true) {
        var x = 20; // same variable
        console.log(x); // 20
    }
    console.log(x); // 20
}

//varExample();

// 'let' is block-scoped and can be updated but not redeclared in the same scope.
function letExample() {
    let y = 10;
    if (true) {
        let y = 20; // different variable
        console.log(y); // 20
        z = 30; // This 'z' is not declared with var, let, or const, so it becomes a global variable.
    }
    console.log(z); // 30
    console.log(y); // 10
}

letExample();

// 'const' is block-scoped and cannot be updated or redeclared.
function constExample() {
    const z = 10;
    console.log(z); // 10
    // z = 20; // Uncaught TypeError: Assignment to constant variable.
}
//constExample();
