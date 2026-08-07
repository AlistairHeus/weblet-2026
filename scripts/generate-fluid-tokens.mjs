/**
 * Generates Utopia-style fluid clamp() tokens and closed space utilities.
 *
 * Source of truth: ./fluid-token-scale.json
 * Outputs:
 *   - ../src/styles/tokens.css
 *   - ../src/styles/space-utilities.css
 *
 * Do not hand-edit the generated CSS. Re-run this script after changing the scale.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const scalePath = join(__dirname, "fluid-token-scale.json");
const tokensPath = join(__dirname, "..", "src", "styles", "tokens.css");
const spaceUtilitiesPath = join(
  __dirname,
  "..",
  "src",
  "styles",
  "space-utilities.css",
);

/**
 * @typedef {{ min: number, max: number }} SizeRange
 * @typedef {{
 *   viewport: { min: number, max: number },
 *   spacing: Record<string, SizeRange>,
 *   gutter: Record<string, SizeRange>,
 *   measure: Record<string, string>,
 *   space: Record<string, string>,
 *   text: Record<string, SizeRange>,
 *   leading: Record<string, number>,
 *   tracking: Record<string, string>,
 *   fontWeight: Record<string, number>,
 * }} FluidTokenScale
 */

/** Named space step → CSS property for closed directional utilities. */
const SPACE_PROPERTIES = [
  ["gap", "gap"],
  ["p", "padding"],
  ["px", "padding-inline"],
  ["py", "padding-block"],
  ["pt", "padding-top"],
  ["pb", "padding-bottom"],
  ["pl", "padding-left"],
  ["pr", "padding-right"],
  ["m", "margin"],
  ["mx", "margin-inline"],
  ["my", "margin-block"],
  ["mt", "margin-top"],
  ["mb", "margin-bottom"],
  ["ml", "margin-left"],
  ["mr", "margin-right"],
];

/**
 * Formats a number for CSS, trimming floating noise.
 * @param {number} value
 * @param {number} [digits]
 */
const formatNumber = (value, digits = 4) => {
  const rounded = Number(value.toFixed(digits));
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

/**
 * Builds a Utopia-style clamp() from px sizes across a viewport range.
 * @param {number} minPx
 * @param {number} maxPx
 * @param {number} minViewport
 * @param {number} maxViewport
 */
const toFluidClamp = (minPx, maxPx, minViewport, maxViewport) => {
  if (minPx === maxPx) {
    return `${formatNumber(minPx / 16)}rem`;
  }

  const slope = (maxPx - minPx) / (maxViewport - minViewport);
  const interceptPx = minPx - slope * minViewport;
  const preferred = `${formatNumber(interceptPx / 16)}rem + ${formatNumber(slope * 100, 3)}vw`;
  const minRem = `${formatNumber(Math.min(minPx, maxPx) / 16)}rem`;
  const maxRem = `${formatNumber(Math.max(minPx, maxPx) / 16)}rem`;

  return `clamp(${minRem}, ${preferred}, ${maxRem})`;
};

/**
 * @param {string} name
 * @param {string} value
 * @param {number} [pad]
 */
const themeLine = (name, value, pad = 0) =>
  `${" ".repeat(pad)}--${name}: ${value};`;

/** @type {FluidTokenScale} */
const scale = JSON.parse(readFileSync(scalePath, "utf8"));
const { viewport } = scale;

for (const [step, spacingKey] of Object.entries(scale.space ?? {})) {
  if (!(spacingKey in scale.spacing)) {
    throw new Error(
      `space.${step} references missing spacing.${spacingKey}`,
    );
  }
}

const spacingLines = Object.entries(scale.spacing).map(([step, range]) =>
  themeLine(
    `spacing-${step}`,
    toFluidClamp(range.min, range.max, viewport.min, viewport.max),
    2,
  ),
);

const gutterLines = Object.entries(scale.gutter ?? {}).map(([step, range]) =>
  themeLine(
    `gutter-${step}`,
    toFluidClamp(range.min, range.max, viewport.min, viewport.max),
    2,
  ),
);

const measureLines = Object.entries(scale.measure ?? {}).map(([step, value]) =>
  themeLine(`measure-${step}`, value, 2),
);

const textLines = Object.entries(scale.text).map(([step, range]) =>
  themeLine(
    `text-${step}`,
    toFluidClamp(range.min, range.max, viewport.min, viewport.max),
    2,
  ),
);

const leadingLines = Object.entries(scale.leading).map(([step, value]) =>
  themeLine(`leading-${step}`, String(value), 2),
);

const trackingLines = Object.entries(scale.tracking).map(([step, value]) =>
  themeLine(`tracking-${step}`, value, 2),
);

const fontWeightLines = Object.entries(scale.fontWeight).map(([step, value]) =>
  themeLine(`font-weight-${step}`, String(value), 2),
);

const tokensCss = `/*
 * GENERATED FILE — do not hand-edit.
 *
 * Source: scripts/fluid-token-scale.json
 * Regenerate: pnpm tokens:generate
 *
 * Fluid values use clamp() across ${viewport.min}px -> ${viewport.max}px viewports.
 */

@theme {
  /* Replace Tailwind's dynamic spacing multiplier with an explicit fluid scale. */
  --spacing: initial;
${spacingLines.join("\n")}

  /* Page-margin gutters (separate from spacing — large spacing steps are for media). */
${gutterLines.join("\n")}

  /* Line-length measure for prose (ch), not page shells. */
${measureLines.join("\n")}

  /* Replace default type sizes with a fluid type scale. */
  --text-*: initial;
${textLines.join("\n")}

  /* Unitless ratios / em tracking scale with font-size automatically. */
${leadingLines.join("\n")}
${trackingLines.join("\n")}
${fontWeightLines.join("\n")}
}
`;

const spaceUtilityBlocks = Object.entries(scale.space ?? {}).flatMap(
  ([step, spacingKey]) =>
    SPACE_PROPERTIES.map(
      ([prefix, property]) => `@utility ${prefix}-${step} {
  ${property}: var(--spacing-${spacingKey});
}
`,
    ),
);

const spaceCss = `/*
 * GENERATED FILE — do not hand-edit.
 *
 * Source: scripts/fluid-token-scale.json → space
 * Regenerate: pnpm tokens:generate
 *
 * Closed directional space steps (gap-md, py-md, mx-lg, …).
 * Prefer these over numeric Tailwind spacing (gap-8, py-16).
 */

${spaceUtilityBlocks.join("\n")}`;

writeFileSync(tokensPath, tokensCss, "utf8");
writeFileSync(spaceUtilitiesPath, spaceCss, "utf8");
console.log(`Wrote ${tokensPath}`);
console.log(`Wrote ${spaceUtilitiesPath}`);
