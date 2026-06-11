// Create a 3x3 matrix filled with zeros
let gameBoard = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0]
];

// Set center position (row 1, column 1) to 1
gameBoard[1][1] = 1;

// Access top-right corner (row 0, column 2)
let topRight = gameBoard[0][2];

console.log("Game Board:", gameBoard);
console.log("Top-right value:", topRight);