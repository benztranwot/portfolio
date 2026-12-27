<script lang="ts">
	import type { Project } from '#lib/data/projects.ts';

	let { project, caseStudy = true }: { project: Project; caseStudy?: boolean } = $props();
</script>

<ul class="flex flex-wrap gap-2.5">
	{#if caseStudy}
		<li>
			<a class="pill border-white bg-white text-[#14171f]" href="/work/{project.slug}">
				Read the case study<span class="sr-only">: {project.name}</span>
			</a>
		</li>
	{/if}
	{#if project.demo}
		<li>
			<a class="pill" href={project.demo.url}>
				Live demo<span class="sr-only">: {project.name}</span>
			</a>
		</li>
	{/if}
	{#if project.previous && !caseStudy}
		<li><a class="pill" href={project.previous}>View my old portfolio</a></li>
	{/if}
	<li>
		<a class="pill" href={project.code}>Code<span class="sr-only">: {project.name}</span></a>
	</li>
</ul>
{#if project.demo}
	<p class="mt-3 text-[0.9375rem]">{project.demo.note}</p>
{/if}
