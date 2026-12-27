<script lang="ts">
	import type { Snippet } from 'svelte';

	let { id, title, children }: { id: string; title: string; children: Snippet } = $props();
</script>

<section {id} aria-labelledby="{id}-title">
	<h2 id="{id}-title" class="mb-5 flex items-center gap-4 text-3xl md:text-4xl">
		<span aria-hidden="true"></span>{title}
	</h2>
	{@render children()}
</section>

<style>
	span {
		width: 1.625rem;
		height: 1.625rem;
		flex: none;
		border: 6px solid var(--line);
		border-radius: 999px;
	}

	@media (min-width: 64rem) {
		span {
			display: none;
		}
	}
</style>
