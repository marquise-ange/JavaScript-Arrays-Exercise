// Original array with nested object
let company = [
    { name: "A", details: { city: "NY" } }
];

// ----------------------------
// 1. SHALLOW COPY
// ----------------------------
let shallowCopy = [...company];

// Modify nested property
shallowCopy[0].details.city = "London";

console.log("Original (after shallow change):", company);
console.log("Shallow Copy:", shallowCopy);

// ----------------------------
// 2. DEEP COPY
// ----------------------------
let deepCopy = JSON.parse(JSON.stringify(company));

// Modify nested property
deepCopy[0].details.city = "Tokyo";

console.log("Original (after deep copy change):", company);
console.log("Deep Copy:", deepCopy);