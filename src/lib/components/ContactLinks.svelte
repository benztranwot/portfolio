<script lang="ts">
	import { site } from '#lib/data/site.ts';

	let { email = true }: { email?: boolean } = $props();
</script>

<ul class="flex flex-wrap gap-2.5">
	<li><a class="pill pill-solid" href={site.resume}>Resume (PDF)</a></li>
	<li><a class="pill" href={site.github}>GitHub</a></li>
	<li><a class="pill" href={site.linkedin}>LinkedIn</a></li>
	{#if email}<li><a class="pill" href="mailto:{site.email}">Email</a></li>{/if}
</ul>
