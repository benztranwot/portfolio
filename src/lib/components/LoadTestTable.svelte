<script lang="ts">
	import { formatMilliseconds, formatRequests, steps, type Metric } from '#lib/data/load-test.ts';

	function change(metric: Metric, format: (value: number) => string): string {
		if (metric.before === undefined) return format(metric.after);
		return `${format(metric.before)} to ${format(metric.after).replace('About', 'about')}`;
	}
</script>

<details class="mt-6">
	<summary class="w-fit cursor-pointer py-2 font-bold underline underline-offset-4">
		All steps in one table
	</summary>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div class="mt-3 overflow-x-auto" role="region" aria-label="Load test steps" tabindex="0">
		<table class="w-full min-w-[40rem] text-left">
			<thead>
				<tr class="border-b-[3px] border-ink">
					<th scope="col" class="py-2 pr-4">Step</th>
					<th scope="col" class="py-2 pr-4">Users</th>
					<th scope="col" class="py-2 pr-4">Requests per second</th>
					<th scope="col" class="py-2">Job feed p95</th>
				</tr>
			</thead>
			<tbody>
				{#each steps as step (step.id)}
					<tr class="border-b border-rule align-top">
						<th scope="row" class="py-3 pr-4 font-bold">{step.label}</th>
						<td class="py-3 pr-4">{step.load.split(':')[0]}</td>
						<td class="py-3 pr-4">
							{change(step.requestsPerSecond, (value) =>
								formatRequests(step.requestsPerSecond, value)
							)}
						</td>
						<td class="py-3">{change(step.feedP95, formatMilliseconds)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</details>
