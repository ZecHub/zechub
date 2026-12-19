# How to run Zakura on Akash Network

Step-by-step path for a **Zakura** Zcash full node using the [awesome-akash zcash-zakura](https://github.com/akash-network/awesome-akash/tree/master/zcash-zakura) template.

Zakura is a consensus-compatible Zcash node (forked from Zebra) with faster sync, native pruning, and snapshot bootstrap. This template pins **`zakuracore/zakura:1.8.1`** (digest-pinned; do not use `:latest` or `1.1.1`). **That release has halted on Mainnet** (after block 3,643,309 on December 5, 2026, like every 1.8.x release), and a restarted container goes straight back into the halt. Until the template is bumped, change the image line before you deploy: see [Keep the node release current](#keep-the-node-release-current).

### What you get

- Mainnet P2P: container **8233**, published globally (see port mapping below)
- Persistent pruned state (64 GiB default) with Valar snapshot bootstrap on first start
- Prometheus **9999** and health **8080** (internal, no public URI)
- JSON-RPC **8232** internal for colocated **lightwalletd**; LWD listens on container **9067** and is published globally

Feature flags in the SDL (true/false): `ENABLE_METRICS`, `ENABLE_HEALTH`, `ENABLE_RPC`, `ENABLE_LIGHTWALLETD`. Cookie auth is off when lightwalletd is on, because lightwalletd cannot read cookie files.

### Which site to use (payments)

The SDL is the same. The two Akash web UIs differ in **how you pay**.

| Site | Payments | Wallet |
| --- | --- | --- |
| [console.akash.network](https://console.akash.network) | Traditional web checkout (card / fiat rails Console offers) | Console account |
| [air.akash.network](https://air.akash.network) | Native Akash chain payments (AKT / ACT) | **Keplr** |

Use **Air** when you want to pay with Keplr on-chain. Use **Console** when you want a conventional web payment flow. Do not expect Keplr native settlement on Console.

### Deploy

**Web payments (Console)**

[![Deploy on Akash Console](https://raw.githubusercontent.com/akash-network/console/refs/heads/main/apps/deploy-web/public/images/deploy-with-akash-btn.svg)](https://console.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

**Native Akash payments with Keplr (Air)**

[Open this template on Air](https://air.akash.network/new-deployment?step=edit-deployment&templateId=akash-network-awesome-akash-zcash-zakura)

1. Open the matching link above (Console or Air).
2. On Air, connect **Keplr** and confirm you have AKT/ACT for deposit and lease. On Console, complete the web checkout the UI presents.
3. Load `zcash-zakura/deploy.yaml` if it is not already filled in.
4. Deposit, accept a bid, wait for the lease.
5. Logs should show snapshot download (first start) then `zakurad start`.
6. Open **Leases → URIs**. Use the host:port the provider assigned, not 8233 or 9067 on the public IP.

### How Akash publishes ports

SDL `port` / `as` (8233, 9067, 8232) are **container** ports. Zakura still listens on 8233; lightwalletd on 9067; RPC on 8232 for the LWD sidecar (`zakura:8232`).

They are **not** the ports on the provider's public IP.

**Default (this template):** no dedicated IP. Each `global: true` TCP expose is mapped to a **random high port** on a shared provider host. Console/Air list them as lease URIs, for example:

```
zakura-8233: provider.example:31482
lightwalletd-9067: provider.example:32011
```

Peers dial the **8233** URI (`provider.example:31482`). Compact wallets use the **9067** URI (TLS off unless you terminate TLS yourself). Set `ZAKURA_NETWORK__EXTERNAL_ADDR` to the mapped P2P URI, not `:8233`.

**Internal** exposes (`8232` RPC, `9999` metrics, `8080` health) stay on the deployment network. No public URI.

**Dedicated IPs** (`endpoints` / `kind: ip`) are a paid extra and are **not** in this template. They can pin a public IP and sometimes the `as` port. Add that only if you need a stable `host:8233`.

### Archive vs pruned

Default is **pruned** (~11 GiB snapshot, 64 GiB disk). For full history set `SNAPSHOT_KIND=archive`, raise disk to 350 GiB+, and set `ZAKURA_STATE__STORAGE_MODE=archive`.

### Keep the node release current

Every Zakura and Zebra release stops itself on Mainnet at an end-of-support height, so a pinned template needs a bump before that block. As of December 16, 2026:

| Service | Template pin | Halts | Use instead |
| --- | --- | --- | --- |
| `zakura` | `1.8.1` | halted after block 3,643,309 (December 5); 1.9.0 also halted, after block 3,660,343 (December 10) | [1.10.1](https://github.com/zakura-core/zakura/releases/tag/v1.10.1) (or 1.10.0), supported until block 3,728,739 (around December 28); 1.9.x halted after block 3,678,627 (December 15) and can't follow NU8, which activates at block 3,685,000 (around December 17) |
| `lightwalletd` | `v0.6.1` | stops syncing at NU8 (block 3,685,000): v0.6.3 and earlier can't parse V7 transactions | [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) (December 16), the first release with NU8 support; it keeps the cached blocks below the NU8 height, so no resync |

In the Console or Air SDL editor, replace the two `image:` lines. Change the tag and the digest together: with `@sha256:` the digest decides which image runs. Both digests are the multi-arch indexes from Docker Hub:

```yaml
    image: zakuracore/zakura:1.10.1@sha256:cab0773346655cb68415c65be0881330454a6d1881a99180c40d8a9e67345353
    image: electriccoinco/lightwalletd:v0.7.0@sha256:7b85f1503cccbe3f20715f13252b540fe7e411f359c590f84ee93e7047edbbfe
```

For a running deployment, use **Update** with the edited SDL rather than closing the lease: the persistent volume belongs to the lease, so a new deployment starts over from the snapshot.

- **1.9.x upgrades the database one way.** Its first start on a 1.8 state converts it to format v32 and moves finalized transaction bodies to static files, so keep some free space on the volume. Older releases can't open the converted state; going back means a fresh snapshot sync. 1.9.2 and later convert it once more, to format 35, in the same one-way manner.
- **Releases are short-lived** (1.9.1 and 1.9.3 halted around December 15, 1.10.x halts around December 28), and 1.9.0 dropped the end-of-support opt-out. Check [Zakura's releases](https://github.com/zakura-core/zakura/releases) before each cutoff and update the deployment again.

### Related

- [Zebra on Akash](/guides/akash-network-zebra) — Zcash Foundation `zebrad` (full history, no snapshot)
- [Thus Spoke Zakura on Akash](/guides/thus-spoke-zakura-akash) — Regtest dashboard + app (v0.4.1)
- Zakura source: [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- Snapshots: [zakura.com/snapshots/](https://zakura.com/snapshots/)
