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
- [SECURITY.md](./SECURITY.md): vulnerability reporting and demo safety guidelines
- [CONTRIBUTING.md](./CONTRIBUTING.md): local setup and contribution guide

## Deployment Separation

Future website/documentation builds and demo builds should be built and deployed independently so internal QA resources (such as `demos/dev-demo`) are not copied into the public site bundle. When deploying any demo that uses WalletConnect, restrict your project ID using the [Reown domain allowlist](https://docs.reown.com/cloud/relay).

## License

The original source code in this repository is licensed under the [MIT License](./LICENSE).

Third-party dependencies, template icons, trademarks, and any future documentation/brand assets are excluded from the MIT grant and remain subject to their respective licenses. See [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md) for third-party license notices and copies, including:

> Portions © 2025 Reown, Inc. All Rights Reserved ([Reown Community License](./licenses/REOWN-COMMUNITY-LICENSE.md) / [WalletConnect Community License](./licenses/WALLETCONNECT-COMMUNITY-LICENSE.md))
