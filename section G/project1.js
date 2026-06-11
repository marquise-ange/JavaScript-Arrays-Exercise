// Array of students
let students = [
    { name: "A", score: 85 },
    { name: "B", score: 45 },
    { name: "C", score: 92 },
    { name: "D", score: 68 }
];

// 1. Filter students who passed (score >= 70)
let passedStudents = students.filter(student => student.score >= 70);

console.log("Passed Students:", passedStudents);

// 2. Calculate average score using reduce()
let totalScore = students.reduce((sum, student) => sum + student.score, 0);
let averageScore = totalScore / students.length;

console.log("Average Score:", averageScore);

// 3. Find top scorer using reduce()
let topScorer = students.reduce((top, student) => {
    return student.score > top.score ? student : top;
});

console.log("Top Scorer:", topScorer);