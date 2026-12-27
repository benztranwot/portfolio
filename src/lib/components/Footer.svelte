<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import ContactLinks from './ContactLinks.svelte';

	let copied = $state(false);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(site.email);
			copied = true;
			setTimeout(() => (copied = false), 4000);
		} catch {
			copied = false;
		}
	}
</script>

<footer id="contact" class="border-t border-rule">
	<div class="wrap grid gap-8 py-14 md:grid-cols-2 md:py-20">
		<div>
			<h2 class="text-4xl md:text-5xl">Hiring? Email me.</h2>
			<p class="mt-4 max-w-[48ch] text-lg text-soft">
				I’m looking for a full-stack software engineering job, and I’d love to hear about your team.
				I’m authorized to work in the U.S. without sponsorship and open to relocation.
			</p>
		</div>
		<div class="flex flex-col items-start gap-5 md:justify-self-end">
			<p class="flex flex-wrap items-center gap-x-4 gap-y-2">
				<a class="text-xl text-link break-all" href="mailto:{site.email}">{site.email}</a>
				<button type="button" class="pill cursor-pointer" onclick={copyEmail}>Copy</button>
				<span role="status" class="font-semibold">{copied ? 'Copied' : ''}</span>
			</p>
			<ContactLinks email={false} />
		</div>
	</div>
	<p class="wrap pb-8 text-[0.9375rem] text-soft">
		Built with SvelteKit and TypeScript. <a class="underline" href="/work/portfolio">
			How this site was rebuilt
		</a>
	</p>
</footer>
