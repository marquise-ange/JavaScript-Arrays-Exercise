// 1. Board Setup (3x3 empty grid)
let board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
];

// 2. Place Moves
board[0][0] = "X";
board[1][1] = "O";

// Print board
console.log("Board:");
console.log(board);

// ------------------------------
// 3. Win Checking Function
// ------------------------------
function checkWin(board, player) {

    // Check rows
    for (let i = 0; i < 3; i++) {
        if (
            board[i][0] === player &&
            board[i][1] === player &&
            board[i][2] === player
        ) {
            return true;
        }
    }

    // Check columns
    for (let j = 0; j < 3; j++) {
        if (
            board[0][j] === player &&
            board[1][j] === player &&
            board[2][j] === player
        ) {
            return true;
        }
    }

    // Check main diagonal (top-left → bottom-right)
    if (
        board[0][0] === player &&
        board[1][1] === player &&
        board[2][2] === player
    ) {
        return true;
    }

    // Check anti-diagonal (top-right → bottom-left)
    if (
        board[0][2] === player &&
        board[1][1] === player &&
        board[2][0] === player
    ) {
        return true;
    }

    return false;
}

// ------------------------------
// 4. Test the function
// ------------------------------
console.log("X wins?", checkWin(board, "X"));
console.log("O wins?", checkWin(board, "O"));