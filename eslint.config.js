import path from 'node:path';
import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tailwind from 'eslint-plugin-tailwindcss';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import noRawSpacingClasses from './eslint/no-raw-spacing-classes.mjs';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

/**
 * ESLint flat config for Astro + Tailwind v4.
 *
 * Tailwind rules point at the CSS theme entry so closed fluid tokens are the
 * only valid spacing/type values agents can use.
 */
export default [
	{
		ignores: [
			'dist/**',
			'.astro/**',
			'node_modules/**',
			'test-results/**',
			'playwright-report/**',
			'blob-report/**',
		],
	},
	js.configs.recommended,
	...tseslint.configs.recommended,
	...astro.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs,ts,tsx}'],
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
		},
	},
	{
		...tailwind.configs.recommended,
		files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,astro}'],
		settings: {
			...(tailwind.configs.recommended.settings ?? {}),
			tailwindcss: {
				...(tailwind.configs.recommended.settings?.tailwindcss ?? {}),
				cssConfigPath: path.join(rootDir, 'src/styles/global.css'),
				callees: ['cx'],
				classRegex: '^(class|className)$',
			},
		},
		rules: {
			...(tailwind.configs.recommended.rules ?? {}),
			'tailwindcss/no-arbitrary-value': 'error',
			'tailwindcss/no-custom-classname': 'error',
			'tailwindcss/no-contradicting-classname': 'error',
			'tailwindcss/enforces-shorthand': 'warn',
			'tailwindcss/classnames-order': 'off',
		},
	},
	{
		files: ['**/*.{js,mjs,cjs,ts,tsx,jsx,astro}'],
		rules: {
			'no-restricted-syntax': [
				'error',
				{
					selector: "JSXAttribute[name.name='style']",
					message: 'Use design tokens and utilities, not inline styles.',
				},
			],
		},
	},
	{
		files: ['src/pages/**/*.{astro,ts,tsx}', 'src/components/**/*.{astro,ts,tsx}', 'src/layouts/**/*.{astro,ts,tsx}', 'src/lib/**/*.{ts,tsx}'],
		plugins: {
			weblet: {
				rules: {
					'no-raw-spacing-classes': noRawSpacingClasses,
				},
			},
		},
		rules: {
			'weblet/no-raw-spacing-classes': 'error',
		},
	},
];
