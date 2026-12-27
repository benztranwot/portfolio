<script lang="ts">
	import {
		barWidth,
		formatMilliseconds,
		formatRequests,
		stations,
		steps,
		type Metric
	} from '#lib/data/load-test.ts';

	const id = $props.id();
	let selected = $state(steps[1].id);
	let moved = $state(false);

	const index = $derived(steps.findIndex((step) => step.id === selected));
	const step = $derived(steps[index]);
	const stop = $derived(stations.indexOf(step.limitedBy[0]) / (stations.length - 1));

	const route = $derived(
		stations.map((station) => ({
			station,
			name: station === 'API' && step.apiInstances > 1 ? `API ×${step.apiInstances}` : station,
			running: step.running.includes(station),
			limit: step.limitedBy.includes(station)
		}))
	);

	function go(offset: number) {
		selected = steps[index + offset].id;
		moved = true;
	}
</script>

{#snippet metric(name: string, value: Metric, hint: string, format: (value: number) => string)}
	<div>
		<h4 class="font-bold">{name} <span class="font-normal text-soft">{hint}</span></h4>
		<dl class="mt-2 grid gap-2">
			{#if value.before !== undefined}
				<div>
					<dt class="sr-only">Before</dt>
					<dd class="text-soft">
						{format(value.before)} before<span
							class="bar before"
							style:width="{barWidth(value.before, value)}%"
						></span>
					</dd>
				</div>
			{/if}
			<div>
				<dt class="sr-only">{value.before === undefined ? 'Measured' : 'After'}</dt>
				<dd class="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-black">
					{format(value.after)}
					{#if value.before !== undefined}
						<span class="bar" style:width="{barWidth(value.after, value)}%"></span>
					{/if}
				</dd>
			</div>
		</dl>
	</div>
{/snippet}

<div class="rounded-2xl border-2 border-rule p-[clamp(1rem,3vw,2.25rem)]">
	<fieldset>
		<legend class="mb-3 font-bold">Recorded test data, step by step</legend>
		<div class="flex flex-wrap gap-2">
			{#each steps as { id: value, label } (value)}
				<label class="choice">
					<input
						type="radio"
						name="{id}-step"
						{value}
						bind:group={selected}
						onchange={() => (moved = true)}
					/>
					{label}
				</label>
			{/each}
		</div>
	</fieldset>

	<div class="mt-4 flex gap-2.5">
		<button type="button" class="pill" disabled={index === 0} onclick={() => go(-1)}>
			Previous step
		</button>
		<button type="button" class="pill" disabled={index === steps.length - 1} onclick={() => go(1)}>
			Next step
		</button>
	</div>

	<div class="route-frame">
		{#key selected}
			<div class={['route', { moved }]} style:--stop={stop}>
				<div class="track"></div>
				{#each { length: 7 }, dot (dot)}
					<span class="dot" style:--delay="{dot * 0.2}s"></span>
				{/each}
				<ol>
					{#each route as { station, name, running, limit } (station)}
						<li class={{ limit, idle: !running }}>
							<span class="node"></span>
							<span class="name">{name}</span>
							<span class="state">{limit ? 'Bottleneck' : running ? '' : 'Not used yet'}</span>
						</li>
					{/each}
				</ol>
			</div>
		{/key}
	</div>

	<div aria-live="polite" aria-atomic="true" class="border-t-[3px] border-ink pt-5">
		<h3 class="text-2xl md:text-3xl">{step.title}</h3>
		<p class="mt-1.5 text-soft">{step.load}</p>
		<div class="mt-6 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1.15fr)_repeat(2,minmax(0,1fr))]">
			<div class="grid max-w-[60ch] content-start gap-4 max-lg:order-last">
				{#if step.change}
					<p><strong>What changed.</strong> {step.change}</p>
				{/if}
				<p>
					<strong class="text-red">
						{step.change ? 'The next bottleneck.' : 'The bottleneck.'}
					</strong>
					{step.bottleneck}
				</p>
				<p>
					<a class="text-link" href={step.report}>
						Read the test report<span class="sr-only">: {step.title}</span>
					</a>
				</p>
			</div>
			{@render metric('Requests per second', step.requestsPerSecond, '', (value) =>
				formatRequests(step.requestsPerSecond, value)
			)}
			{@render metric('Job feed p95', step.feedP95, 'lower is better', formatMilliseconds)}
		</div>
	</div>
</div>
<p class="mt-4 max-w-[78ch] text-[0.9375rem] text-soft">
	Recorded in December 2026, not live. All tests ran on one computer in Docker, not on the live
	demo. Each result comes from three 2-minute runs. The setup grew from 3 to 8 CPUs and each step
	has its own number of users, so compare the values inside a step, not across steps. p95 means that
	95% of requests were at least this fast.
</p>

<style>
	.choice {
		display: inline-flex;
		min-height: 2.75rem;
		align-items: center;
		padding: 0.375rem 1rem;
		border: 2px solid var(--rule);
		border-radius: 999px;
		font-weight: 700;
		cursor: pointer;
	}

	.choice:hover {
		border-color: var(--ink);
	}

	.choice:has(:checked) {
		border-color: var(--ink);
		background: var(--ink);
		color: var(--paper);
	}

	.choice:has(:focus-visible) {
		outline: 3px solid var(--blue);
		outline-offset: 3px;
	}

	.choice input {
		position: absolute;
		opacity: 0;
		pointer-events: none;
	}

	button {
		cursor: pointer;
	}

	button:disabled {
		opacity: 0.45;
		cursor: default;
	}

	.bar {
		display: block;
		height: 0.75rem;
		min-width: 3px;
		margin-top: 0.25rem;
		border-radius: 2px;
		background: var(--blue);
	}

	.bar.before {
		background: var(--soft);
	}

	.route-frame {
		container-type: inline-size;
		padding-block: 1.75rem 1.25rem;
	}

	.route {
		--length: 17.5rem;
		position: relative;
	}

	.track {
		position: absolute;
		top: 1.25rem;
		left: 1.125rem;
		width: 0.625rem;
		height: var(--length);
		border-radius: 999px;
		background: var(--blue);
	}

	ol {
		position: relative;
		display: grid;
		grid-auto-rows: 3.5rem;
	}

	li {
		display: grid;
		grid-template-columns: 2.875rem auto 1fr;
		align-items: center;
		column-gap: 0.75rem;
		height: 2.875rem;
		font-weight: 700;
	}

	.node {
		position: relative;
		width: 1.625rem;
		height: 1.625rem;
		border: 4px solid var(--ink);
		border-radius: 999px;
		background: var(--paper);
		justify-self: center;
	}

	.idle .node {
		width: 1rem;
		height: 1rem;
		border: 3px solid var(--blue);
	}

	.idle {
		font-weight: 500;
		color: var(--soft);
	}

	.limit .node {
		box-shadow: 0 0 0 0.625rem var(--red);
	}

	.limit .name {
		font-weight: 900;
	}

	.state {
		font-size: 0.9375rem;
	}

	.limit .state {
		color: var(--red);
		font-weight: 900;
	}

	.dot {
		display: none;
	}

	@media (prefers-reduced-motion: no-preference) {
		.moved .dot {
			position: absolute;
			top: 1.1875rem;
			left: 1.0625rem;
			display: block;
			width: 0.75rem;
			height: 0.75rem;
			border-radius: 999px;
			background: var(--paper);
			border: 2px solid var(--ink);
			opacity: 0;
			animation: travel 2.8s var(--delay) linear;
		}
	}

	@keyframes travel {
		0% {
			translate: 0 0;
			opacity: 1;
		}

		25% {
			translate: 0 calc(var(--stop) * var(--length) * 0.88);
		}

		65% {
			translate: 0 calc(var(--stop) * var(--length));
		}

		99% {
			translate: 0 var(--length);
			opacity: 1;
		}

		100% {
			translate: 0 var(--length);
			opacity: 0;
		}
	}

	@container (min-width: 44rem) {
		.route {
			--length: calc(100cqw * 5 / 6);
		}

		.track {
			top: 2.875rem;
			left: calc(100cqw / 12);
			width: var(--length);
			height: 0.625rem;
		}

		.moved .dot {
			top: 2.8125rem;
			left: calc(100cqw / 12 - 0.375rem);
			animation-name: travel-across;
		}

		ol {
			grid-auto-rows: auto;
			grid-template-columns: repeat(6, 1fr);
		}

		li {
			grid-template-columns: 1fr;
			grid-template-rows: 1.75rem 2.875rem 1.75rem;
			height: auto;
			text-align: center;
		}

		.node {
			grid-row: 2;
		}

		.name {
			grid-row: 1;
		}
	}

	@keyframes travel-across {
		0% {
			translate: 0 0;
			opacity: 1;
		}

		25% {
			translate: calc(var(--stop) * var(--length) * 0.88) 0;
		}

		65% {
			translate: calc(var(--stop) * var(--length)) 0;
		}

		99% {
			translate: var(--length) 0;
			opacity: 1;
		}

		100% {
			translate: var(--length) 0;
			opacity: 0;
		}
	}
</style>
