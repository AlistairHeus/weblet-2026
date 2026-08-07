import { expect, test } from '@playwright/test';

/**
 * Smoke coverage for the Kartik portfolio home against the production preview.
 */
test.describe('home page', () => {
	test('renders the portfolio shell', async ({ page }) => {
		await page.goto('/');

		await expect(page).toHaveTitle(/Kartik/i);
		await expect(
			page.getByRole('heading', {
				level: 1,
				name: /Designing digital product with emphasis on visual design/i,
			}),
		).toBeVisible();
		await expect(
			page.getByRole('link', { name: "Let's Talk" }).first(),
		).toBeVisible();
		await expect(
			page.getByRole('heading', { level: 2, name: 'Selected works' }),
		).toBeVisible();
		await expect(page.getByRole('main')).toBeVisible();
		await expect(
			page.getByRole('contentinfo').getByText('kartik.'),
		).toBeVisible();
	});
});
