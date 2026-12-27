<script lang="ts">
	import conflicts from '#lib/assets/clinic/demo-front-desk-conflicts.png?w=1360;900;600&enhanced';
	import appointments from '#lib/assets/clinic/demo-patient-appointments.png?w=1360;900;600&enhanced';
	import calendar from '#lib/assets/clinic/demo-provider-schedule.png?w=1360;900;600&enhanced';
	import BookingRace from '#lib/components/BookingRace.svelte';
	import CaseStudy from '#lib/components/CaseStudy.svelte';
	import Decision from '#lib/components/Decision.svelte';
	import Diagram from '#lib/components/Diagram.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import Stop from '#lib/components/Stop.svelte';
	import { clinic } from '#lib/data/projects.ts';

	const repo = `${clinic.code}/blob/main`;
	const stops = [
		{ id: 'problem', title: 'The problem' },
		{ id: 'app', title: 'One visit, three views' },
		{ id: 'architecture', title: 'Architecture' },
		{ id: 'booking', title: 'Two bookings, one slot' },
		{ id: 'decisions', title: 'Decisions' },
		{ id: 'results', title: 'Results' },
		{ id: 'next', title: 'What I’d improve' }
	];
	const views = [
		{
			title: 'Patient',
			text: 'Jamie sees the upcoming visit, past visits and the status of referrals.',
			alt: 'Patient page with upcoming and completed appointments',
			image: appointments
		},
		{
			title: 'Front desk',
			text: 'The same visit shows up as a conflict, because the provider is off that day. Staff can move it to an open slot.',
			alt: 'Front desk list with one appointment that overlaps the provider’s time off',
			image: conflicts
		},
		{
			title: 'Provider',
			text: 'Elizabeth sees the calendar, the day off and the visit that still has to move.',
			alt: 'Provider calendar with one unavailable day and one appointment marked as a conflict',
			image: calendar
		}
	];
	const results = [
		{ value: 'Over 80', text: 'API tests, run against a real SQL Server database' },
		{ value: 'Over 30', text: 'browser tests with Playwright, using simulated API responses' },
		{ value: '1,000', text: 'appointments, 300 referrals and 250 patients in the larger test data' }
	];
</script>

<Seo
	title="Clinic Management case study | Quan Tran"
	description="A clinic scheduling app that stops double bookings with a calendar lock and gives every demo visitor a private copy of the data."
	image="clinic-management"
	imageAlt="Clinic Management: two requests for one slot, one booking"
/>

<CaseStudy
	project={clinic}
	heading="Clinic scheduling without double bookings"
	intro="Booking a visit sounds easy until two people want the same time slot. Patients, front desk staff and providers each get their own view of the same visits, and the app keeps their changes from colliding."
	{stops}
>
	<Stop id="problem" title="The problem">
		<div class="prose">
			<p>
				A patient gets a referral, the front desk reviews it and books a visit, and a provider sees
				the patient. Booking can go wrong in two ways:
			</p>
			<ul class="list-disc space-y-1 pl-6">
				<li>Two people book the same time slot at the same moment.</li>
				<li>A provider takes a day off after a visit was booked for that day.</li>
			</ul>
			<p>
				There is a third problem because this is a public demo: every visitor should be able to try
				everything without seeing or breaking anyone else’s data.
			</p>
		</div>
	</Stop>

	<Stop id="app" title="One visit, three views">
		<ul class="grid gap-10">
			{#each views as { title, text, alt, image } (title)}
				<li class="grid items-center gap-x-10 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
					<div>
						<h3 class="text-2xl">{title}</h3>
						<p class="mt-2">{text}</p>
					</div>
					<enhanced:img
						class="h-auto w-full rounded-lg border-2 border-rule"
						src={image}
						sizes="(min-width: 80rem) 580px, (min-width: 48rem) 60vw, 90vw"
						{alt}
						loading="lazy"
					/>
				</li>
			{/each}
		</ul>
	</Stop>

	<Stop id="architecture" title="Architecture">
		<div class="grid gap-10 md:grid-cols-2">
			<Diagram
				label="The React app signs in with Auth0 and calls the ASP.NET Core API with the access token. The API checks the token with Auth0’s keys and stores data in Azure SQL."
				caption="The live demo. One container on Render serves the React app and the API."
				height={360}
				nodes={[
					{ id: 'browser', label: 'React app', note: 'in the browser', x: 90, y: 40 },
					{ id: 'auth', label: 'Auth0', note: 'sign-in', x: 285, y: 40, w: 120 },
					{ id: 'api', label: 'API', note: 'ASP.NET Core on Render', x: 100, y: 180, w: 180 },
					{ id: 'db', label: 'Azure SQL', note: 'database', x: 100, y: 315 }
				]}
				edges={[
					{ from: 'browser', to: 'auth' },
					{ from: 'browser', to: 'api' },
					{ from: 'auth', to: 'api', dashed: true },
					{ from: 'api', to: 'db' }
				]}
			/>
			<div class="prose">
				<p>
					The backend has four parts: the API endpoints, the booking rules, the shared records, and
					everything that talks to SQL Server. The booking rules only ask for free times through an
					interface, so they don’t depend on the database code.
				</p>
				<p>
					The API checks every access token, then looks up the account, its clinic and its
					workspace. It connects to the database with a restricted login.
				</p>
				<p><a href="{repo}/docs/architecture.md">Read the architecture notes</a></p>
			</div>
		</div>
	</Stop>

	<Stop id="booking" title="Two bookings, one slot">
		<div class="prose mb-8">
			<p>
				Checking for a free slot and then saving isn’t enough. Two requests can both see the slot as
				free before either one saves. So each booking first locks that provider’s calendar inside a
				SQL Server transaction. Bookings for other providers don’t have to wait.
			</p>
		</div>
		<BookingRace />
		<p class="prose mt-6">
			A unique index is the second safety net: the database refuses two confirmed visits for the
			same provider and time, even if some future code forgets the lock.
		</p>
	</Stop>

	<Stop id="decisions" title="Decisions and trade-offs">
		<Decision
			title="A lock for each provider’s calendar"
			tradeOff="Bookings for the same provider wait for each other. After 5 seconds, a waiting request gives up with a conflict."
			record="{repo}/backend/HealthcareApp.Infrastructure/Data/ProviderCalendarLock.cs"
			recordLabel="Lock code"
		>
			<p>
				The lock belongs to the transaction, so the database releases it even if the API crashes. It
				also protects rescheduling, cancelling and completing a visit.
			</p>
		</Decision>
		<Decision
			title="A private workspace for every visitor"
			tradeOff="All workspaces share one database, so every query has to stay inside the filter."
			record="{repo}/backend/database/WorkspaceIsolation.md"
			recordLabel="Workspace notes"
		>
			<p>
				Each visitor gets a copy of the fictional records. The API takes the workspace from the
				signed-in account and never from the request. Query filters hide other workspaces, and
				foreign keys that include the workspace stop records from linking across them.
			</p>
		</Decision>
		<Decision
			title="A day off marks visits instead of cancelling them"
			tradeOff="Somebody has to act. The conflict stays in the list until the visit moves or is cancelled."
			record="{repo}/docs/demo.md"
			recordLabel="Demo guide"
		>
			<p>
				When a provider takes a day off, visits on that day show up in a conflict list for the front
				desk. A person then finds a new time that works for the patient.
			</p>
		</Decision>
	</Stop>

	<Stop id="results" title="Results">
		<ul class="grid gap-8 md:grid-cols-3">
			{#each results as { value, text } (value)}
				<li class="border-t-[3px] border-ink pt-4">
					<p class="text-3xl font-black">{value}</p>
					<p class="mt-1">{text}</p>
				</li>
			{/each}
		</ul>
		<p class="prose mt-6">
			GitHub Actions runs both test suites on every pull request. This project isn’t load-tested, so
			there are no speed numbers here.
		</p>
	</Stop>

	<Stop id="next" title="What I’d improve">
		<ul class="prose list-disc space-y-2 pl-6">
			<li>Delete unused workspaces automatically. Today their number is only limited.</li>
			<li>Test it with many people booking at once, as I did with TradeWork.</li>
			<li>Share the rate limits between API instances. Today each instance counts on its own.</li>
		</ul>
	</Stop>
</CaseStudy>
