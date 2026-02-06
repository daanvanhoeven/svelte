<script>
    import { createEventDispatcher } from 'svelte';

    // cells: 0 = leeg, 1 = X, 2 = O
    /** @type {number[]} */
    export let cells = [];

    const dispatch = createEventDispatcher();

    // stuur index naar de pagina
    /**
     * @param {number} index
     * @returns {void}
     */
    function handleClick(index) {
        dispatch('cellclick', { index });
    }
</script>

<div data-component="grid">
    {#each cells as cell, index}
        <div
            class="cell"
            data-value={cell}
            tabindex="0"
            on:click={() => handleClick(index)}
            on:keydown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleClick(index);
                }
            }}
        ></div>
    {/each}
</div>

<style src="./style.css"></style> 

