# Third-Party Notices

This repository (`tronwallet-adapter-site`) is licensed under the [MIT License](./LICENSE). The MIT License applies to the original source code created in this repository and does **not** grant rights to third-party dependencies, third-party trademarks, logos, or external assets.

## Reown & WalletConnect SDKs

Portions © 2025 Reown, Inc. All Rights Reserved

The demo applications in `demos/` depend on `@tronweb3/tronwallet-adapter-walletconnect` / `@tronweb3/tronwallet-adapters` and `@walletconnect/sign-client` / `@walletconnect/modal`, which include or require:

- `@reown/appkit` (1.8.20) — governed by the **Reown Community License Agreement** ([full license copy](./licenses/REOWN-COMMUNITY-LICENSE.md)).
- `@walletconnect/core` (2.23.7, 2.23.9) and related WalletConnect packages — governed by the **WalletConnect Community License Agreement** ([full license copy](./licenses/WALLETCONNECT-COMMUNITY-LICENSE.md)).

If you deploy or redistribute any website, application, or package built from this repository that incorporates or requires Reown AppKit or WalletConnect SDKs, you must comply with the applicable terms of those agreements, including Section 2(a) (copyright notice, license copy availability, and branding requirements), Section 2(b) (network connection requirements), Section 2(d) (trademark usage guidelines), and Section 3 (commercial usage thresholds).

## buffer-polyfill (CDN demo)

`demos/cdn-demo/tron/index.html` loads [`buffer-polyfill@6.0.3`](https://www.npmjs.com/package/buffer-polyfill/v/6.0.3) (MIT) at runtime from jsDelivr, pinned with Subresource Integrity. It is not stored in this repository. The file is a rebuilt bundle of:

- [`buffer`](https://github.com/feross/buffer) 6.0.3 — MIT, Copyright (c) Feross Aboukhadijeh, and other contributors.
- [`ieee754`](https://github.com/feross/ieee754) 1.2.1 — BSD-3-Clause, Copyright 2008 Fair Oaks Labs, Inc.
- [`base64-js`](https://github.com/beatgammit/base64-js) 1.5.1 — MIT, Copyright (c) 2014 Jameson Little.

The full license texts are in [`licenses/BUFFER-POLYFILL-LICENSES.md`](./licenses/BUFFER-POLYFILL-LICENSES.md).

## EthereumJS (MPL-2.0)

The production bundles of `demos/dev-demo`, `demos/react-ui/vite-app` and `demos/vue-ui/vite-app` include unmodified code from `@ethereumjs/tx`, `@ethereumjs/util` and `@ethereumjs/rlp`. These come in through the `@tronweb3` adapter packages (for example `@tronweb3/tronwallet-adapter-ledger-evm`) and are licensed under the **Mozilla Public License 2.0** ([full license copy](./licenses/MPL-2.0.txt)). Their Source Code Form is available from the [ethereumjs-monorepo](https://github.com/ethereumjs/ethereumjs-monorepo) and from the npm packages:

- `@ethereumjs/tx` 4.2.0, 5.4.0
- `@ethereumjs/util` 8.1.0, 9.1.0
- `@ethereumjs/rlp` 4.0.1, 5.0.2

If you distribute a build that includes these files, keep this notice and the license copy available to recipients.

## Demo Images

- `demos/dev-demo/src/images/bg.png` — background image from the [`tronweb3/tronwallet-adapter`](https://github.com/tronweb3/tronwallet-adapter) repository (MIT, Copyright (c) 2022-present tronweb3), added there in commit `fa5cd23` and copied here byte for byte.
- `https://walletadapter.org/logo.png` — TronWallet Adapter logo, loaded at runtime by the dev-demo QR code modal from the project's official website. It is not stored in this repository.

## Framework & Template Assets

The demo applications include default starter icons from their upstream frameworks:

- `demos/react-ui/vite-app/public/vite.svg` and `demos/vue-ui/vite-app/public/vite.svg` — Vite logo (MIT License / Vite project branding).
- `demos/react-ui/vite-app/src/assets/react.svg` — React logo (Meta Open Source / React branding).
- `demos/vue-ui/vite-app/src/assets/vue.svg` — Vue.js logo (Vue.js branding).
- `demos/react-ui/next-app/public/vercel.svg` and `demos/react-ui/next-app/public/favicon.ico` — Next.js / Vercel starter template assets.

## Trademarks & Visual Assets

All third-party product names, wallet names, logos, and trademarks referenced or displayed in the demos belong to their respective owners and are not covered by the MIT License. Any future documentation or website content added to this repository may specify separate licensing terms for prose and brand assets.
