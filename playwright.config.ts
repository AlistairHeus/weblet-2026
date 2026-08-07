import { defineConfig, devices } from '@playwright/test';

const isCi = Boolean(process.env.CI);
const baseURL = 'http://127.0.0.1:4321';

/**
 * Playwright config for production-preview e2e checks.
 *
 * CI builds first, then this config serves `dist/` via `astro preview`.
 */
export default defineConfig({
	testDir: './e2e',
	fullyParallel: true,
	forbidOnly: isCi,
	retries: isCi ? 2 : 0,
	workers: isCi ? 1 : undefined,
	reporter: isCi ? [['github'], ['list']] : 'list',
	timeout: 30_000,
	use: {
		baseURL,
		trace: 'on-first-retry',
		screenshot: 'only-on-failure',
	},
	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
		},
	],
	webServer: {
		command: 'pnpm preview --host 127.0.0.1 --port 4321',
		url: baseURL,
		reuseExistingServer: !isCi,
		timeout: 120_000,
	},
});
