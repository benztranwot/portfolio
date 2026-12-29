<script lang="ts">
	import { buildLineMap } from '#lib/line-map.ts';

	const maps = [
		{ orientation: 'horizontal', ...buildLineMap('horizontal') },
		{ orientation: 'vertical', ...buildLineMap('vertical') }
	];
	const label =
		'Map of my three projects as transit lines. TradeWork: React Native, TypeScript, ASP.NET Core, PostgreSQL, Redis and GitHub Actions. Clinic Management: React, TypeScript, ASP.NET Core, SQL Server, Auth0 and GitHub Actions. Benz Portfolio: SvelteKit, DaisyUI, GraphQL, Hygraph and GitHub Actions.';
</script>

{#each maps as { orientation, width, height, lines, stations } (orientation)}
	<svg class={orientation} viewBox="0 0 {width} {height}" role="img" aria-label={label}>
		{#each lines as { color, path } (color)}
			<path class="line {color}" pathLength="1" d={path} />
		{/each}
		{#each stations as { name, project, color, x, y, width, height, label } (name)}
			<rect
				class="stop {color ?? 'shared'}"
				x={x - (color ? width / 2 : 9)}
				y={y - (color ? height / 2 : 9)}
				{width}
				{height}
				rx="9"
			/>
			{#if project}
				<text class="project {color}" x={label.x} y={label.y} text-anchor={label.anchor}>
					{project}
				</text>
			{/if}
			<text
				class={{ shared: !color }}
				x={label.x + (project ? label.shift : 0)}
				y={label.y + (project && orientation === 'horizontal' ? 19 : 0)}
				text-anchor={label.anchor}
			>
				{name}
			</text>
		{/each}
	</svg>
{/each}

<style>
	svg {
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.horizontal {
		display: none;
	}

	.vertical {
		display: block;
		max-width: 25rem;
	}

	@media (min-width: 72rem) {
		.horizontal {
			display: block;
		}

		.vertical {
			display: none;
		}
	}

	.blue {
		--line: var(--blue);
	}

	.red {
		--line: var(--red);
	}

	.green {
		--line: var(--green);
	}

	.line {
		fill: none;
		stroke: var(--line);
		stroke-width: 9;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.stop {
		fill: var(--paper);
		stroke: var(--line);
		stroke-width: 4.5;
	}

	.stop.shared {
		stroke: var(--ink);
		stroke-width: 3.5;
	}

	text {
		fill: var(--ink);
		font-size: 15px;
		font-weight: 600;
	}

	text.shared {
		font-size: 17.5px;
		font-weight: 900;
	}

	text.project {
		fill: var(--line);
		font-weight: 900;
	}

	@media (prefers-reduced-motion: no-preference) {
		.line {
			stroke-dasharray: 1;
			animation: draw 1.4s cubic-bezier(0.6, 0, 0.2, 1);
		}
	}

	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}

		to {
			stroke-dashoffset: 0;
		}
	}
</style>
