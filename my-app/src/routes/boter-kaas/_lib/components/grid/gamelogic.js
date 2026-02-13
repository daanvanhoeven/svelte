/**
 * Checkt of een speler een winnende rij heeft
 * @param {number[]} board
 * @param {number} player
 * @returns {boolean}
 */
export function checkWinRows(board, player) {
    for (let row = 0; row < 3; row++) {
        const i = row * 3;
        if (
            board[i] === player &&
            board[i + 1] === player &&
            board[i + 2] === player
        ) {
            return true;
        }
    }
    return false;
}

/**
 * Checkt of een speler een winnende kolom heeft
 */
export function checkWinCols(board, player) {
    for (let col = 0; col < 3; col++) {
        if (
            board[col] === player &&
            board[col + 3] === player &&
            board[col + 6] === player
        ) {
            return true;
        }
    }
    return false;
}

/**
 * Checkt diagonale wincondities
 */
export function checkWinDiagonals(board, player) {
    if (
        board[0] === player &&
        board[4] === player &&
        board[8] === player
    ) {
        return true;
    }

    if (
        board[2] === player &&
        board[4] === player &&
        board[6] === player
    ) {
        return true;
    }

    return false;
}

/**
 * Algemene win-check
 */
export function checkWin(board, player) {
    return (
        checkWinRows(board, player) ||
        checkWinCols(board, player) ||
        checkWinDiagonals(board, player)
    );
}
