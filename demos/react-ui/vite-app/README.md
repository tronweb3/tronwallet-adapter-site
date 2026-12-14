# react-ui vite-app

A React + Vite demo of `@tronweb3/tronwallet-adapter-react-hooks` and `@tronweb3/tronwallet-adapter-react-ui`: the ready-made wallet buttons and selection modal, signing messages and transactions, and the EVM adapters. TronWeb points at the Nile testnet.

See the [react-ui README](https://github.com/tronweb3/tronwallet-adapter/blob/main/packages/react/react-ui/README.md) for the components themselves.

## Start

Set up the demos first (see [`demos/README.md`](../../README.md)), then from `demos/`:

```bash
cp react-ui/vite-app/.env.example react-ui/vite-app/.env   # add your WalletConnect project ID
pnpm example
```

Open http://localhost:5003. The Vue Vite demo uses the same port, so run only one of them at a time.

| Script | What it does |
| --- | --- |
| `dev` | Start the dev server on port 5003 |
| `build` | Build for production |
| `preview` | Serve the production build |
