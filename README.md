# weblet-2026

Astro template for non-SPA designer websites — portfolios, business sites, and interactive experiences. HTML-first, with optional islands later for motion or WebGL.

## Stack

- [Astro](https://astro.build/) 7
- TypeScript 6
- Tailwind CSS v4
- pnpm

No React runtime. ESLint rejects arbitrary Tailwind values and unknown class names.

## Design system

| Layer | Location |
| --- | --- |
| Color / radius theme | [`src/styles/global.css`](src/styles/global.css) |
| Fluid spacing / type scale | [`src/styles/tokens.css`](src/styles/tokens.css) (generated) |
| Scale source of truth | [`scripts/fluid-token-scale.json`](scripts/fluid-token-scale.json) |
| Semantic utilities | [`src/styles/utilities.css`](src/styles/utilities.css) |
| Component kit | [`src/components/`](src/components/) |
| Variant maps | [`src/lib/component-variants.ts`](src/lib/component-variants.ts) |

### Fluid tokens

Spacing and type tokens use `clamp()` across **375px → 3840px** (phone → native 4K width). Utilities like `p-4` and `text-lg` scale continuously — no breakpoint prefixes. Prefer full-bleed layouts with fluid gutters (`Gutter` / `Section`, or `px-4` / `px-8`) over cookie-cutter `max-w-*` shells.

Do not hand-edit `tokens.css`.

```sh
# After changing scripts/fluid-token-scale.json
pnpm tokens:generate
```

The spacing scale is closed (`--spacing: initial`). Only the steps defined in the scale JSON are valid — no default Tailwind 0.25rem ladder.

Above 3840px CSS width, values plateau at their max. (OS display scaling means many “4K” setups are closer to 2560 CSS px and still sit on the slope.)

### Component kit

Reuse these before inventing markup:

| Component | Role |
| --- | --- |
| `Gutter` | Full-bleed horizontal padding |
| `Section` | Gutter + vertical rhythm |
| `Heading` | Semantic heading + closed type size |
| `Button` | Button or link with `variant` / `size` |
| `TextLink` | Inline text link |

Tone and density go through props (`variant`, `size`, `gutter`). Do not open-code spacing/type stacks on kit components.

### Semantic utilities

When you need a class directly (outside a kit component), use one semantic utility instead of a stack:

| Utility | Replaces |
| --- | --- |
| `gutter-x-md` | `px-8` |
| `section-y-lg` | `py-16` |
| `heading-xl` | `text-3xl font-bold leading-tight tracking-tight` |
| `btn btn-primary btn-md focus-ring` | button structure + tone + density + focus |
| `text-link` | inline link underline/focus treatment |

Defined in [`src/styles/utilities.css`](src/styles/utilities.css) via Tailwind v4 `@utility`.

### End-to-end checks

Playwright covers the production preview (`pnpm build` then `pnpm test:e2e`):

- Home-page smoke (heading, CTAs, main landmark)
- Fluid token matrix at 375 / 768 / 1024 / 1440 / 1920 / 2560 / 3840 — gutter padding and heading size must grow across the range and plateau above 3840

```sh
pnpm build
pnpm test:e2e
```

First-time local setup also needs Chromium:

```sh
pnpm exec playwright install chromium
```

## Requirements

- Node.js `>=22.12.0`
- pnpm 10.x

## Getting started

```sh
pnpm install
pnpm dev
```

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm check` | Typecheck with `astro check` |
| `pnpm lint` | ESLint (Tailwind token gates + Astro) |
| `pnpm test:e2e` | Playwright e2e against production preview |
| `pnpm tokens:generate` | Regenerate fluid tokens from the scale JSON |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview the production build |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch/PR workflow, commit conventions, and local checks. Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
