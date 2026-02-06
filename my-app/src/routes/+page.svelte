<h1>wordlist</h1>

<script>
  import { Wordlist, Wordlist2 } from '$lib/data/words.js';

  /**
   * The generated result (word + word + number)
   * @type {string}
   */
  let result = "";

  /**
   * Generates a combined word with a two-digit number.
   *
   * - Picks a random word from Wordlist
   * - Picks a random word from Wordlist2
   * - Generates a random two-digit integer (10–99)
   *
   * @returns {void}
   */
  function makeWord() {
    /**
     * Random index for Wordlist
     * @type {number} integer
     */
    const index1 = Math.floor(Math.random() * Wordlist.length);

    /**
     * Random index for Wordlist2
     * @type {number} integer
     */
    const index2 = Math.floor(Math.random() * Wordlist2.length);

    /**
     * Random two-digit integer between 10 and 99
     * @type {number} integer
     */
    const number = Math.floor(Math.random() * 90) + 10;

    const word1 = Wordlist[index1];
    const word2 = Wordlist2[index2];

    result = word1 + word2 + number;
  }
</script>

<p>{result}</p>

<button on:click={makeWord}>make word</button>
