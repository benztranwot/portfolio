<script lang="ts">
	import './layout.css';
	import overpass from '@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2?url';
	import Footer from '#lib/components/Footer.svelte';
	import Header from '#lib/components/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	$effect(() => {
		document.documentElement.dataset.interactive = 'true';
	});
</script>

<svelte:head>
	<link rel="preload" href={overpass} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<Header />
<main id="content" tabindex="-1" class="outline-none">
	{@render children()}
</main>
<Footer />
