// Game state
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let gameStatus = '';

// DOM elements
const cells = document.querySelectorAll('.cell');
const currentPlayerElement = document.getElementById('currentPlayer');
const gameStatusElement = document.getElementById('gameStatus');
const resetBtn = document.getElementById('resetBtn');

// Winning combinations
const winningConditions = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal top-left to bottom-right
    [2, 4, 6]  // diagonal top-right to bottom-left
];

// Initialize game
function initGame() {
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    resetBtn.addEventListener('click', resetGame);
    updateDisplay();
}

// Handle cell click
function handleCellClick(index) {
    if (board[index] !== '' || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;
    cells[index].classList.add(currentPlayer.toLowerCase());
    
    checkResult();
    
    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateDisplay();
    }
}

// Check for win or draw
function checkResult() {
    let roundWon = false;
    let winner = '';

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            winner = board[a];
            break;
        }
    }

    if (roundWon) {
        gameStatus = `Player ${winner} wins! 🎉`;
        gameActive = false;
        gameStatusElement.textContent = gameStatus;
        gameStatusElement.style.color = '#27ae60';
        disableAllCells();
        return;
    }

    // Check for draw
    if (!board.includes('')) {
        gameStatus = "It's a draw! 🤝";
        gameActive = false;
        gameStatusElement.textContent = gameStatus;
        gameStatusElement.style.color = '#f39c12';
        return;
    }
}

// Update display
function updateDisplay() {
    currentPlayerElement.textContent = currentPlayer;
    if (gameActive) {
        gameStatusElement.textContent = '';
    }
}

// Disable all cells
function disableAllCells() {
    cells.forEach(cell => {
        cell.classList.add('disabled');
    });
}

// Reset game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    gameStatus = '';
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'disabled');
    });
    
    updateDisplay();
}

// Start the game
initGame();

