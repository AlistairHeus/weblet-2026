# weblet-2026

Astro-based design-system starter focused on fluid design tokens, accessible components, and agent-safe constraints.

## Stack

- [Astro](https://astro.build/) 7
- TypeScript 6
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com/) (`base-lyra`, preset `b3lCJ10Cm`)
- React 19 (for shadcn components)
- pnpm

Upcoming: fluid token scale and lint/CI gates that reject off-system values.

## Design system

- Theme CSS: [`src/styles/global.css`](src/styles/global.css)
- shadcn config: [`components.json`](components.json)
- Inspect with `pnpm dlx shadcn@latest info`
- Add components with `pnpm dlx shadcn@latest add <component>`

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
