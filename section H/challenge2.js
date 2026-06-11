// Custom reduce function
function myReduce(array, callback, initialValue) {
    let accumulator = initialValue;
    let startIndex = 0;

    // If no initial value is provided
    if (accumulator === undefined) {
        accumulator = array[0];
        startIndex = 1;
    }

    // Loop through array
    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }

    return accumulator;
}

// Test array
let numbers = [1, 2, 3, 4, 5];

// Use myReduce to calculate sum
let sum = myReduce(numbers, (acc, value) => acc + value, 0);

console.log("Sum using myReduce:", sum);