// Array of test scores
let testScores = [45, 78, 92, 30, 65, 88];

// 1. Filter passing scores (>= 70)
let passingScores = testScores.filter(score => score >= 70);

console.log("Passing Scores:", passingScores);

// 2. Calculate average using reduce()
let total = testScores.reduce((sum, score) => sum + score, 0);
let average = total / testScores.length;

console.log("Average Score:", average);

// 3. Filter scores below average
let belowAverage = testScores.filter(score => score < average);

console.log("Below Average Scores:", belowAverage);