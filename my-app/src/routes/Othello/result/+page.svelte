<script>
    import { page } from "$app/stores";
    import { goto } from "$app/navigation";

    $: zwart = Number($page.url.searchParams.get("zwart")) || 0;
    $: wit = Number($page.url.searchParams.get("wit")) || 0;

    $: winnaar =
        zwart > wit
            ? "Zwart wint!"
            : wit > zwart
            ? "Wit wint!"
            : "Gelijkspel!";

    function playAgain() {
        goto("/Othello/play");
    }

    function backToIntro() {
        goto("/Othello/intro");
    }
</script>

<h1 class="title">Eindresultaat</h1>

<h2>{winnaar}</h2>

<p>Zwart: {zwart}</p>
<p class="wit-tekst">Wit: {wit}</p>

<div class="buttons">
    <button on:click={playAgain}>
        Speel opnieuw
    </button>

    <button on:click={backToIntro}>
        Terug naar intro
    </button>
</div>

<style>
.title {
    font-size: 2.5rem;
    font-weight: bold;
}

.wit-tekst {
    color: white;
}

.buttons {
    display: flex;
    gap: 20px;
}
</style>