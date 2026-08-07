/**
 * Bans numeric Tailwind spacing utilities in app code.
 *
 * Prefer closed steps from space-utilities.css (`gap-md`, `py-md`, `mx-lg`).
 * Numeric classes remain valid inside `src/styles/**` where those utilities are defined.
 */

const RAW_SPACING =
	/\b(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|ml|mr|gap|space-x|space-y)-\d+\b/;

/**
 * @param {string} value
 * @returns {boolean}
 */
const hasRawSpacing = (value) => RAW_SPACING.test(value);

/**
 * @type {import('eslint').Rule.RuleModule}
 */
const rule = {
	meta: {
		type: 'problem',
		docs: {
			description:
				'Disallow numeric spacing utilities; use closed gap/p/m steps instead.',
		},
		schema: [],
		messages: {
			rawSpacing:
				'Use closed space steps (gap-md, py-md, mx-lg), not numeric spacing ({{sample}}).',
		},
	},
	create(context) {
		/**
		 * @param {import('estree').Node} node
		 * @param {string} value
		 */
		const reportIfNeeded = (node, value) => {
			const match = value.match(RAW_SPACING);
			if (!match) {
				return;
			}
			context.report({
				node,
				messageId: 'rawSpacing',
				data: { sample: match[0] },
			});
		};

		return {
			/**
			 * @param {import('estree').Literal} node
			 */
			Literal(node) {
				if (typeof node.value === 'string' && hasRawSpacing(node.value)) {
					reportIfNeeded(node, node.value);
				}
			},
			/**
			 * @param {import('estree').TemplateElement} node
			 */
			TemplateElement(node) {
				if (hasRawSpacing(node.value.raw)) {
					reportIfNeeded(node, node.value.raw);
				}
			},
		};
	},
};

export default rule;
