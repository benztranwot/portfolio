<script lang="ts">
	import oldHome from '#lib/assets/portfolio/home-2023.png?w=1280;900;600&enhanced';
	import CaseStudy from '#lib/components/CaseStudy.svelte';
	import Decision from '#lib/components/Decision.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Stop from '#lib/components/Stop.svelte';
	import { measurements } from '#lib/data/lighthouse.ts';
	import { portfolio } from '#lib/data/projects.ts';

	const stops = [
		{ id: 'problem', title: 'The problem' },
		{ id: 'decisions', title: 'Decisions' },
		{ id: 'results', title: 'Before and after' },
		{ id: 'next', title: 'What I’d improve' }
	];
</script>

<Seo
	title="Portfolio case study | Quan Tran"
	description="My 2023 portfolio, rebuilt with SvelteKit: what was wrong with it, what was decided, and Lighthouse scores measured before and after."
	image="portfolio"
	imageAlt="This website: rebuilding my 2023 portfolio"
/>

<CaseStudy
	project={portfolio}
	heading="Rebuilding my 2023 portfolio"
	intro="My old site showed 23 small projects and none of my best work, so it was time for a fresh start. This version keeps SvelteKit, replaces everything else, and was measured against the old one."
	{stops}
>
	<Stop id="problem" title="The problem">
		<div class="grid items-start gap-x-10 gap-y-8 xl:grid-cols-2">
			<div class="prose">
				<ul class="list-disc space-y-2 pl-6">
					<li>It led with a job title and a ring of logos instead of work.</li>
					<li>
						Two of its four pages asked a content service for their text on every visit. If that
						service failed, so did the page.
					</li>
					<li>The contact form said “sent” without checking that the message went out.</li>
					<li>The light or dark choice was lost after a reload.</li>
					<li>
						Links without names and fields without labels made it hard to use with a screen reader.
					</li>
				</ul>
			</div>
			<figure>
				<enhanced:img
					class="h-auto w-full rounded-lg border-2 border-rule"
					src={oldHome}
					sizes="(min-width: 80rem) 420px, (min-width: 64rem) 65vw, 90vw"
					alt="The old home page, with a round drawing inside a ring of technology logos"
					loading="lazy"
				/>
				<figcaption class="mt-3 text-[0.9375rem] text-soft">
					The home page from 2023, with my photo swapped for a drawing.
				</figcaption>
			</figure>
		</div>
	</Stop>

	<Stop id="decisions" title="Decisions and trade-offs">
		<Decision
			title="Finished pages instead of a content service"
			tradeOff="Changing a text needs a commit and a new build."
		>
			<p>
				A few projects that rarely change don’t need a content service. Every page is built once as
				HTML and lives in the repository, next to the code.
			</p>
		</Decision>
		<Decision
			title="An email address instead of a form"
			tradeOff="Visitors have to use their own email app."
		>
			<p>
				A form needs a service behind it, spam protection and honest error messages. An address with
				a copy button can’t claim that a message was sent when it wasn’t.
			</p>
		</Decision>
		<Decision
			title="Accessibility checks on every pull request"
			tradeOff="Automated checks find only part of the problems."
			record="{portfolio.code}/blob/main/tests/pages.test.ts"
			recordLabel="Test code"
		>
			<p>
				Browser tests open every page on a desktop and a phone size, in light and dark mode, and
				fail when they find an accessibility problem, a broken link or sideways scrolling.
			</p>
		</Decision>
	</Stop>

	<Stop id="results" title="Before and after">
		<table class="w-full max-w-2xl text-left">
			<caption class="mb-4 text-left text-soft">Home page, Lighthouse on a simulated phone</caption>
			<thead>
				<tr class="border-b-[3px] border-ink">
					<th scope="col" class="py-2 pr-4">Measurement</th>
					<th scope="col" class="py-2 pr-4">2023 site</th>
					<th scope="col" class="py-2">This site</th>
				</tr>
			</thead>
			<tbody>
				{#each measurements as { name, before, after } (name)}
					<tr class="border-b border-rule">
						<th scope="row" class="py-3 pr-4 font-semibold">{name}</th>
						<td class="py-3 pr-4 text-soft">{before}</td>
						<td class="py-3 text-xl font-black">{after}</td>
					</tr>
				{/each}
			</tbody>
		</table>
		<div class="prose mt-6">
			<p>
				The old site was already fast. The real gain is accessibility: its four pages scored 86 to
				89 on a phone, and all five pages here score 100.
			</p>
			<p>
				These are medians of three runs with Lighthouse 13.9 on December 27, 2026. The old site was
				measured live and this one as a production build on my computer, so the paint time isn’t a
				perfect comparison.
			</p>
		</div>
	</Stop>

	<Stop id="next" title="What I’d improve">
		<ul class="prose list-disc space-y-2 pl-6">
			<li>Test with people who use a screen reader every day.</li>
			<li>Run Lighthouse in GitHub Actions, so a slower page fails the build.</li>
		</ul>
	</Stop>
</CaseStudy>
