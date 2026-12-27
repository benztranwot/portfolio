<script lang="ts">
	import { page } from '$app/state';

	const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Something went wrong'} | Quan Tran</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="wrap py-14 md:py-24">
	<h1 class="max-w-[18ch] text-[clamp(2.125rem,5vw,3.75rem)] leading-[1.04]">
		{missing ? 'This line ends here' : 'This line is out of service'}
	</h1>
	<p class="mt-5 max-w-[56ch] text-lg text-soft">
		{missing
			? 'There is no page at this address. It may have moved when the site was rebuilt.'
			: 'Something went wrong on the server. Please try again in a moment.'}
	</p>
	<svg viewBox="0 0 700 60" class="mt-10 w-full max-w-3xl" aria-hidden="true">
		<path d="M20 30H430" stroke="var(--blue)" stroke-width="10" stroke-linecap="round" />
		<path d="M430 30H680" stroke="var(--rule)" stroke-width="10" stroke-dasharray="14 12" />
		<circle cx="20" cy="30" r="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="5" />
		<circle cx="225" cy="30" r="12" fill="var(--paper)" stroke="var(--ink)" stroke-width="5" />
		<path d="M430 8v44" stroke="var(--red)" stroke-width="10" stroke-linecap="round" />
	</svg>
	<ul class="mt-10 flex flex-wrap gap-2.5">
		<li><a class="pill pill-solid" href="/">Go to the home page</a></li>
		<li><a class="pill" href="/work/tradework">TradeWork</a></li>
		<li><a class="pill" href="/work/clinic-management">Clinic Management</a></li>
	</ul>
</div>
