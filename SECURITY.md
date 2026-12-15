# Security Policy

## Scope

This repository (`tronwallet-adapter-site`) contains demo applications and companion web materials for [`tronwallet-adapter`](https://github.com/tronweb3/tronwallet-adapter).

- For vulnerabilities in the **demo applications or website** in this repository, follow the reporting process below.
- For vulnerabilities in the **adapter SDK packages** (`@tronweb3/tronwallet-adapter-*`, `@tronweb3/abstract-adapter-*`), please report them to the [`tronwallet-adapter`](https://github.com/tronweb3/tronwallet-adapter) repository's security contact.

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues or pull requests.**

Instead, please report them privately via GitHub Security Advisories on this repository (`Security` → `Advisories` → `Report a vulnerability`), or contact the maintainers directly through the security channel listed in the `tronweb3` GitHub organization.

When reporting a vulnerability, please include:

- A clear description of the issue and potential impact.
- Affected files, demos, or deployment URLs.
- Step-by-step reproduction instructions or a minimal proof of concept.
- Any suggested mitigations or fixes (optional).

We will acknowledge receipt as soon as possible and coordinate a fix and disclosure timeline with you.

## Demo & Wallet Safety Guidelines

- The demos in `demos/` are for development and integration testing only. **Always use dedicated testnet wallets and test funds** when trying signing or transaction flows.
- `demos/dev-demo` is an internal QA sandbox and should not be deployed as a public end-user site.
- Never commit `.env` files, private keys, mnemonics, WalletConnect pairing URIs, or signed raw transactions.
- When deploying any demo that uses WalletConnect / Reown, configure domain allowlists for your project ID in the [Reown Dashboard](https://cloud.reown.com).
