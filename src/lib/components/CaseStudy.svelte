<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Project } from '#lib/data/projects.ts';
	import ProjectLinks from './ProjectLinks.svelte';

	let {
		project,
		heading,
		intro,
		stops,
		children
	}: {
		project: Project;
		heading: string;
		intro: string;
		stops: { id: string; title: string }[];
		children: Snippet;
	} = $props();

	let current = $state('');

	function track() {
		const line = innerHeight * 0.3;
		const passed = stops.filter(({ id }) => {
			const section = document.getElementById(id);
			return section !== null && section.getBoundingClientRect().top < line;
		});
		current = passed.at(-1)?.id ?? '';
	}

	const bands = { blue: 'bg-band-blue', red: 'bg-band-red', green: 'bg-band-green' };
</script>

<svelte:window onscroll={track} />

<div class={['band', bands[project.color]]}>
	<div class="wrap py-12 md:py-20">
		<p class="text-xl font-bold">{project.name}</p>
		<h1 class="mt-2 max-w-[22ch] text-[clamp(2.125rem,5vw,3.75rem)] leading-[1.04]">{heading}</h1>
		<p class="mt-5 max-w-[58ch] text-[clamp(1.0625rem,1.6vw,1.25rem)]">{intro}</p>
		<p class="mt-4 mb-7 font-bold">{project.stack}</p>
		<ProjectLinks {project} caseStudy={false} />
	</div>
</div>

<div class="wrap {project.color} study">
	<nav aria-label="On this page">
		<ol>
			{#each stops as { id, title } (id)}
				<li>
					<a href="#{id}" aria-current={current === id ? 'true' : undefined}>{title}</a>
				</li>
			{/each}
		</ol>
	</nav>
	<div class="sections">{@render children()}</div>
</div>

<style>
	.blue {
		--line: var(--blue);
	}

	.red {
		--line: var(--red);
	}

	.green {
		--line: var(--green);
	}

	.study {
		padding-block: 3rem 4rem;
	}

	nav {
		display: none;
	}

	.sections {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 4rem;
	}

	@media (min-width: 64rem) {
		.study {
			display: grid;
			grid-template-columns: 13rem minmax(0, 1fr);
			gap: 4rem;
			padding-block: 5rem 6rem;
		}

		.sections {
			gap: 6rem;
		}

		nav {
			position: sticky;
			top: 2.5rem;
			display: block;
			align-self: start;
		}

		ol {
			position: relative;
		}

		ol::before {
			position: absolute;
			inset: 1.375rem auto 1.375rem 0.5rem;
			width: 0.5rem;
			border-radius: 999px;
			background: var(--line);
			content: '';
		}

		a {
			position: relative;
			display: flex;
			min-height: 2.75rem;
			align-items: center;
			padding-left: 2.25rem;
			font-weight: 600;
			line-height: 1.25;
		}

		a:hover {
			text-decoration: underline;
			text-underline-offset: 0.2em;
		}

		a::before {
			position: absolute;
			left: 0.1875rem;
			width: 1.125rem;
			height: 1.125rem;
			border: 4px solid var(--line);
			border-radius: 999px;
			background: var(--paper);
			content: '';
		}

		a[aria-current] {
			font-weight: 900;
		}

		a[aria-current]::before {
			border-color: var(--ink);
			scale: 1.25;
		}
	}
</style>
