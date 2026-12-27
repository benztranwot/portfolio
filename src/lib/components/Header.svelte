<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site.ts';
	import ThemeToggle from './ThemeToggle.svelte';

	const links = [
		{ href: '/#work', label: 'Work' },
		{ href: '/#load-test', label: 'Load test' },
		{ href: '/archive', label: 'Archive' },
		{ href: '/#contact', label: 'Contact' }
	];
</script>

<a
	href="#content"
	class="sr-only pill pill-solid focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10"
>
	Skip to content
</a>
<header class="wrap grid grid-cols-[1fr_auto] items-center gap-x-6 py-3 md:flex">
	<a href="/" class="mr-auto py-2 text-xl font-black">{site.name}</a>
	<div class="md:order-last"><ThemeToggle /></div>
	<nav aria-label="Main" class="col-span-2">
		<ul
			class="flex flex-wrap justify-between gap-x-2 text-[0.9375rem] font-semibold sm:justify-start sm:gap-x-6 sm:text-[1.0625rem]"
		>
			{#each links as { href, label } (href)}
				<li>
					<a
						class="inline-block py-2.5 underline-offset-4 hover:underline"
						{href}
						aria-current={page.url.pathname === href ? 'page' : undefined}
					>
						{label}
					</a>
				</li>
			{/each}
			<li>
				<a class="inline-block py-2.5 underline-offset-4 hover:underline" href={site.resume}>
					Resume
				</a>
			</li>
		</ul>
	</nav>
</header>
