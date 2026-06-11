// 3x3 matrix (from Exercise 15)
let gameBoard = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];

// Variable to store sum
let sum = 0;

// Nested loops to iterate through matrix
for (let i = 0; i < gameBoard.length; i++) {
    for (let j = 0; j < gameBoard[i].length; j++) {
        console.log("Value:", gameBoard[i][j]);
        sum += gameBoard[i][j];
    }
}

console.log("Total Sum:", sum);