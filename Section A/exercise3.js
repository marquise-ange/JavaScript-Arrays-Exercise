// Original array
let originalScores = [90, 85, 78];

// Reference copy
let referenceCopy = originalScores;

// Modify first element
referenceCopy[0] = 100;

console.log("originalScores:", originalScores);
console.log("referenceCopy:", referenceCopy);

// Shallow copy using spread operator
let spreadCopy = [...originalScores];

// Modify last element
spreadCopy[2] = 50;

console.log("originalScores after spread copy modification:", originalScores);
console.log("spreadCopy:", spreadCopy);