<script>
    export let board;
    export let onColumnClick;
</script>

<div class="grid grid-cols-7 gap-2 bg-blue-800 p-4 rounded">
    {#each board as row}
        {#each row as cell, col}
            <button
                class="h-14 w-14 rounded-full bg-white flex items-center justify-center"
                on:click={() => onColumnClick(col)}
            >
                {#if cell === "rood"}
                    <div class="w-10 h-10 bg-red-500 rounded-full animate-drop"></div>
                {:else if cell === "geel"}
                    <div class="w-10 h-10 bg-yellow-400 rounded-full animate-drop"></div>
                {/if}
            </button>
        {/each}
    {/each}
</div>

<style>
    @keyframes drop {
        from {
            transform: translateY(-200px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    .animate-drop {
        animation: drop 0.2s ease-out;
    }
</style>
