<script lang="ts" module>
	export type Node = { id: string; label: string; note?: string; x: number; y: number; w?: number };
	export type Edge = { from: string; to: string; dashed?: boolean };
</script>

<script lang="ts">
	let {
		label,
		caption,
		height,
		nodes,
		edges
	}: { label: string; caption: string; height: number; nodes: Node[]; edges: Edge[] } = $props();

	const boxHeight = 50;

	function path({ from, to }: Edge): string {
		const a = nodes.find((node) => node.id === from);
		const b = nodes.find((node) => node.id === to);
		if (!a || !b) throw new Error(`Unknown node in ${from} to ${to}`);
		if (a.y === b.y) return `M${a.x} ${a.y}H${b.x}`;
		const start = Math.abs(a.x - b.x) < (a.w ?? 130) / 2 ? b.x : a.x;
		const middle = (a.y + b.y) / 2;
		const half = Math.abs(b.x - start) / 2;
		return `M${start} ${a.y}V${middle - half}L${b.x} ${middle + half}V${b.y}`;
	}
</script>

<figure>
	<svg viewBox="0 0 360 {height}" role="img" aria-label={label}>
		{#each edges as edge (edge.from + edge.to)}
			<path d={path(edge)} class={{ dashed: edge.dashed }} />
		{/each}
		{#each nodes as { id, label, note, x, y, w = 130 } (id)}
			<rect x={x - w / 2} y={y - boxHeight / 2} width={w} height={boxHeight} rx="10" />
			<text {x} y={note ? y - 2 : y + 6} class="name">{label}</text>
			{#if note}<text {x} y={y + 16}>{note}</text>{/if}
		{/each}
	</svg>
	<figcaption class="mt-3 text-[0.9375rem] text-soft">{caption}</figcaption>
</figure>

<style>
	svg {
		width: 100%;
		max-width: 27rem;
	}

	path {
		fill: none;
		stroke: var(--line);
		stroke-linejoin: round;
		stroke-width: 7;
	}

	.dashed {
		stroke-dasharray: 9 7;
	}

	rect {
		fill: var(--paper);
		stroke: var(--ink);
		stroke-width: 2.5;
	}

	text {
		fill: var(--soft);
		font-size: 13px;
		font-weight: 600;
		text-anchor: middle;
	}

	.name {
		fill: var(--ink);
		font-size: 16px;
		font-weight: 900;
	}
</style>
