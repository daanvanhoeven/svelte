import { sveltePreprocess } from 'svelte-preprocess';

 import adapter from '@sveltejs/adapter-auto';
//import adapter from '@sveltejs/adapter-node';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: sveltePreprocess({}), // ← REQUIRED for preprocessing
	kit: {
		adapter: adapter(),
		alias: {
			// Optional: convenient aliases
		}
	}
};

export default config;