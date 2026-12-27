<script lang="ts">
	function toggle() {
		const root = document.documentElement;
		const current =
			root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
		const next = current === 'dark' ? 'light' : 'dark';
		root.dataset.theme = next;
		try {
			localStorage.setItem('theme', next);
		} catch {
			// The choice still applies to this visit when storage is blocked.
		}
	}
</script>

<button type="button" onclick={toggle} aria-label="Switch between light and dark mode">
	<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
		<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.5" />
		<path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
	</svg>
</button>

<style>
	button {
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		border-radius: 999px;
		cursor: pointer;
	}

	button:hover {
		background: var(--panel);
	}
</style>
