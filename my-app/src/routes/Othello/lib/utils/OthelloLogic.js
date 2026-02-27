
const directions = [
    [-1, 0],  // omhoog
    [1, 0],   // omlaag
    [0, -1],  // links
    [0, 1],   // rechts
    [-1, -1], // linksboven
    [-1, 1],  // rechtsboven
    [1, -1],  // linksonder
    [1, 1]    // rechtsonder
];


export function createBoard() {
    const board = [];

    for (let row = 0; row < 8; row++) {
        const currentRow = [];
        for (let col = 0; col < 8; col++) {
            currentRow.push(null);
        }
        board.push(currentRow);
    }


    board[3][3] = "wit";
    board[3][4] = "zwart";
    board[4][3] = "zwart";
    board[4][4] = "wit";

    return board;
}


export function isValidMove(board, row, col, player) {
    if (board[row][col] !== null) return false;

    const opponent = player === "zwart" ? "wit" : "zwart";

    for (let i = 0; i < directions.length; i++) {
        const dx = directions[i][0];
        const dy = directions[i][1];

        let r = row + dx;
        let c = col + dy;
        let foundOpponent = false;

        while (
            r >= 0 && r < 8 &&
            c >= 0 && c < 8 &&
            board[r][c] === opponent
        ) {
            foundOpponent = true;
            r += dx;
            c += dy;
        }

        if (
            foundOpponent &&
            r >= 0 && r < 8 &&
            c >= 0 && c < 8 &&
            board[r][c] === player
        ) {
            return true;
        }
    }

    return false;
}


export function makeMove(board, row, col, player) {
    if (!isValidMove(board, row, col, player)) return false;

    const opponent = player === "zwart" ? "wit" : "zwart";
    board[row][col] = player;

    for (let i = 0; i < directions.length; i++) {
        const dx = directions[i][0];
        const dy = directions[i][1];

        let r = row + dx;
        let c = col + dy;
        const stonesToFlip = [];

        while (
            r >= 0 && r < 8 &&
            c >= 0 && c < 8 &&
            board[r][c] === opponent
        ) {
            stonesToFlip.push([r, c]);
            r += dx;
            c += dy;
        }

        if (
            stonesToFlip.length > 0 &&
            r >= 0 && r < 8 &&
            c >= 0 && c < 8 &&
            board[r][c] === player
        ) {
            for (let j = 0; j < stonesToFlip.length; j++) {
                const flipRow = stonesToFlip[j][0];
                const flipCol = stonesToFlip[j][1];
                board[flipRow][flipCol] = player;
            }
        }
    }

    return true;
}


export function getScore(board) {
    let zwart = 0;
    let wit = 0;

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            if (board[row][col] === "zwart") {
                zwart++;
            } else if (board[row][col] === "wit") {
                wit++;
            }
        }
    }

    return { zwart, wit };
}

export function hasValidMove(board, player) {
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            if (isValidMove(board, row, col, player)) {
                return true;
            }
        }
    }
    return false;
}

export function isGameOver(board) {
    const zwartHeeftZet = hasValidMove(board, "zwart");
    const witHeeftZet = hasValidMove(board, "wit");

    return !zwartHeeftZet && !witHeeftZet;
}