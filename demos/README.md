# tronwallet-adapter demos

Demo applications for [tronwallet-adapter](https://github.com/tronweb3/tronwallet-adapter).

| Demo | What it shows | Start (from `demos/`) | URL |
| --- | --- | --- | --- |
| [`dev-demo`](./dev-demo) | Every adapter, signing, and the security config options | `pnpm dev` | http://localhost:3003 |
| [`react-ui/vite-app`](./react-ui/vite-app) | React hooks and UI components with Vite | `pnpm example` | http://localhost:5003 |
| [`react-ui/next-app`](./react-ui/next-app) | React hooks and UI components with Next.js | `pnpm --filter react-ui-next-app dev` | http://localhost:5002 |
| [`vue-ui/vite-app`](./vue-ui/vite-app) | Vue hooks and UI components with Vite | `pnpm --filter vite-app dev` | http://localhost:5003 |
| [`cdn-demo`](./cdn-demo) | Using the adapters' UMD bundles from plain `<script>` tags | Any static file server, see below | — |

`react-ui/vite-app` and `vue-ui/vite-app` both use port 5003, so run only one of them at a time.

## Setup

The demos install the published `@tronweb3/*` adapter packages from npm.

1. In this folder, run `nvm use` and then `pnpm install --frozen-lockfile`.
2. Start a demo with the command from the table above.

All Vite dev servers bind to `127.0.0.1` (localhost) by default. To expose a dev server on your LAN for mobile debugging, pass `-- --host` explicitly (for example, `pnpm dev -- --host`).

All demos default to testnets and should only be used with dedicated testnet wallets and test funds.

`demos/` is a pnpm workspace of its own: run every `pnpm` command from this folder, not from the repository root.

The demos pin exact `@tronweb3/*` versions. To pick up adapter releases, run `pnpm update --latest '@tronweb3/*'`, then review the changes to the `package.json` files and `pnpm-lock.yaml`. pnpm skips versions published less than 24 hours ago, so a release becomes available to the demos the day after it is published.

## Testing unreleased adapter changes

To try changes in a local checkout of [tronwallet-adapter](https://github.com/tronweb3/tronwallet-adapter) before they are published, build it (`pnpm install && pnpm build`, or `pnpm watch` while editing) and temporarily link the packages you need under `overrides` in [`pnpm-workspace.yaml`](./pnpm-workspace.yaml), with paths relative to this folder. For example:

```yaml
overrides:
    '@tronweb3/tronwallet-adapter-tronlink': 'link:../../tronwallet-adapter/packages/adapters/tronlink'
```

Then run `pnpm install`. Do not commit these links: they only resolve on a machine with the same folder layout.

## WalletConnect

The WalletConnect adapter needs a project ID from [Reown](https://cloud.reown.com). Copy the example file of the demo you run and fill in `VITE_WALLETCONNECT_PROJECT_ID` (`NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` for the Next.js app):

```bash
cp dev-demo/.env.example dev-demo/.env
cp react-ui/vite-app/.env.example react-ui/vite-app/.env
cp react-ui/next-app/.env.example react-ui/next-app/.env
cp vue-ui/vite-app/.env.example vue-ui/vite-app/.env
```

`.env` files are gitignored; never commit them.

Because the WalletConnect project ID is bundled into client-side code, always configure allowed origins in the [Reown Dashboard (domain allowlist)](https://docs.reown.com/cloud/relay) before deploying any demo publicly.

The UI component stylesheets (`@tronweb3/tronwallet-adapter-react-ui/style.css` and `@tronweb3/tronwallet-adapter-vue-ui/style.css`) `@import` the DM Sans font from Google Fonts, and `dev-demo/index.html` loads Roboto and Wix Madefor Display from there too, so every demo sends visitors' requests to Google. If a public deployment must not contact third parties, self-host the fonts and override those imports; the stylesheet import itself has to change in the `tronwallet-adapter` packages.

## Third-Party Notices

The demos include dependencies subject to additional license terms (including `@reown/appkit` and `@walletconnect/core`). See [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) for required copyright notices and license copies.

## cdn-demo

`cdn-demo` pins `@tronweb3/tronwallet-adapters` to version 1.3.2 and loads each adapter's UMD bundle from `node_modules`. It has no dev server. After `pnpm install`, serve the folder with any static file server, for example:

```bash
cd cdn-demo
python3 -m http.server 8080
```

Then open http://localhost:8080/tron/ for the TRON adapters or http://localhost:8080/evm/ for the EVM adapters.

## Scripts

| Script | What it does |
| --- | --- |
| `pnpm dev` | Start dev-demo |
| `pnpm example` | Start the React Vite demo |
| `pnpm build` | Build every demo |
| `pnpm lint` / `pnpm lint:fix` | Lint, or lint and fix, all demos |
