# tronwallet-adapter-site

Companion repository for [tronwallet-adapter](https://github.com/tronweb3/tronwallet-adapter), the wallet adapters that connect TRON dApps to wallets such as TronLink, MetaMask, OKX Wallet, TokenPocket, Ledger and WalletConnect.

It holds the material that lives beside the adapter packages rather than inside them: runnable demos today, and the open-source documentation and website later.

## Contents

| Directory | What it holds | Status |
| --- | --- | --- |
| [`demos/`](./demos) | Demo apps for the adapters, React and Vue hooks and UI components, and the UMD bundles | Available |


## Demos

The demos install the adapter packages from npm, so nothing else needs to be cloned:

```bash
cd demos
nvm use
pnpm install
pnpm dev        # dev-demo at http://localhost:3003
```

See [`demos/README.md`](./demos/README.md) for every demo and how to run it.

## Requirements

- Node.js and pnpm at the versions in [`demos/package.json`](./demos/package.json) (`engines`); [nvm](https://github.com/nvm-sh/nvm) picks the Node version up from `demos/.nvmrc`.

## Related

- [tronwallet-adapter](https://github.com/tronweb3/tronwallet-adapter): the adapter packages


## License

[MIT](./LICENSE)
