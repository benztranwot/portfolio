<script lang="ts">
	const moments = [
		{ first: 'Books Jan 7, 8:00 AM', second: 'Books Jan 7, 8:00 AM' },
		{ first: 'Locks the provider’s calendar', second: 'Waits for the lock' },
		{ first: 'Checks the slot: free', second: 'Waits' },
		{ first: 'Saves and unlocks: booked', second: 'Gets the lock' },
		{ first: '', second: 'Checks the slot: taken' },
		{ first: '', second: 'Conflict: choose another time' }
	];
</script>

<figure>
	<table>
		<caption class="sr-only">
			Two requests for the same appointment slot, from top to bottom
		</caption>
		<thead>
			<tr>
				<th scope="col">Request A</th>
				<th scope="col">Request B</th>
			</tr>
		</thead>
		<tbody>
			{#each moments as { first, second }, index (index)}
				<tr>
					<td class={{ end: index === 3, past: index > 3 }}>{first}</td>
					<td class={{ wait: index === 1 || index === 2, refused: index === 5 }}>{second}</td>
				</tr>
			{/each}
		</tbody>
	</table>
	<figcaption class="mt-3 text-[0.9375rem] text-soft">
		What happens when two requests arrive together. An integration test sends both at once and
		expects one booking and one conflict.
	</figcaption>
</figure>

<style>
	table {
		width: 100%;
		max-width: 42rem;
		table-layout: fixed;
		border-collapse: collapse;
	}

	th {
		padding: 0 0.75rem 0.75rem 0;
		font-weight: 900;
		text-align: left;
	}

	td {
		position: relative;
		height: 3.25rem;
		padding: 0.25rem 0.75rem 0.25rem 2.25rem;
		line-height: 1.3;
		vertical-align: middle;
	}

	td::before {
		position: absolute;
		inset: 0 auto 0 0.4375rem;
		width: 0.5rem;
		background: var(--red);
		content: '';
	}

	td::after {
		position: absolute;
		top: 50%;
		left: 0;
		width: 1.375rem;
		height: 1.375rem;
		border: 4px solid var(--ink);
		border-radius: 999px;
		background: var(--paper);
		content: '';
		translate: 0 -50%;
	}

	tr:first-child td::before {
		top: 50%;
	}

	td.end {
		font-weight: 900;
	}

	td.end::before,
	tr:last-child td::before {
		bottom: 50%;
	}

	td.past::before,
	td.past::after {
		display: none;
	}

	td.wait {
		color: var(--soft);
	}

	td.wait::before {
		background: repeating-linear-gradient(var(--red) 0 6px, transparent 6px 11px);
	}

	td.wait::after {
		width: 0.875rem;
		height: 0.875rem;
		left: 0.25rem;
		border-width: 3px;
		border-color: var(--soft);
	}

	td.refused {
		font-weight: 900;
	}

	td.refused::after {
		background: var(--red);
	}
</style>
