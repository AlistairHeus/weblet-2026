/**
 * Joins truthy class name segments into a single string.
 *
 * Prefer closed `variant` / `size` props on kit components over open class lists.
 *
 * @param parts - Class names or falsy values to omit.
 * @returns A space-separated class string.
 */
export const cx = (...parts: Array<string | false | null | undefined>): string =>
	parts.filter(Boolean).join(' ');
