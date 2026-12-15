# Contributing to tronwallet-adapter-site

Thank you for your interest in contributing to `tronwallet-adapter-site`!

## Prerequisites

- **Node.js** and **pnpm** matching the versions in [`demos/package.json`](./demos/package.json) (`engines`) and [`demos/.nvmrc`](./demos/.nvmrc).
- Run all `pnpm` commands from inside the `demos/` directory, not the repository root.

```bash
cd demos
nvm use
pnpm install --frozen-lockfile
```

## Development Workflow

1. Fork the repository and create a branch from `main`.
2. Make your changes and run verification checks from `demos/`:
   ```bash
   pnpm lint
   pnpm build
   ```
3. Ensure your commits do not include:
   - `.env` files or personal/production secrets
   - Local `link:` overrides in `demos/pnpm-workspace.yaml`
   - Sensitive console logs (such as WalletConnect pairing URIs or raw signed transactions)
   - Unattributed third-party vendored bundles
4. Open a pull request describing what changed, why, and how you tested it.

## Commit Privacy & Hygiene

- Consider using your GitHub `noreply` email address for commits if you prefer not to expose a personal email address in public Git history.
- Keep demo changes scoped to testnets by default; never hardcode real funds, mainnet-only transactions, or unverified external scripts without integrity checks.

## Reporting Security Issues

Please see [`SECURITY.md`](./SECURITY.md) — do not open public issues for security vulnerabilities.

## License

By contributing to this repository, you agree that your contributions will be licensed under the [MIT License](./LICENSE).
