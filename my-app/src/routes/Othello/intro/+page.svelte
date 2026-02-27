<script>
    import { goto } from "$app/navigation";

    let currentSlide = 0;

    const slides = [
        {
            title: "Welkom bij Othello",
            text: "Othello wordt gespeeld op een 8x8 bord."
        },
        {
            title: "Hoe speel je?",
            text: "Je mag alleen zetten als je minimaal één steen van de tegenstander insluit."
        },
        {
            title: "Wat is het doel?",
            text: "Probeer aan het einde van het spel de meeste stenen van jouw kleur te hebben."
        },
        {
            title: "Klaar om te spelen?",
            text: "Klik hieronder om het spel te starten!"
        }
    ];

    function nextSlide() {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
        }
    }

    function startGame() {
        goto("/Othello/play");
    }
</script>

<h1 class="main-title">Othello</h1>

<div class="slider">

    <div 
        class="slides"
        style="transform: translateX(-{currentSlide * 100}%);"
    >
        {#each slides as slide}
            <div class="slide">
                <h2>{slide.title}</h2>
                <p>{slide.text}</p>
            </div>
        {/each}
    </div>

</div>

<div class="controls">
    {#if currentSlide > 0}
        <button on:click={prevSlide}>Vorige</button>
    {/if}

    {#if currentSlide < slides.length - 1}
        <button on:click={nextSlide}>Volgende</button>
    {:else}
        <button on:click={startGame}>Start spel</button>
    {/if}
</div>

<style>
.main-title {
    font-size: 3rem;
    font-weight: bold;
}

.slider {
    width: 500px;
    overflow: hidden;
}

.slides {
    display: flex;
    transition: transform 0.5s ease-in-out;
}

.slide {
    min-width: 100%;
    padding: 30px;
    box-sizing: border-box;
}

.slide h2 {
    font-size: 2rem;
    margin-bottom: 20px;
}

.slide p {
    font-size: 1.3rem;
}

.controls {
    margin-top: 20px;
    display: flex;
    gap: 20px;
}
</style>