# weblet-2026

Astro template for non-SPA designer websites — portfolios, business sites, and interactive experiences. HTML-first, with optional islands later for motion or WebGL.

## Stack

- [Astro](https://astro.build/) 7
- TypeScript 6
- Tailwind CSS v4
- pnpm

No React runtime. Upcoming: a small Astro component kit and lint/CI gates that reject off-system values.

## Design system

| Layer | Location |
| --- | --- |
| Color / radius theme | [`src/styles/global.css`](src/styles/global.css) |
| Fluid spacing / type scale | [`src/styles/tokens.css`](src/styles/tokens.css) (generated) |
| Scale source of truth | [`scripts/fluid-token-scale.json`](scripts/fluid-token-scale.json) |

Spacing and type tokens use `clamp()` across **375px → 3840px** (phone → native 4K width). Utilities like `p-4` and `text-lg` scale continuously — no breakpoint prefixes. Prefer full-bleed layouts with fluid gutters (`px-4`, `px-8`, …) over cookie-cutter `max-w-*` shells.

Do not hand-edit `tokens.css`.

```sh
# After changing scripts/fluid-token-scale.json
pnpm tokens:generate
```

The spacing scale is closed (`--spacing: initial`). Only the steps defined in the scale JSON are valid — no default Tailwind 0.25rem ladder.

Above 3840px CSS width, values plateau at their max. (OS display scaling means many “4K” setups are closer to 2560 CSS px and still sit on the slope.)

Reusable UI should be Astro components under `src/components/`.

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
| `pnpm tokens:generate` | Regenerate fluid tokens from the scale JSON |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview the production build |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch/PR workflow, commit conventions, and local checks. Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
