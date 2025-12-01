<script lang="ts">
	let { children } = $props();
</script>

<a href="/">home</a>
<a href="/about">about</a>
{@render children()}
