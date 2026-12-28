<script lang="ts">
	import benzShop from '#lib/assets/archive/benz-shop.png?w=720;480&enhanced';
	import doggoHood from '#lib/assets/archive/doggo-hood.png?w=720;480&enhanced';
	import kanbanBoard from '#lib/assets/archive/kanban-board.png?w=720;480&enhanced';
	import yelpCamp from '#lib/assets/archive/yelpcamp.png?w=720;480&enhanced';
	import Seo from '#lib/components/Seo.svelte';

	const github = 'https://github.com/benztranwot';
	const items = [
		{
			name: 'YelpCamp',
			stack: 'Express, MongoDB, Mapbox, Bootstrap, 2022',
			text: 'A site for sharing campgrounds, built with an online web development course. Members post places with photos and leave reviews, and only the author can change a post. A map groups campgrounds that are close together.',
			code: `${github}/yelpcamp`,
			image: yelpCamp,
			alt: 'YelpCamp with a map of the U.S. that groups campgrounds by area'
		},
		{
			name: 'Benz Shop',
			stack: 'Next.js, Stripe, Contentful, GraphQL, 2023',
			text: 'A small online shop with a cart, a Stripe checkout in test mode and products managed in Contentful.',
			code: `${github}/benz-shop`,
			demo: 'https://benz-shop.vercel.app/',
			image: benzShop,
			alt: 'Benz Shop home page with a sale banner and products'
		},
		{
			name: 'Doggo Hood',
			stack: 'Gatsby, React, Contentful, GraphQL, 2022',
			text: 'A friendly guide to dog breeds, adapted from a tutorial about a recipe site. The content lives in Contentful, and Gatsby turns it into a finished page for every breed and every tag.',
			code: `${github}/doggohood`,
			demo: 'https://benz-doggo-hood.netlify.app/',
			image: doggoHood,
			alt: 'Doggo Hood home page with a photo of puppies and a list of breeds'
		},
		{
			name: 'Kanban Board',
			stack: 'JavaScript, no framework, 2022',
			text: 'A board with four columns. Drag items between them, and the browser remembers where you left them.',
			code: `${github}/kanban-dashboard`,
			demo: 'https://kanban-dashboard-benz.netlify.app/',
			image: kanbanBoard,
			alt: 'Kanban board with the columns Backlog, Progress, Complete and On Hold'
		}
	];
</script>

<Seo
	title="Earlier work | Quan Tran"
	description="Earlier projects by Quan Tran: YelpCamp, an online shop with Stripe, a guide to dog breeds and a drag-and-drop board."
	imageAlt="Three project lines that meet at TypeScript and GitHub Actions"
/>

<div class="wrap pt-8 pb-16 md:pt-14 md:pb-24">
	<h1 class="text-[clamp(2.125rem,5vw,3.75rem)] leading-[1.04]">Earlier work</h1>
	<p class="mt-4 max-w-[60ch] text-lg text-soft">
		Where it all started: course projects and things I built to practice. I’ve learned a lot since
		then.
	</p>
	<ul class="mt-10">
		{#each items as { name, stack, text, code, demo, image, alt } (name)}
			<li
				class="grid items-start gap-x-12 gap-y-6 border-t-2 border-rule py-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:py-10"
			>
				<div>
					<h2 class="text-3xl">{name}</h2>
					<p class="mt-1 text-soft">{stack}</p>
					<p class="mt-4 max-w-[58ch]">{text}</p>
					<p class="mt-3 flex gap-6">
						{#if demo}
							<a class="py-2 text-link" href={demo}>
								Live site<span class="sr-only">: {name}</span>
							</a>
						{/if}
						<a class="py-2 text-link" href={code}>Code<span class="sr-only">: {name}</span></a>
					</p>
				</div>
				{#if image}
					<enhanced:img
						class="h-auto w-full rounded-lg border-2 border-rule"
						src={image}
						sizes="(min-width: 80rem) 440px, (min-width: 48rem) 38vw, 90vw"
						{alt}
						loading="lazy"
					/>
				{/if}
			</li>
		{/each}
	</ul>
</div>
