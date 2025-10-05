const cells = document.querySelectorAll('.cell');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restart');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameOver = false;

const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWin() {
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            isGameOver = true;
            message.textContent = `Player ${currentPlayer} wins!`;
            return;
        }
    }

    if (!board.includes("")) {
        isGameOver = true;
        message.textContent = "It's a draw!";
    }
}

function handleClick(e) {
    const index = e.target.dataset.index;

    if (board[index] !== "" || isGameOver) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    checkWin();

    if (!isGameOver) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        message.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
    isGameOver = false;
    message.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

// Initial message
message.textContent = `Player ${currentPlayer}'s turn`;
