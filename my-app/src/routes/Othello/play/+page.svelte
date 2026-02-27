<script>
    import Grid from "../lib/components/OthelloGrid.svelte";
    import { createBoard, makeMove, getScore, isGameOver, hasValidMove } from "../lib/utils/OthelloLogic.js";
    import { goto } from "$app/navigation";


    let board = createBoard();
    let currentPlayer = "zwart";

    function handleCellClick(row, col) {
        if (gameOver) return;

        const moved = makeMove(board, row, col, currentPlayer);


        $: if (gameOver) {
    goto(`/Othello/result?zwart=${score.zwart}&wit=${score.wit}`);
}




        if (moved) {
            board = board.map(r => [...r]);

            let nextPlayer = currentPlayer === "zwart" ? "wit" : "zwart";

            if (hasValidMove(board, nextPlayer)) {
                currentPlayer = nextPlayer;
            } else {
                if (hasValidMove(board, currentPlayer)) {
                    alert(nextPlayer + " heeft geen geldige zet en slaat over!");
                } else {
                    currentPlayer = nextPlayer;
                }
            }
        }
    }

    function resetGame() {
        board = createBoard();
        currentPlayer = "zwart";
    }

    $: score = getScore(board);
    $: gameOver = isGameOver(board);
</script>

<h1 style="font-size: 2.5rem; font-weight: bold;">
    Othello
</h1>

<p class={currentPlayer === "zwart" ? "zwart-tekst" : "wit-tekst"}>
    Beurt: {currentPlayer}
</p>

<p>Zwart: {score.zwart}</p>
<p class="wit-tekst">Wit: {score.wit}</p>

<Grid {board} onCellClick={handleCellClick} />

<button on:click={resetGame}>
    Reset spel
</button>

{#if gameOver}
    <h2>Game Over!</h2>
    
{/if}

<style>
.wit-tekst {
    color: white;
}

.zwart-tekst {
    color: black;
}
</style>