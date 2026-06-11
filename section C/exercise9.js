// Nested array
let nestedList = [1, [2, 3], [4, [5, 6]], 7];

// Flatten one level (default depth = 1)
let flattenedOnce = nestedList.flat();
console.log("Flattened Once:", flattenedOnce);

// Completely flatten the array
let fullyFlattened = nestedList.flat(Infinity);
console.log("Fully Flattened:", fullyFlattened);