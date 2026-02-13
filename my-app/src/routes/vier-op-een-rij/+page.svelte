<script>
    import Grid from './lib/components/Grid.svelte';
    import { createBoard, dropDisc, checkWin } from './lib/utils/connectFourLogic';
let board = createBoard();

    /** @type {"rood" | "geel"} */
    let currentPlayer = "rood";

    /** @type {"rood" | "geel" | null} */
    let winner = null;

    /**
     * @param {number} column
     */
    function handleColumnClick(column) {

        if (winner !== null) return;

   
        const placed = dropDisc(board, column, currentPlayer);
        if (!placed) return;

        board = board.map(row => [...row]);

     
        if (checkWin(board, currentPlayer)) {
            winner = currentPlayer;
            return;
        }

      
        currentPlayer = currentPlayer === "rood" ? "geel" : "rood";
    }

    function resetGame() {
        board = createBoard();
        currentPlayer = "rood";
        winner = null;
    }
</script>

<div class="flex flex-col items-center gap-4 p-6">
    <h1 class="text-2xl font-bold">Vier op een rij</h1>

    {#if winner}
        <p class="text-lg font-semibold">
             {winner} heeft gewonnen!
        </p>
    {:else}
        <p>
             {currentPlayer} is aan de beurt
        </p>
    {/if}

    <Grid {board} onColumnClick={handleColumnClick} />

    <button
        on:click={resetGame}
        class="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
        Opnieuw spelen
    </button>
</div>