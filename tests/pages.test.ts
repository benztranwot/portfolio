import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
	{ path: '/', heading: 'Full-stack software engineer who measures what slows apps down' },
	{ path: '/work/tradework', heading: 'A marketplace, tested until it broke' },
	{ path: '/work/clinic-management', heading: 'Clinic scheduling without double bookings' },
	{ path: '/work/portfolio', heading: 'Rebuilding my 2023 portfolio' },
	{ path: '/archive', heading: 'Earlier work' }
];

for (const { path, heading } of pages) {
	test.describe(path, () => {
		test('loads without errors or sideways scrolling', async ({ page }) => {
			const errors: string[] = [];
			page.on('pageerror', (error) => errors.push(error.message));
			page.on('console', (message) => {
				if (message.type() === 'error') errors.push(message.text());
			});
			await page.goto(path);
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(overflow).toBe(0);
			expect(errors).toEqual([]);
		});

		for (const colorScheme of ['light', 'dark'] as const) {
			test(`has no accessibility violations in ${colorScheme} mode`, async ({ page }) => {
				await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
				await page.goto(path);
				const { violations } = await new AxeBuilder({ page }).analyze();
				expect(violations.map(({ id, nodes }) => [id, nodes.map(({ html }) => html)])).toEqual([]);
			});
		}

		test('has a title, description and social image', async ({ page, request }) => {
			await page.goto(path);
			await expect(page).toHaveTitle(/Quan Tran/);
			await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
			await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
				'href',
				`https://quantrantech.vercel.app${path}`
			);
			const image = await page.locator('meta[property="og:image"]').getAttribute('content');
			const response = await request.get(new URL(image ?? '').pathname);
			expect(response.headers()['content-type']).toBe('image/png');
		});
	});
}

test('every internal link works', async ({ page, request }) => {
	const links = new Set<string>();
	for (const { path } of pages) {
		await page.goto(path);
		const hrefs = await page
			.locator('a[href]')
			.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
		for (const href of hrefs) if (href.startsWith('http://localhost')) links.add(href);
	}
	expect(links.size).toBeGreaterThan(pages.length);
	for (const link of links) {
		const response = await request.get(link);
		expect(response.status(), link).toBe(200);
		const { hash } = new URL(link);
		if (hash) expect(await response.text(), link).toContain(`id="${hash.slice(1)}"`);
	}
});

test('an unknown address shows the 404 page', async ({ page }) => {
	const response = await page.goto('/no-such-page');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('This line ends here');
	await page.getByRole('link', { name: 'Go to the home page' }).click();
	await expect(page).toHaveURL('/');
});

test('the sitemap lists every page', async ({ request }) => {
	const xml = await (await request.get('/sitemap.xml')).text();
	for (const { path } of pages) {
		expect(xml).toContain(`<loc>https://quantrantech.vercel.app${path}</loc>`);
	}
});
