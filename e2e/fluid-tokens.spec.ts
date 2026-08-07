import { expect, test, type Page } from '@playwright/test';

/**
 * Continuous viewport widths used to prove fluid clamp() behavior.
 *
 * Values span phone → native 4K CSS width from `scripts/fluid-token-scale.json`.
 */
const FLUID_WIDTHS = [375, 768, 1024, 1440, 1920, 2560, 3840] as const;

/**
 * Parses a computed pixel CSS length into a number.
 *
 * @param value - CSS length such as `24px`.
 * @returns Numeric pixel value.
 */
const toPixels = (value: string): number => {
	const parsed = Number.parseFloat(value);
	if (!Number.isFinite(parsed)) {
		throw new Error(`Expected a pixel length, received: ${value}`);
	}
	return parsed;
};

/**
 * Reads fluid gutter and heading metrics from the home page.
 *
 * @param page - Playwright page.
 * @returns Padding and font-size in CSS pixels.
 */
const readFluidMetrics = async (
	page: Page,
): Promise<{ paddingLeft: number; headingFontSize: number }> => {
	const main = page.getByRole('main');
	const heading = page.getByRole('heading', { level: 1 });

	const paddingLeft = toPixels(
		await main.evaluate((element) => getComputedStyle(element).paddingLeft),
	);
	const headingFontSize = toPixels(
		await heading.evaluate((element) => getComputedStyle(element).fontSize),
	);

	return { paddingLeft, headingFontSize };
};

test.describe('fluid tokens across viewport widths', () => {
	test('gutter and type scale up through 4K then plateau', async ({
		page,
	}) => {
		const samples: Array<{
			width: number;
			paddingLeft: number;
			headingFontSize: number;
		}> = [];

		for (const width of FLUID_WIDTHS) {
			await page.setViewportSize({ width, height: 900 });
			await page.goto('/');
			const metrics = await readFluidMetrics(page);
			samples.push({ width, ...metrics });
		}

		for (let index = 1; index < samples.length; index += 1) {
			const previous = samples[index - 1];
			const current = samples[index];

			expect(
				current.paddingLeft,
				`gutter at ${current.width}px should be >= gutter at ${previous.width}px`,
			).toBeGreaterThanOrEqual(previous.paddingLeft - 0.05);

			expect(
				current.headingFontSize,
				`heading at ${current.width}px should be >= heading at ${previous.width}px`,
			).toBeGreaterThanOrEqual(previous.headingFontSize - 0.05);
		}

		const phone = samples[0];
		const desktop = samples.find((sample) => sample.width === 1920);
		const fourK = samples.find((sample) => sample.width === 3840);

		expect(desktop).toBeDefined();
		expect(fourK).toBeDefined();

		expect(desktop!.paddingLeft).toBeGreaterThan(phone.paddingLeft);
		expect(desktop!.headingFontSize).toBeGreaterThan(phone.headingFontSize);
		expect(fourK!.paddingLeft).toBeGreaterThan(desktop!.paddingLeft);
		expect(fourK!.headingFontSize).toBeGreaterThan(desktop!.headingFontSize);

		await page.setViewportSize({ width: 4200, height: 900 });
		await page.goto('/');
		const beyondFourK = await readFluidMetrics(page);

		expect(beyondFourK.paddingLeft).toBeCloseTo(fourK!.paddingLeft, 1);
		expect(beyondFourK.headingFontSize).toBeCloseTo(fourK!.headingFontSize, 1);
	});
});
