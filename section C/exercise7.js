// Original array
let dataPoints = [42, 10, 500, 2, 77];

// Sort in ascending order
let ascending = [...dataPoints].sort((a, b) => a - b);
console.log("Ascending order:", ascending);

// Sort in descending order
let descending = [...dataPoints].sort((a, b) => b - a);
console.log("Descending order:", descending);

// Reverse the original (unsorted) array
let reversed = [...dataPoints].reverse();
console.log("Reversed original array:", reversed);