// Arrays
let arr1 = ["A", "B"];
let arr2 = ["C", "D"];
let sentenceParts = ["Hello", "world", "this", "is", "great"];

// Combine arr1 and arr2 using concat()
let combinedArray = arr1.concat(arr2);
console.log("Combined Array:", combinedArray);

// Create a sentence using join(" ")
let sentence = sentenceParts.join(" ");
console.log("Sentence:", sentence);

// Extract the middle three elements using slice()
let middleElements = sentenceParts.slice(1, 4);
console.log("Middle Elements:", middleElements);