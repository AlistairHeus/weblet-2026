/**
 * Closed visual variant maps for the Astro component kit.
 *
 * Values reference fluid theme utilities from `src/styles/tokens.css`.
 * Do not add arbitrary Tailwind values here.
 */

/** Horizontal gutter scale for full-bleed layouts. */
export const gutterSizeClass = {
	sm: 'px-4',
	md: 'px-8',
	lg: 'px-16',
} as const;

/** Vertical section rhythm paired with gutters. */
export const sectionSizeClass = {
	sm: 'py-8',
	md: 'py-12',
	lg: 'py-16',
} as const;

/** Display heading sizes (independent of semantic heading level). */
export const headingSizeClass = {
	sm: 'text-lg font-semibold leading-tight tracking-tight',
	md: 'text-xl font-semibold leading-tight tracking-tight',
	lg: 'text-2xl font-bold leading-tight tracking-tight',
	xl: 'text-3xl font-bold leading-tight tracking-tight',
} as const;

/** Button visual tones. */
export const buttonVariantClass = {
	primary:
		'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-ring',
	secondary:
		'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-ring',
	ghost:
		'bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-ring',
} as const;

/** Button density scale. */
export const buttonSizeClass = {
	sm: 'h-8 px-3 text-sm gap-1',
	md: 'h-9 px-4 text-sm gap-2',
	lg: 'h-10 px-6 text-base gap-2',
} as const;

/** Shared interactive focus treatment. */
export const focusRingClass =
	'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

/** Text link treatment for inline and nav use. */
export const textLinkClass =
	'font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

/** Gutter size prop values. */
export type GutterSize = keyof typeof gutterSizeClass;

/** Section size prop values. */
export type SectionSize = keyof typeof sectionSizeClass;

/** Heading size prop values. */
export type HeadingSize = keyof typeof headingSizeClass;

/** Button variant prop values. */
export type ButtonVariant = keyof typeof buttonVariantClass;

/** Button size prop values. */
export type ButtonSize = keyof typeof buttonSizeClass;
