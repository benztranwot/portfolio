<script lang="ts">
	import bidsDark from '#lib/assets/tradework/compare-bids-dark.png?w=600;400&enhanced';
	import bidsLight from '#lib/assets/tradework/compare-bids.png?w=600;400&enhanced';
	import myBidsDark from '#lib/assets/tradework/my-bids-dark.png?w=600;400&enhanced';
	import myBidsLight from '#lib/assets/tradework/my-bids.png?w=600;400&enhanced';
	import jobsDark from '#lib/assets/tradework/my-jobs-dark.png?w=600;400&enhanced';
	import jobsLight from '#lib/assets/tradework/my-jobs.png?w=600;400&enhanced';
	import openDark from '#lib/assets/tradework/open-jobs-dark.png?w=600;400&enhanced';
	import openLight from '#lib/assets/tradework/open-jobs.png?w=600;400&enhanced';
	import CaseStudy from '#lib/components/CaseStudy.svelte';
	import Decision from '#lib/components/Decision.svelte';
	import Diagram from '#lib/components/Diagram.svelte';
	import LoadTest from '#lib/components/LoadTest.svelte';
	import LoadTestTable from '#lib/components/LoadTestTable.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Stop from '#lib/components/Stop.svelte';
	import { tradework } from '#lib/data/projects.ts';

	const docs = `${tradework.code}/blob/main/docs`;
	const stops = [
		{ id: 'problem', title: 'The problem' },
		{ id: 'app', title: 'The app' },
		{ id: 'architecture', title: 'Architecture' },
		{ id: 'decisions', title: 'Decisions' },
		{ id: 'load-test', title: 'Load test' },
		{ id: 'failures', title: 'When things break' },
		{ id: 'next', title: 'What I’d improve' }
	];
	const screens = [
		{
			title: 'Client: my jobs',
			alt: 'A client’s jobs with the number of bids on each',
			light: jobsLight,
			dark: jobsDark
		},
		{
			title: 'Client: compare bids',
			alt: 'Three bids on a painting job, each with an Accept bid button',
			light: bidsLight,
			dark: bidsDark
		},
		{
			title: 'Pro: open jobs',
			alt: 'Open jobs with a filter for the trade',
			light: openLight,
			dark: openDark
		},
		{
			title: 'Pro: my bids',
			alt: 'A pro’s bids with the won job first',
			light: myBidsLight,
			dark: myBidsDark
		}
	];
	const failures = [
		{
			value: '75 to 130 ms',
			title: 'p95 while one API instance is frozen',
			text: 'It was about 19 seconds before. nginx now gives up on a frozen instance after 4 seconds and repeats reads on another one. It never repeats a write, because the first instance may have saved it.'
		},
		{
			value: 'About 6 s',
			title: 'to restore service after the database is killed',
			text: 'A script promotes a standby database. In three tests, no confirmed write was lost. About 4% of requests failed during each 52-second test. Starting the script is still manual, so the time to notice the failure comes on top.'
		},
		{
			value: '30 minutes',
			title: 'at about 3,600 requests per second, twice',
			text: 'Both runs met every target. In one of them the database stalled for about 4 seconds and 0.03% of requests got a server error. The app recovered without help, but I didn’t find the cause.'
		}
	];
</script>

<Seo
	title="TradeWork case study | Quan Tran"
	description="How I built a marketplace for homeowners and tradespeople, found each bottleneck with load tests, and raised throughput from about 1,500 to 7,000 requests per second."
	image="tradework"
	imageAlt="TradeWork: from about 1,500 to 7,000 requests per second in recorded load tests"
/>

<CaseStudy
	project={tradework}
	heading="A marketplace, tested until it broke"
	intro="The idea is simple: a homeowner posts a job, tradespeople bid on it, and one of them gets hired. Once it was live, I kept adding load until something broke, fixed it and tried again."
	{stops}
>
	<Stop id="problem" title="The problem">
		<div class="prose">
			<p>
				Homeowners and landlords need an electrician, plumber or painter. They post a job, compare
				the bids and hire one pro. Two rules have to hold, however busy the app gets:
			</p>
			<ul class="list-disc space-y-1 pl-6">
				<li>A job never has more than one accepted bid.</li>
				<li>Sending the same request twice never creates a second job or bid.</li>
			</ul>
			<p>
				I estimated the load for 10,000 daily users first: about 23 requests per second at peak,
				with 66 reads for every write. So the job feed had to be fast before anything else.
			</p>
		</div>
	</Stop>

	<Stop id="app" title="The app">
		<p class="prose">
			One React Native codebase runs on iPhone, Android and the web. Clients see their own jobs and
			bids. Pros see open jobs, and only their own bids. Both sides get each other’s email address
			after a hire.
		</p>
		<ul class="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
			{#each screens as { title, alt, light, dark } (title)}
				<li>
					<figure>
						<div class="overflow-hidden rounded-2xl border-2 border-rule">
							<div class="only-light">
								<enhanced:img
									class="h-auto w-full"
									src={light}
									sizes="(min-width: 48rem) 240px, 45vw"
									{alt}
									loading="lazy"
								/>
							</div>
							<div class="only-dark">
								<enhanced:img
									class="h-auto w-full"
									src={dark}
									sizes="(min-width: 48rem) 240px, 45vw"
									{alt}
									loading="lazy"
								/>
							</div>
						</div>
						<figcaption class="mt-2 font-semibold">{title}</figcaption>
					</figure>
				</li>
			{/each}
		</ul>
	</Stop>

	<Stop id="architecture" title="Architecture">
		<p class="prose">
			The live demo is small on purpose: one ASP.NET Core API and one PostgreSQL database on free
			plans. The load tests run the same API in a larger setup with Docker Compose.
		</p>
		<div class="mt-8 grid gap-10 md:grid-cols-2">
			<Diagram
				label="Live demo: the phone app and the browser call the API on Render, which uses PostgreSQL on Neon. The browser loads the web app from Azure."
				caption="The live demo, on free plans."
				height={430}
				nodes={[
					{ id: 'phone', label: 'Phone app', x: 90, y: 40 },
					{ id: 'browser', label: 'Browser', x: 270, y: 40 },
					{ id: 'web', label: 'Web app', note: 'Azure', x: 288, y: 170, w: 110 },
					{ id: 'api', label: 'API', note: 'ASP.NET Core on Render', x: 90, y: 270, w: 170 },
					{ id: 'db', label: 'PostgreSQL', note: 'Neon', x: 90, y: 385 }
				]}
				edges={[
					{ from: 'phone', to: 'api' },
					{ from: 'browser', to: 'web' },
					{ from: 'browser', to: 'api' },
					{ from: 'api', to: 'db' }
				]}
			/>
			<Diagram
				label="Load test setup: k6 sends requests to nginx, which spreads them over three API instances. They use Redis as a cache and reach PostgreSQL through PgBouncer. A standby copies the database."
				caption="The load test setup, on one computer. Prometheus and Grafana record the metrics."
				height={430}
				nodes={[
					{ id: 'k6', label: 'k6', note: 'simulated users', x: 180, y: 40 },
					{ id: 'nginx', label: 'nginx', x: 180, y: 126 },
					{ id: 'api', label: 'API ×3', note: 'ASP.NET Core', x: 180, y: 212, w: 330 },
					{ id: 'redis', label: 'Redis', note: 'feed cache', x: 90, y: 298 },
					{ id: 'pool', label: 'PgBouncer', note: '20 connections', x: 270, y: 298 },
					{ id: 'standby', label: 'Standby', note: 'copy', x: 90, y: 385 },
					{ id: 'db', label: 'PostgreSQL', x: 270, y: 385 }
				]}
				edges={[
					{ from: 'k6', to: 'nginx' },
					{ from: 'nginx', to: 'api' },
					{ from: 'api', to: 'redis' },
					{ from: 'api', to: 'pool' },
					{ from: 'pool', to: 'db' },
					{ from: 'db', to: 'standby', dashed: true }
				]}
			/>
		</div>
	</Stop>

	<Stop id="decisions" title="Decisions and trade-offs">
		<Decision
			title="One API and one database"
			tradeOff="All parts of the app are released together."
			record="{docs}/adr/0001-one-api-and-one-database.md"
		>
			<p>
				With one developer and an estimated peak of 23 requests per second, microservices would add
				work without solving a problem I had. Hiring a pro also stays simple: the job and all its
				bids change in one transaction.
			</p>
		</Decision>
		<Decision
			title="The database picks the winner"
			tradeOff="A request that loses the race gets a conflict error."
			record="{tradework.code}/blob/main/backend/db/migrations/0005_one_accepted_bid_per_job.sql"
			recordLabel="Database migration"
		>
			<p>
				Accepting a bid only works while the job is still open, and an index makes a second winner
				impossible even if that check had a bug. An integration test accepts five bids at the same
				moment: one succeeds, four get a conflict.
			</p>
			<pre class="rounded-lg bg-panel p-4 whitespace-pre-wrap"><code
					>CREATE UNIQUE INDEX bids_one_accepted_per_job
  ON bids (job_id) WHERE status = 'Accepted';</code
				></pre>
		</Decision>
		<Decision
			title="Page numbers first, cursors when the data asked for them"
			tradeOff="The feed can’t jump to a page number. The app only loads the next page."
			record="{docs}/adr/0004-cursor-paging-for-the-job-feed.md"
		>
			<p>
				I started with simple page numbers and planned to switch if tests showed a problem. They
				did: with an index, page 1,001 still read 3,348 blocks. With a cursor it reads 29, and new
				jobs no longer make a pro see the same job twice.
			</p>
		</Decision>
		<Decision
			title="A 5-second cache that is never cleared by hand"
			tradeOff="A new job can appear, and a taken job can stay visible, up to 6 seconds late."
			record="{docs}/adr/0007-redis-cache-for-the-job-feed.md"
		>
			<p>
				The job feed is 70% of the test traffic, and many pros read the same pages. Letting pages
				expire is much simpler than removing them whenever a job changes. Bids are still checked
				against the database.
			</p>
		</Decision>
		<Decision
			title="Rate limits for each user"
			tradeOff="Each API instance counts separately, so three instances allow up to three times the limit."
			record="{docs}/adr/0009-rate-limits-per-user.md"
		>
			<p>
				One account tried to place 3,000 bids per second. With the limits, p95 for everyone else’s
				bids stayed at 5 to 6 ms. Without them, it rose to about 1 second.
			</p>
		</Decision>
	</Stop>

	<Stop id="load-test" title="Load test: every fix moved the bottleneck">
		<p class="prose mb-7">
			The test data has 200,000 jobs and 1,000,000 bids. The traffic is 70% job feed, 20% job
			details, 8% new bids and 2% new jobs with a hire. I fixed one bottleneck at a time and
			measured again.
		</p>
		<LoadTest />
		<LoadTestTable />
	</Stop>

	<Stop id="failures" title="When things break">
		<ul class="grid gap-8 md:grid-cols-3">
			{#each failures as { value, title, text } (title)}
				<li class="border-t-[3px] border-ink pt-4">
					<h3 class="flex flex-col">
						<span class="text-3xl">{value}</span>
						<span class="mt-1 text-lg leading-snug font-bold">{title}</span>
					</h3>
					<p class="mt-3">{text}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-6">
			<a class="text-link" href="{docs}/perf/failover.md">Read the failover report</a>
		</p>
	</Stop>

	<Stop id="next" title="What I’d improve">
		<ul class="prose list-disc space-y-2 pl-6">
			<li>Start the database switch automatically. Today a person has to notice the crash.</li>
			<li>Remove single points of failure: there is only one nginx and one PgBouncer.</li>
			<li>Verify email addresses, and add password reset and two-step sign-in.</li>
			<li>End a session on the server at sign-out. Today a token stays valid for up to 8 hours.</li>
			<li>Find the cause of the 4-second database stall in the long test.</li>
		</ul>
	</Stop>
</CaseStudy>
