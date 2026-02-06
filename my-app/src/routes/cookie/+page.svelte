<script>
	let count = 0;

	let auto1 = 0;
	let auto2 = 0; 
	let auto3 = 0; 
	function clickCookie() {
		count++;
	}

	function buyAuto1() {
		if (count < 10) return;
		count -= 10;
		auto1++;
	}

	function buyAuto2() {
		if (count < 20) return;
		count -= 20;
		auto2++;
	}
	
	function buyAuto3() {
		if (count < 50) return;
		count -= 50;
		auto3++;
	}

	setInterval(() => {
		count += auto1 * 1 + auto2 * 2 + auto3 * 5;
	}, 1000);
</script>

<style>
	.info {
		max-width: 600px;
		margin: 1rem auto;
		text-align: center;
	}
	button {
		margin: 0.5rem;
	}
</style>

<div class="info">
	<h1>Cookie Clicker</h1>

	<button on:click={clickCookie}>
		 {count} cookies
	</button>

	<hr />

	<button on:click={buyAuto1} disabled={count < 10}>
		Buy Auto clicker cost 10
		(owned: {auto1})
	</button>

	<button on:click={buyAuto2} disabled={count < 20}>
			Buy Auto clicker cost 20
		(owned: {auto2})
	</button>

	
	<button on:click={buyAuto3} disabled={count < 50}>
			Buy Auto clicker cost 50
		(owned: {auto3})
	</button>
	<p>
		Cookies per second:
		<strong>{auto1 * 1 + auto2 * 2.5 + auto3 * 5}</strong>
	</p>
</div>
