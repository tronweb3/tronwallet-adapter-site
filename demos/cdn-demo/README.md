# TronWallet CDN Demo

This project shows how to use `tronwallet-adapter` UMD bundles directly from plain `<script>` tags with vanilla JS / Vue in the browser.

## Start

Set up the demos first (see [`demos/README.md`](../README.md)), then serve this folder with any static file server:

```bash
cd cdn-demo
python3 -m http.server 8080
```

Open http://localhost:8080/tron/ for the TRON adapters or http://localhost:8080/evm/ for the EVM adapters.

> **Safety notes:**
> - Always use a dedicated testnet wallet and test funds. Both demos restrict transfers to allowlisted testnets by default.
> - Dependencies (`vue`, `tronweb`, and `@tronweb3/*`) are loaded locally from `node_modules` where possible. If you load any third-party script from an external CDN in your own deployment, pin exact versions and verify Subresource Integrity (SRI) or self-host the bundle.

## Usage in your own page

1. Install the adapter package(s) you need — either individual adapter packages (as used in [`tron/index.html`](./tron/index.html) and [`evm/index.html`](./evm/index.html)) or the all-in-one `@tronweb3/tronwallet-adapters` bundle:

```bash
npm i @tronweb3/tronwallet-adapter-tronlink
# or install all adapters together:
npm i @tronweb3/tronwallet-adapters
```

2. Add the UMD script in your HTML `<head>` tag (adjust the relative path to match your HTML file):

```html
<!-- Individual adapter -->
<script src="../node_modules/@tronweb3/tronwallet-adapter-tronlink/lib/umd/index.js"></script>

<!-- Or all-in-one bundle -->
<script src="../node_modules/@tronweb3/tronwallet-adapters/lib/umd/index.js"></script>
```

3. Access the adapter from `window`:

```js
const { TronLinkAdapter } = window['@tronweb3/tronwallet-adapter-tronlink'];
const tronlinkAdapter = new TronLinkAdapter({
    openAppWithDeeplink: true,
    openUrlWhenWalletNotFound: false,
    checkTimeout: 3000,
});
```

See the [tronwallet-adapter repository](https://github.com/tronweb3/tronwallet-adapter) for more details.

## WalletConnectAdapter

If you want to use `WalletConnectAdapter`, also install `@walletconnect/sign-client`:

```bash
npm i @walletconnect/sign-client
```

And add its UMD script before the adapter bundle:

```diff
+ <script src="../node_modules/@walletconnect/sign-client/dist/index.umd.js"></script>
<script src="../node_modules/@tronweb3/tronwallet-adapters/lib/umd/index.js"></script>
```
