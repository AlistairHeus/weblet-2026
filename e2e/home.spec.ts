import { expect, test } from '@playwright/test';

/**
 * Smoke coverage for the kit demo page against the production preview.
 */
test.describe('home page', () => {
	test('renders the fluid-token demo shell', async ({ page }) => {
		await page.goto('/');

		await expect(page).toHaveTitle(/weblet-2026/i);
		await expect(
			page.getByRole('heading', {
				level: 1,
				name: 'Fluid tokens, closed components',
			}),
		).toBeVisible();
		await expect(
			page.getByRole('link', { name: 'Get started' }),
		).toBeVisible();
		await expect(page.getByRole('link', { name: 'Astro docs' })).toBeVisible();
		await expect(page.getByRole('main')).toBeVisible();
	});
});
