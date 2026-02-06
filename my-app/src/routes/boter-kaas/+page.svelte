<script>
    import Grid from './_lib/components/grid/Grid.svelte';

    // 0 = leeg, 1 = X, 2 = O
  
    let cells = [0,0,0, 0,0,0, 0,0,0];

    let currentPlayer = 1; 

    let winner = null;
   
    let draw = false;

    // iemand klikt op een vak
  
    function handleCellClick(event) {
        const idx = event.detail.index;
        if (winner || cells[idx] !== 0) return;
        cells = [...cells];
        cells[idx] = currentPlayer;
        if (checkWin(cells, currentPlayer)) {
            winner = currentPlayer;
        } else if (cells.every(c => c !== 0)) {
            draw = true;
        } else {
            currentPlayer = 3 - currentPlayer;
        }
    }

    // check winlijnen
    /**
     * @param {number[]} board
     * @param {number} player
     * @returns {boolean}
     */
    function checkWin(board, player) {
        const wins = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        return wins.some(line => line.every(i => board[i] === player));
    }

    // reset het spel
    /** @returns {void} */
    function reset() {
        cells = [0,0,0, 0,0,0, 0,0,0];
        currentPlayer = 1;
        winner = null;
        draw = false;
    }
</script>  


<div data-page="boter-kaas">
  <h1> Boter, Kaas en Eieren </h1>
  <p>
    {#if winner}
      Speler {winner === 1 ? 'X' : 'O'} wint! 
    {:else if draw}
      Gelijkspel! 
    {:else}
      Huidige speler: {currentPlayer === 1 ? 'X' : 'O'}
    {/if}
  </p>

  <Grid {cells} on:cellclick={handleCellClick} />

  <div style="margin-top:12px">
    <button on:click={reset}>Reset</button>
  </div>
</div>

<style src="./style.css"></style>   