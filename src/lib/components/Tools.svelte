<script lang="ts">
	import { toolGroups, usedInLabels, type UsedIn } from '#lib/data/tools.ts';

	const legend = Object.entries(usedInLabels) as [UsedIn, string][];
</script>

<ul class="flex flex-wrap gap-x-6 gap-y-2 font-semibold" aria-hidden="true">
	{#each legend as [line, label] (line)}
		<li class="flex items-center gap-2"><span class="dot {line}"></span>{label}</li>
	{/each}
</ul>
<div class="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
	{#each toolGroups as { title, tools } (title)}
		<section>
			<h3 class="border-b-[3px] border-ink pb-2 text-xl">{title}</h3>
			<ul>
				{#each tools as { name, logo, color, usedIn } (name)}
					<li class="flex items-center gap-3.5 border-b border-rule py-2.5">
						<svg class="size-8 flex-none" style:color aria-hidden="true">
							<use href="/logos.svg#{logo}" />
						</svg>
						<span class="mr-auto font-bold">{name}</span>
						{#each usedIn as line (line)}<span class="dot {line}"></span>{/each}
						<span class="sr-only">
							, used in {usedIn.map((line) => usedInLabels[line]).join(', ')}
						</span>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</div>

<style>
	.dot {
		width: 0.875rem;
		height: 0.875rem;
		flex: none;
		border: 4px solid var(--line);
		border-radius: 999px;
	}

	li .dot + .dot {
		margin-left: -0.5rem;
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

	.earlier {
		--line: var(--soft);
	}
</style>
