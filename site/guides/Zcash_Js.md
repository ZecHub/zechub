# Zcash JS Developer Guide

**zcash.js** (`@zcashlabs/zcash.js`) is an experimental TypeScript/JavaScript SDK released by Zcash Labs on 26 October 2026. It lets developers build wallets, light clients, dashboards, and applications that interact with the Zcash network from Node.js and the browser.

> **Status**: Experimental (v2.0.1, 15 December 2026). Persistent Node wallets currently require Linux + `flock`. Complete live-browser send/receive and historical wallet-database migration are not yet fully qualified. Always check the official documentation before production use.

## What the SDK Provides

- `createPublicClient` — stateless JSON-RPC queries and transaction observation
- `createLightClient` — lightwallet queries and streams (native gRPC on Node, gRPC-Web in the browser)
- `createWalletClient` — local accounts, scanning, proposals, signing, submission, and recorded payment recovery
- Exact `bigint` amounts, network validation, viewing/address tools, and PCZT utilities
- Bundled baseline wallet engine and workers (no separate Rust installation required)

## Installation

Use **Node.js 22.23.4+, 24.22.1+ or 26.12.1+**, the first versions on each line with the fix for the Brotli decoder flaw CVE-2026-111497. Older Node 22.3+ runs with a `ZCASHJS_NODE_SECURITY` warning.

```bash
npm install @zcashlabs/zcash.js
```

**Mainnet wallets need 2.0.1 or newer.** NU8 activated at block 3,685,000 on 17 December 2026. Older versions don't know this on Mainnet: they fail to connect to current servers, and nodes refuse the transactions they build. A wallet created with 0.1.3 or older does not open in 2.0.1 (`NETWORK_MISMATCH`); restore it from its mnemonic into a new storage path. Later wallets are updated on first open and older versions can't read them afterwards, so back up the wallet directory first. See the [changelog](https://github.com/zcashlabs/zcashjs/blob/main/CHANGELOG.md).

- Prefer TypeScript with ESM (`"type": "module"` in `package.json`).
- Browser applications work through a modern ESM bundler. The bundler will emit lazy WASM and worker files — these must be deployed with your application. With Vite 8, set `build.assetsInlineLimit` to `0` and test the built app: with the default setting, and on Vite's dev server, opening a wallet fails with `RUNTIME_UNAVAILABLE`. With webpack 5, exclude the package's `.mjs` files from minification or turn minimization off. esbuild does not emit the WASM and worker files, so copy `node_modules/@zcashlabs/zcash.js/dist/src/runtime/assets/wallet` to `assets/wallet` next to the bundle. Otherwise opening a wallet fails with the same error.

## First Chain Query (No Wallet)

```ts
import { createLightClient } from '@zcashlabs/zcash.js';

const light = await createLightClient('https://lightwalletd.testnet.cipherscan.app:443', {
  network: 'testnet',
});

const tip = await light.getTip();
console.log(tip.height, tip.hash);
```

- zcash.js 2.0.1 refuses servers that run lightwalletd 0.7.0, including `zec.rocks` and `testnet.zec.rocks`, with `PROTOCOL_MISMATCH`. On 29 December 2026 `https://lightwalletd.mainnet.cipherscan.app:443` worked for Mainnet.
- The server in this example sends no CORS headers, so the example runs on Node but not in a browser.
- Omitting the `network` option defaults to mainnet (provide a matching endpoint).
- A `createPublicClient` is also available for pure JSON-RPC usage.

## Opening a Wallet

```ts
import { createWalletClient } from '@zcashlabs/zcash.js';

const wallet = await createWalletClient('https://lightwalletd.testnet.cipherscan.app:443', {
  network: 'testnet',
  storage: { kind: 'node-filesystem', path: './my-wallet' }, // Linux only for durable storage
});

try {
  const accounts = await wallet.accounts.list();
  console.log(accounts);
} finally {
  await wallet.close();
}
```

### Storage Options

| Environment     | Storage option                                      |
|-----------------|-----------------------------------------------------|
| Node (durable)  | `{ kind: 'node-filesystem', path: './my-wallet' }`  |
| Browser         | `{ kind: 'browser-opfs', name: 'my-wallet' }`       |
| Disposable      | `{ kind: 'memory' }`                                |

**Important defaults** (as of v2.0.1):

- Spending and change are Ironwood-only by default. A restored wallet's Sapling and transparent funds count in `amounts.total`, but a payment that needs them fails with `INSUFFICIENT_FUNDS` until you open the wallet with a [`transactionPolicy`](https://zcashlabs.github.io/zcashjs/api/proposals.html) that allows those pools. Since NU8, one payment can't combine Sapling with other funds
- Old Orchard funds (`amounts.unsupportedLegacy`) are in the total too, but the SDK can't spend them. To move them, restore the same mnemonic in another wallet, for example Zkool 6.42.0
- Fee rule: ZIP-317
- Confirmations: 3 trusted / 3 untrusted
- Always call `wallet.sync()` before proposing a payment

## High-Level Wallet Workflow

1. Add an account and attach its signer. New account: call `wallet.sync()` first, then `wallet.accounts.create()`. Restored account: call `wallet.accounts.import()` with a `birthday` from `resolveBirthday()`; no sync is needed first
   - Its `firstScanHeight` must be at or before the wallet's first payment: older shielded funds are left out without a warning. If you don't know the height, use 419200 on Mainnet, where Sapling started
   - Don't use `'fullScan'` in 2.0.1. It asks for the state of block 0, which lightwalletd 0.7.0 and the Mainnet server above refuse, so the sync stops with `TRANSPORT_ERROR` and shows only part of the balance. If that happened, import again into a new storage path
2. Call `wallet.sync()` to scan for the account
3. Request a receive address (prefer Unified / Ironwood)
4. Create a proposal → review it → call `wallet.send()`
5. Watch for confirmation or use recorded operations for recovery after a restart

The application owns the mnemonic bytes. Clear them from memory when they are no longer needed. Always present a clear approval UI that shows every recipient, amount, fee, pool, and expiry.

See the official [Wallet walkthrough](https://zcashlabs.github.io/zcashjs/api/walkthrough.html) for a complete working example.

## Platform Notes & Current Limitations

| Capability            | Node                              | Browser                          |
|-----------------------|-----------------------------------|----------------------------------|
| Package               | Node 22.23.4+ / 24.22.1+ / 26.12.1+ + ESM | Modern ESM bundler + WebAssembly |
| Light queries         | Native gRPC                       | gRPC-Web + CORS                  |
| Durable storage       | Linux + `flock` only              | OPFS (secure context)            |
| Disposable storage    | memory                            | memory                           |

Additional limitations:

- Persistent Node storage is currently Linux-only
- No managed secret vault, remote proving service, or hardware-signer integration yet
- Node, browser (OPFS) and React Native storage can be encrypted at rest, but only if the app supplies an encryption key
- Sapling proving parameters (about 51 MB) are not bundled; Ironwood-only wallets never load them. Node downloads them on first use and checks them against pinned hashes. Browser apps can't use the default host: serve the two files with the app and pass `proving: downloadedProving({ baseUrl })`, where `baseUrl` is a full `https:` URL ending in `/` (`http:` only on localhost); or install `@zcashlabs/zcash.js-sapling-params`, import `saplingParams` from it and pass `proving: packagedProving(saplingParams)`. Both functions come from `@zcashlabs/zcash.js`. The package also works offline
- Do not open the same wallet storage from multiple processes or browser tabs concurrently
- Always close the wallet cleanly with `await wallet.close()`

## Next Steps

- Official installation & first request: [Installation](https://zcashlabs.github.io/zcashjs/api/installation.html)
- Opening and configuring a wallet: [Open a wallet](https://zcashlabs.github.io/zcashjs/api/wallet-runtime.html)
- Full workflow: [Wallet walkthrough](https://zcashlabs.github.io/zcashjs/api/walkthrough.html)
- API reference: [API Reference](https://zcashlabs.github.io/zcashjs/api/reference.html)
- Platform limits: [Node and browser setup](https://zcashlabs.github.io/zcashjs/api/platforms.html)


## Official Resources

- Developer book: [https://zcashlabs.github.io/zcashjs/](https://zcashlabs.github.io/zcashjs/)
- GitHub repository: [https://github.com/zcashlabs/zcashjs](https://github.com/zcashlabs/zcashjs)
- npm package: `@zcashlabs/zcash.js`


---

*This guide is based on `@zcashlabs/zcash.js@2.0.1` (15 December 2026). The SDK is under active development — always prefer the official documentation for the latest API and limitations.*
