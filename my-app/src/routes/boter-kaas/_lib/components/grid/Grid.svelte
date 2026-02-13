<script>
    // Functie die de parent meegeeft
    // Wordt aangeroepen als er op een cel geklikt wordt
    /** @type {(index: number) => void} */
    export let onCellClick;

    /** @type {number[]} */
    export let cells = [];
</script>

<div data-component="grid">
    {#each cells as cell, index}
        <div
            class="cell"
            data-value={cell}
            tabindex="0"
            on:click={() => onCellClick(index)}
            on:keydown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onCellClick(index);
                }
            }}
        ></div>
    {/each}
</div>


<style src="./style.css"></style> 

    