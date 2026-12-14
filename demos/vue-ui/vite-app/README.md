# vue-ui vite-app

A Vue 3 + Vite demo of `@tronweb3/tronwallet-adapter-vue-hooks` and `@tronweb3/tronwallet-adapter-vue-ui`. It has three parts:

- **Vue UI**: the ready-made wallet button and selection modal.
- **Hooks**: connecting, disconnecting and signing messages and transactions with the Vue hooks directly.
- **EVM**: the EVM adapters.

## Start

Set up the demos first (see [`demos/README.md`](../../README.md)), then from `demos/`:

```bash
cp vue-ui/vite-app/.env.example vue-ui/vite-app/.env   # add your WalletConnect project ID
pnpm --filter vite-app dev
```

Open http://localhost:5003. The React Vite demo uses the same port, so run only one of them at a time.

| Script | What it does |
| --- | --- |
| `dev` | Start the dev server on port 5003 |
| `build` | Build for production |
| `preview` | Serve the production build |
