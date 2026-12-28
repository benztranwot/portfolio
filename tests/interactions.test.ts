import { expect, test, type Page } from '@playwright/test';
import { site } from '#lib/data/site.ts';

async function openHome(page: Page) {
	await page.goto('/');
	await page.locator('html[data-interactive]').waitFor();
}

test('the load test works with the keyboard', async ({ page }) => {
	await openHome(page);
	const steps = page.getByRole('group', { name: 'Recorded test data, step by step' });
	await steps.getByRole('radio', { name: 'Baseline' }).focus();
	await page.keyboard.press('ArrowRight');
	await expect(steps.getByRole('radio', { name: 'Indexes' })).toBeChecked();
	await expect(page.getByRole('heading', { name: 'Indexes and cursor paging' })).toBeVisible();
	await expect(page.locator('#load-test')).toContainText('23 ms');
});

test('the load test buttons stop at both ends', async ({ page }) => {
	await openHome(page);
	const next = page.getByRole('button', { name: 'Next step' });
	const previous = page.getByRole('button', { name: 'Previous step' });
	await previous.click();
	await expect(page.getByRole('radio', { name: 'Baseline' })).toBeChecked();
	await expect(previous).toBeDisabled();
	for (let step = 0; step < 5; step++) await next.click();
	await expect(page.getByRole('radio', { name: 'Less CPU' })).toBeChecked();
	await expect(next).toBeDisabled();
});

test('the next step stays on screen while its result changes', async ({ page }) => {
	await openHome(page);
	const next = page.getByRole('button', { name: 'Next step' });
	await next.evaluate((button) => button.scrollIntoView({ block: 'start', behavior: 'instant' }));
	await next.click();
	await expect(next).toBeInViewport();
	await expect(page.locator('#load-test li.limit')).toBeInViewport();
	await expect(page.getByRole('heading', { name: 'Twenty shared database' })).toBeInViewport();
});

test('the load test says that its data is recorded', async ({ page }) => {
	await openHome(page);
	await expect(page.locator('#load-test')).toContainText(
		'All tests ran on one computer in Docker, not on the live demo.'
	);
});

test('the chosen theme survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await openHome(page);
	await page.getByRole('button', { name: 'Switch between light and dark mode' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 19, 26)');
});

test('the email address can be copied', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await openHome(page);
	await page.getByRole('button', { name: 'Copy' }).click();
	await expect(page.getByRole('status')).toHaveText('Copied');
	expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
});

test('the first Tab stop skips to the content', async ({ page }) => {
	await openHome(page);
	await page.keyboard.press('Tab');
	const skip = page.getByRole('link', { name: 'Skip to content' });
	await expect(skip).toBeFocused();
	await expect(skip).toBeInViewport();
	await page.keyboard.press('Enter');
	await expect(page.locator('main')).toBeFocused();
});

test('nothing moves when reduced motion is on', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await openHome(page);
	await page.getByRole('button', { name: 'Next step' }).click();
	expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('demo links warn about the wake-up time', async ({ page }) => {
	for (const path of ['/work/tradework', '/work/clinic-management']) {
		await page.goto(path);
		await expect(page.locator('main')).toContainText('can take about a minute to wake up');
	}
});

test('TradeWork shows demo accounts next to its demo link', async ({ page }) => {
	for (const path of ['/', '/work/tradework']) {
		await page.goto(path);
		await expect(page.getByText('demo.client@example.com')).toBeVisible();
		await expect(page.getByText('demo.pro@example.com')).toBeVisible();
	}
});

test('the load test results are readable without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto('/work/tradework');
	await page.getByText('All steps in one table').click();
	await expect(page.getByRole('row', { name: /Connection pool/ })).toContainText('516 ms to 25 ms');
	await context.close();
});
