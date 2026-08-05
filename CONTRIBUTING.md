# Contributing to weblet-2026

Thanks for helping improve this project. This guide explains how to propose changes in a way that stays reviewable and consistent with the repository workflow.

## Code of conduct

Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md). By contributing, you agree to uphold it.

## Development setup

Requirements:

- Node.js `>=22.12.0`
- [pnpm](https://pnpm.io/) 10.x

```sh
pnpm install
pnpm dev
```

Useful commands:

| Command | Purpose |
| --- | --- |
| `pnpm check` | Typecheck the project with `astro check` |
| `pnpm build` | Produce a production build |
| `pnpm preview` | Preview the production build locally |

## Branch and pull request workflow

1. Create a focused branch from `main` (for example `feat/...`, `fix/...`, `docs/...`, `chore/...`).
2. Keep commits atomic and use [Conventional Commits](https://www.conventionalcommits.org/).
3. Open a pull request against `main`.
4. Ensure CI passes (`check` and `build`).
5. Keep the PR scoped to one concern so review stays tractable.

Do not push directly to `main`.

## Commit messages

Use this shape:

```text
type(scope): short summary

Optional body that explains why the change exists.
```

Common types: `feat`, `fix`, `docs`, `chore`, `ci`, `refactor`, `test`.

## Reporting issues

- Use the bug report template for defects.
- Use the feature request template for proposals.
- Include reproduction steps, expected behavior, and environment details when reporting bugs.

## Security

Do not file public issues for security vulnerabilities. Follow [SECURITY.md](SECURITY.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
