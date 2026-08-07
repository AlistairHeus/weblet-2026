/**
 * Closed visual variant maps for the Astro component kit.
 *
 * Values are semantic `@utility` bundles from `src/styles/utilities.css`.
 * Do not add arbitrary Tailwind values or ad-hoc utility stacks here.
 */

/** Horizontal gutter scale for full-bleed layouts. */
export const gutterSizeClass = {
	sm: 'gutter-x-sm',
	md: 'gutter-x-md',
	lg: 'gutter-x-lg',
	xl: 'gutter-x-xl',
} as const;

/** Vertical section rhythm paired with gutters. */
export const sectionSizeClass = {
	sm: 'section-y-sm',
	md: 'section-y-md',
	lg: 'section-y-lg',
} as const;

/** Closed flex/grid stack gaps — prefer over raw `gap-*`. */
export const stackSizeClass = {
	xs: 'stack-xs',
	sm: 'stack-sm',
	md: 'stack-md',
	lg: 'stack-lg',
	xl: 'stack-xl',
	'2xl': 'stack-2xl',
	'3xl': 'stack-3xl',
} as const;

/** Display heading sizes (independent of semantic heading level). */
export const headingSizeClass = {
	sm: 'heading-sm',
	md: 'heading-md',
	lg: 'heading-lg',
	xl: 'heading-xl',
	'2xl': 'heading-2xl',
	display: 'heading-display',
} as const;

/** Closed body/eyebrow/lede text roles. */
export const textRoleClass = {
	eyebrow: 'type-eyebrow',
	title: 'type-title',
	meta: 'type-meta',
	lede: 'type-lede',
	body: 'type-body',
} as const;

/** Button visual tones. */
export const buttonVariantClass = {
	primary: 'btn-primary',
	secondary: 'btn-secondary',
	ghost: 'btn-ghost',
} as const;

/** Button density scale. */
export const buttonSizeClass = {
	sm: 'btn-sm',
	md: 'btn-md',
	lg: 'btn-lg',
	icon: 'btn-icon',
} as const;

/** Shared button structural styles. */
export const buttonBaseClass = 'btn';

/** Shared interactive focus treatment. */
export const focusRingClass = 'focus-ring';

/** Text link treatment for inline and nav use. */
export const textLinkClass = 'text-link';

/** Gutter size prop values. */
export type GutterSize = keyof typeof gutterSizeClass;

/** Section size prop values. */
export type SectionSize = keyof typeof sectionSizeClass;

/** Stack gap prop values. */
export type StackSize = keyof typeof stackSizeClass;

/** Heading size prop values. */
export type HeadingSize = keyof typeof headingSizeClass;

/** Text role prop values. */
export type TextRole = keyof typeof textRoleClass;

/** Button variant prop values. */
export type ButtonVariant = keyof typeof buttonVariantClass;

/** Button size prop values. */
export type ButtonSize = keyof typeof buttonSizeClass;
