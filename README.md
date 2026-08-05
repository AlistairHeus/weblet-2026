# weblet-2026

Astro template for non-SPA designer websites — portfolios, business sites, and interactive experiences. HTML-first, with optional islands later for motion or WebGL.

## Stack

- [Astro](https://astro.build/) 7
- TypeScript 6
- Tailwind CSS v4
- pnpm

No React runtime. Upcoming: fluid token scale, a small Astro component kit, and lint/CI gates that reject off-system values.

## Design system

Theme tokens live in [`src/styles/global.css`](src/styles/global.css). Reusable UI should be Astro components under `src/components/`.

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
| `pnpm build` | Build for production |
| `pnpm preview` | Preview the production build |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch/PR workflow, commit conventions, and local checks. Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Report vulnerabilities privately. See [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
