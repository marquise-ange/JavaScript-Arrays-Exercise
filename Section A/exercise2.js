// Start with the array
let inventory = [10, 20, 30];

console.log("Initial array:", inventory);

// Add 40 to the end
inventory.push(40);
console.log("After push(40):", inventory);

// Remove the last element
inventory.pop();
console.log("After pop():", inventory);

// Add 0 to the beginning
inventory.unshift(0);
console.log("After unshift(0):", inventory);

// Remove the first element
inventory.shift();
console.log("After shift():", inventory);

// Remove 20 and insert 25 and 35 in its place
inventory.splice(1, 1, 25, 35);
console.log("After splice():", inventory);