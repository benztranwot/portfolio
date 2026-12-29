<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site.ts';

	let {
		title,
		description,
		image = 'three-projects',
		imageAlt
	}: { title: string; description: string; image?: string; imageAlt: string } = $props();

	const url = $derived(site.origin + (page.url.pathname === '/' ? '/' : page.url.pathname));
	const imageUrl = $derived(`${site.origin}/social/${image}.png`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#10131a" media="(prefers-color-scheme: dark)" />
</svelte:head>
