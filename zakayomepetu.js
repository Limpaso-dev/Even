// Checks if a number is even
function isEven(num) {
    // The module operator (%) returns the remainder of num divided by 2.
    // If the remainder is 0, num is even; otherwise, it's odd.
    return num % 2 === 0;
}

// Test cases to demonstrate the function's behavior
console.log(isEven(4));    // true: 4 is even (4 % 2 = 0)
console.log(isEven(7));    // false: 7 is odd (7 % 2 = 1)
console.log(isEven(-2));   // true: -2 is even (-2 % 2 = 0)