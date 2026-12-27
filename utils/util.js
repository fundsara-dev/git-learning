function add(a, b) {
    return a + b;
}

function addThenMultiply(a, b, c) {
    const sum = add(a, b);
    return sum * c;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed.");
    }
}