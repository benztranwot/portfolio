<script lang="ts">
	import calendar from '#lib/assets/clinic/demo-provider-schedule.png?w=1360;900;600&enhanced';
	import bids from '#lib/assets/tradework/compare-bids-dark.png?w=480;320&enhanced';
	import jobs from '#lib/assets/tradework/my-jobs.png?w=480;320&enhanced';
	import oldHome from '#lib/assets/portfolio/home.png?w=1280;900;600&enhanced';
	import LoadTest from '#lib/components/LoadTest.svelte';
	import Tools from '#lib/components/Tools.svelte';
	import ContactLinks from '#lib/components/ContactLinks.svelte';
	import LineMap from '#lib/components/LineMap.svelte';
	import ProjectLinks from '#lib/components/ProjectLinks.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { clinic, portfolio, tradework } from '#lib/data/projects.ts';
</script>

<Seo
	title="Quan Tran | Full-stack software engineer"
	description="Full-stack software engineer working with C#, TypeScript and SQL. See TradeWork, Clinic Management and a load test that shows where an app slows down."
	imageAlt="Three project lines that meet at GitHub Actions"
/>

<div class="wrap pt-6 pb-12 md:pt-10">
	<div class="grid gap-x-12 gap-y-10 md:grid-cols-[minmax(0,1fr)_21rem] xl:block">
		<div>
			<h1 class="max-w-[19ch] text-[clamp(2.125rem,5vw,3.75rem)] leading-[1.04]">
				Full-stack software engineer who measures what slows apps down
			</h1>
			<p class="mt-5 max-w-[56ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] text-soft">
				Hi, I’m Quan Tran. I recently graduated with a B.S. in Computer Science, and I build web and
				mobile apps with C#, TypeScript and SQL. I enjoy finding out why an app is slow and fixing
				it.
			</p>
			<p class="mt-4 max-w-[56ch] font-semibold">
				St. Cloud State University, 3.83 GPA. Authorized to work in the U.S. without sponsorship and
				open to relocation.
			</p>
			<div class="mt-6"><ContactLinks /></div>
		</div>
		<div class="xl:mt-10"><LineMap /></div>
	</div>
</div>

<div id="work">
	<section class="bg-band-blue band" aria-labelledby="tradework">
		<div class="wrap grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:pt-16 md:pb-0">
			<div class="md:pb-16">
				<h2 id="tradework" class="text-4xl md:text-5xl">{tradework.name}</h2>
				<p class="mt-3 max-w-[52ch]">{tradework.summary}</p>
				<p class="mt-3 font-bold">{tradework.stack}</p>
				<dl class="mt-6 mb-7 grid gap-4">
					<div class="flex flex-col-reverse">
						<dt class="text-[0.9375rem]">
							The most it handled before and after my fixes, in load tests on one computer with the
							same API and database CPU limits
						</dt>
						<dd class="text-3xl leading-tight font-black">
							From about 1,500 to 7,000 requests per second
						</dd>
					</div>
					<div class="flex flex-col-reverse">
						<dt class="text-[0.9375rem]">
							To restore service after a simulated database crash, with no confirmed write lost
						</dt>
						<dd class="text-3xl leading-tight font-black">About 6 seconds</dd>
					</div>
				</dl>
				<ProjectLinks project={tradework} />
			</div>
			<div class="phones">
				<enhanced:img
					src={jobs}
					sizes="(min-width: 48rem) 240px, 42vw"
					alt="A client’s jobs in TradeWork with the number of bids on each"
					loading="lazy"
				/>
				<enhanced:img
					src={bids}
					sizes="(min-width: 48rem) 240px, 42vw"
					alt="Three bids on a painting job, in dark mode"
					loading="lazy"
				/>
			</div>
		</div>
	</section>

	<section class="bg-band-red band" aria-labelledby="clinic">
		<div class="wrap grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-16">
			<div class="md:order-last">
				<h2 id="clinic" class="text-4xl md:text-5xl">{clinic.name}</h2>
				<p class="mt-3 max-w-[52ch]">{clinic.summary}</p>
				<p class="mt-3 mb-7 font-bold">{clinic.stack}</p>
				<ProjectLinks project={clinic} />
			</div>
			<enhanced:img
				class="h-auto w-full rounded-lg"
				src={calendar}
				sizes="(min-width: 80rem) 600px, (min-width: 48rem) 45vw, 90vw"
				alt="A provider’s calendar with one appointment that overlaps a day off"
				loading="lazy"
			/>
		</div>
	</section>

	<section class="bg-band-green band" aria-labelledby="portfolio">
		<div class="wrap grid items-center gap-10 py-12 md:grid-cols-2 md:gap-16 md:py-16">
			<div>
				<h2 id="portfolio" class="text-4xl md:text-5xl">{portfolio.name}</h2>
				<p class="mt-3 max-w-[52ch]">{portfolio.summary}</p>
				<p class="mt-3 mb-7 font-bold">{portfolio.stack}</p>
				<ProjectLinks project={portfolio} />
			</div>
			<enhanced:img
				class="h-auto w-full rounded-lg"
				src={oldHome}
				sizes="(min-width: 80rem) 600px, (min-width: 48rem) 45vw, 90vw"
				alt="Home page of Benz Portfolio, with a drawing of me inside a ring of technology logos"
				loading="lazy"
			/>
		</div>
	</section>
</div>

<section id="load-test" class="wrap py-14 md:py-20" aria-labelledby="load-test-title">
	<h2 id="load-test-title" class="text-4xl md:text-5xl">Every fix moved the bottleneck</h2>
	<p class="mt-4 max-w-[60ch] text-lg text-soft">
		Each time I fixed one slow spot in TradeWork, another one showed up. Pick a step to see what
		held the app back and what I changed.
	</p>
	<div class="mt-7"><LoadTest /></div>
</section>

<section id="tools" class="wrap pb-14 md:pb-20" aria-labelledby="tools-title">
	<h2 id="tools-title" class="text-4xl md:text-5xl">Tools, and where I used them</h2>
	<div class="mt-7"><Tools /></div>
</section>

<style>
	.phones {
		display: flex;
		align-self: end;
		justify-content: center;
		gap: 1.25rem;
		height: clamp(18rem, 34vw, 27rem);
		overflow: hidden;
		margin-bottom: -3rem;
	}

	.phones :global(picture) {
		width: min(46%, 15rem);
	}

	.phones :global(picture + picture) {
		margin-top: 2.75rem;
	}

	.phones :global(img) {
		width: 100%;
		height: auto;
		border-radius: 1.25rem 1.25rem 0 0;
	}

	@media (min-width: 48rem) {
		.phones {
			margin-bottom: 0;
		}
	}
</style>
