<script>
    export let board;
    export let onCellClick;
</script>

<div class="board">
    {#each board as row, rowIndex}
        {#each row as cell, colIndex}
            <div
                class="cell"
                on:click={() => onCellClick(rowIndex, colIndex)}
            >
                {#if cell === "zwart"}
                    <div class="stone zwart"></div>
                {:else if cell === "wit"}
                    <div class="stone wit"></div>
                {/if}
            </div>
        {/each}
    {/each}
</div>

<style>
.board {
    display: grid;
    grid-template-columns: repeat(8, 60px);
    grid-template-rows: repeat(8, 60px);
    gap: 4px;
    background: rgb(107, 132, 107);
  
}

.cell {
    background: darkgreen;
    display: flex;
    align-items: center;
   
   
}

.stone {
    width: 50px;
    height: 50px;
    border-radius: 50%;
}

.zwart {
    background: black;
}

.wit {
    background: white;
}
</style>
