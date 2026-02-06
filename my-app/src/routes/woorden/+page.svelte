<script>
  import { Wordlist, Wordlist2 } from '$lib/data/words.js';

  let resultaat = "";

  function makeword() {
    const woord1 = Wordlist[Math.floor(Math.random() * Wordlist.length)];
    const woord2 = Wordlist2[Math.floor(Math.random() * Wordlist2.length)];
    const nummer = Math.floor(Math.random() * 90) + 10;

    resultaat = woord1 + woord2 + nummer;
  }

</script>

<div data-page =  "woorden">
<h1 class="title">wordlist</h1>


<p>{resultaat}</p>


<button on:click={makeword}>maak woord</button>
</div>
<style src="./style.css"></style>

