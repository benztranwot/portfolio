<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		tradeOff,
		record,
		recordLabel = 'Decision record',
		children
	}: {
		title: string;
		tradeOff: string;
		record?: string;
		recordLabel?: string;
		children: Snippet;
	} = $props();
</script>

<article class="border-t-2 border-rule py-7 first:border-t-0 first:pt-0">
	<h3 class="text-2xl">{title}</h3>
	<div class="mt-3 grid gap-x-12 gap-y-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
		<div class="prose">{@render children()}</div>
		<div>
			<p><strong>Trade-off.</strong> {tradeOff}</p>
			{#if record}
				<p class="mt-3">
					<a class="text-link" href={record}>
						{recordLabel}<span class="sr-only">: {title}</span>
					</a>
				</p>
			{/if}
		</div>
	</div>
</article>
