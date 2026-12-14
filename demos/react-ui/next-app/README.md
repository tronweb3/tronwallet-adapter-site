# react-ui next-app

A [Next.js](https://nextjs.org/) demo of `@tronweb3/tronwallet-adapter-react-hooks` and `@tronweb3/tronwallet-adapter-react-ui`: the ready-made wallet buttons and selection modal, plus signing messages and transactions, in a Next.js app. TronWeb points at the Nile testnet.

See the [react-ui README](https://github.com/tronweb3/tronwallet-adapter/blob/main/packages/react/react-ui/README.md) for the components themselves.

## Start

Set up the demos first (see [`demos/README.md`](../../README.md)), then from `demos/`:

```bash
cp react-ui/next-app/.env.example react-ui/next-app/.env   # add your WalletConnect project ID
pnpm --filter react-ui-next-app dev
```

Open http://localhost:5002.

| Script | What it does |
| --- | --- |
| `dev` | Start the dev server on port 5002 |
| `build` | Build for production |
| `start` | Serve the production build on port 5002 |
