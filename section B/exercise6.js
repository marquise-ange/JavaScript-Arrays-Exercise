// Array of ages
let userAges = [18, 24, 33, 16, 40];

// Check if at least one user is under 18
let hasMinor = userAges.some(age => age < 18);

console.log("At least one user is under 18:", hasMinor);

// Check if all users are 18 or older
let allAdults = userAges.every(age => age >= 18);

console.log("All users are 18 or older:", allAdults);

// Check if any age is a multiple of 5
let hasMultipleOfFive = userAges.some(age => age % 5 === 0);

console.log("Any age is a multiple of 5:", hasMultipleOfFive);
