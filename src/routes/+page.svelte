<script lang="ts">
	import { listener } from '$lib/listen.svelte.js';
</script>

<h1>Keyboard shortcuts</h1>

<p
	{@attach listener({
		K: (e) => {
			console.log('pressed K key', e);
		},
		'Ctrl+Shift+L': (e) => {
			console.log('pressed Ctrl+Shift+L', e);
		}
	})}
>
	Press K or Ctrl+Shift+L anywhere on the page to see console logs.
</p>
