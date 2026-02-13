/**
 * Maakt een leeg 6x7 bord
 * @returns {number[][]}
 */
export function createBoard() {
    const board = [];

    for (let row = 0; row < 6; row++) {
        const currentRow = [];
        for (let col = 0; col < 7; col++) {
            currentRow.push(0);
        }
        board.push(currentRow);
    }

    return board;
}

/**
 * Laat een steen vallen in een kolom
 * @param {number[][]} board
 * @param {number} column
 * @param {number} player
 * @returns {boolean}
 */
export function dropDisc(board, column, player) {
    for (let row = 5; row >= 0; row--) {
        if (board[row][column] === 0) {
            board[row][column] = player;
            return true;
        }
    }
    return false;
}

/**
 * Controleert of de speler gewonnen heeft
 * @param {number[][]} board
 * @param {number} player
 * @returns {boolean}
 */
export function checkWin(board, player) {
    return (
        checkRows(board, player) ||
        checkColumns(board, player) ||
        checkDiagonals(board, player)
    );
}

function checkRows(board, player) {
    for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 4; col++) {
            if (
                board[row][col] === player &&
                board[row][col + 1] === player &&
                board[row][col + 2] === player &&
                board[row][col + 3] === player
            ) {
                return true;
            }
        }
    }
    return false;
}

function checkColumns(board, player) {
    for (let col = 0; col < 7; col++) {
        for (let row = 0; row < 3; row++) {
            if (
                board[row][col] === player &&
                board[row + 1][col] === player &&
                board[row + 2][col] === player &&
                board[row + 3][col] === player
            ) {
                return true;
            }
        }
    }
    return false;
}

function checkDiagonals(board, player) {
    // ↘
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
            if (
                board[row][col] === player &&
                board[row + 1][col + 1] === player &&
                board[row + 2][col + 2] === player &&
                board[row + 3][col + 3] === player
            ) {
                return true;
            }
        }
    }

    // ↗
    for (let row = 3; row < 6; row++) {
        for (let col = 0; col < 4; col++) {
            if (
                board[row][col] === player &&
                board[row - 1][col + 1] === player &&
                board[row - 2][col + 2] === player &&
                board[row - 3][col + 3] === player
            ) {
                return true;
            }
        }
    }

    return false;
}
