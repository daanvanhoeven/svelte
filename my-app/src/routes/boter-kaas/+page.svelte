<script>
    // UI-component voor het speelveld

    import Grid from './_lib/components/grid/Grid.svelte';
    import { checkWin } from './_lib/components/grid/gamelogic.js';


    // =====================
    // SPELSTATUS
    // =====================

    // 0 = leeg, 1 = X, 2 = O
    /** @type {number[]} */
    let cells = [0,0,0, 0,0,0, 0,0,0];

    // Huidige speler (1 = X, 2 = O)
    /** @type {number} */
    let currentPlayer = 1;

    // Winnaar (null = niemand)
    /** @type {number|null} */
    let winner = null;

    // Gelijkspel?
    /** @type {boolean} */
    let draw = false;

    // =====================
    // EVENT HANDLER
    // =====================

    /**
     * Wordt aangeroepen wanneer een cel wordt aangeklikt
     * @param {number} index
     */
    function handleCellClick(index) {
        // Stop als het spel al voorbij is
        // of als de cel al bezet is
        if (winner || cells[index] !== 0) return;

        // Maak een nieuwe array (voor Svelte reactiviteit)
        cells = [...cells];

        // Zet huidige speler in de cel
        cells[index] = currentPlayer;

        // Check of deze speler gewonnen heeft
        if (checkWin(cells, currentPlayer)) {
            winner = currentPlayer;
            return;
        }

        // Check gelijkspel
        let hasEmptyCell = false;
        for (let i = 0; i < cells.length; i++) {
            if (cells[i] === 0) {
                hasEmptyCell = true;
                break;
            }
        }

        if (!hasEmptyCell) {
            draw = true;
            return;
        }

        // Wissel speler (1 ↔ 2)
        currentPlayer = currentPlayer === 1 ? 2 : 1;
    }

    // =====================
    // RESET
    // =====================

    function reset() {
        cells = [0,0,0, 0,0,0, 0,0,0];
        currentPlayer = 1;
        winner = null;
        draw = false;
    }
</script>

<div data-page="boter-kaas">
    <h1>Boter, Kaas en Eieren</h1>

    <p>
        {#if winner}
            Speler {winner === 1 ? 'X' : 'O'} wint!
        {:else if draw}
            Gelijkspel!
        {:else}
            Huidige speler: {currentPlayer === 1 ? 'X' : 'O'}
        {/if}
    </p>

    <!-- Grid krijgt cells en een click-handler -->
    <Grid {cells} onCellClick={handleCellClick} />

    <div style="margin-top: 12px">
        <button on:click={reset}>Reset</button>
    </div>
</div>

<style src="./style.css"></style>
