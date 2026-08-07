# Agent guidelines

## Design system loop

1. Spacing, type, and color must come from theme tokens in `src/styles/global.css` and `src/styles/tokens.css`. Do not use arbitrary Tailwind values (`p-[13px]`, `text-[15px]`) or raw hex in components.
2. Prefer existing kit components in `src/components/` (`Gutter`, `Section`, `Stack`, `Heading`, `Text`, `Button`, `TextLink`) before creating new UI.
3. Size and tone go through closed props (`variant`, `size`, `gutter`, `role`, `level`). Do not add open `class` overrides for spacing or typography on kit components.
4. If you must use classes directly, prefer semantic utilities from `src/styles/utilities.css` and closed space steps from `src/styles/space-utilities.css`:
   - Space: `gap-md`, `py-md`, `px-lg`, `mx-sm`, … (steps `xs`–`3xl`) — **never** numeric `gap-8` / `py-16`
   - Layout: `section-y-*`, `gutter-x-*`
   - Type: `heading-*`, `type-*`, `measure-*`
   - Controls: `btn`, `text-link`, `focus-ring`
5. Prefer full-bleed layouts with fluid gutters. Use `measure-*` / `type-lede` / `type-body` for **line length**, not page-wide `max-w-*` shells.
6. After changing `scripts/fluid-token-scale.json`, run `pnpm tokens:generate`. Do not hand-edit `src/styles/tokens.css` or `src/styles/space-utilities.css`.
7. Before considering work done, run `pnpm check`, `pnpm lint`, and `pnpm build`, and fix every failure. After UI or token changes, also run `pnpm test:e2e` against a fresh build.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

- Project README: design tokens and component kit
- Astro docs: https://docs.astro.build
