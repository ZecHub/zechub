<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zecstack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zecstack: Run a ztreamer Light Wallet Server on Kubernetes

[zecstack](https://github.com/zcashlabs/zecstack) is [Zcash Labs](/zcash-organizations/zcash-labs)' Helm chart for running a Zcash light wallet server on Kubernetes, published under the MIT licence. It deploys [ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs' Rust indexer and light wallet server (the software behind the public fastz.cash network, see [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)), together with a [Zakura](/zcash-tech/zakura-node) full node. Optional parts add Wallet PIR, snapshot restore, TLS through Traefik and cert-manager, failover between regions, and Prometheus and Grafana monitoring.

This page follows chart **0.28.0** (December 28, 2026). The first tagged release was 0.24.0 (December 2, 2026). The chart's [README](https://github.com/zcashlabs/zecstack/blob/main/README.md) and [`values.yaml`](https://github.com/zcashlabs/zecstack/blob/main/charts/zecstack/values.yaml) are the reference.

## TL;DR

* **One Helm release per region.** Each release serves wallets over lightwalletd's `CompactTxStreamer` gRPC on port 443, plus a `/health` route for load balancers.
* **Zakura runs inside ztreamer by default** (`mode: direct`), so the Zakura version is the one compiled into your ztreamer image. **Chart 0.28.0's default image (ztreamer v0.4.5) embeds Zakura 1.11.0, which is supported until block 3,752,904** (around January 4, 2027). The 0.27.0 default (ztreamer v0.4.4 with Zakura 1.10.0) stopped after block 3,728,739 around December 29, 2026, so upgrade any release still on 0.27.0 or older, and watch for the next ztreamer image and chart. See [Keep Zakura inside its support window](#keep-zakura-inside-its-support-window).
* **The chart pins an official ztreamer image.** Since 0.25.0 the default `image.ref` is a multi-arch (amd64 and arm64) image from `ghcr.io/zcashlabs/ztreamer`, pinned by digest. You can still build your own from the ztreamer Dockerfile.
* **Plan for 4 vCPU, 8 GiB RAM and 1 TiB NVMe** for a full Mainnet region. An index-only region that borrows another region's node needs about 40 GiB.
* **Logs are minimal by default** (`warn` level, no client IPs, no request parameters), and nothing ships logs off the host.

## How it compares with Zcash Stack

[Zcash Stack](/guides/zcash-stack) (zec.rocks) is the other Helm chart for light wallet servers. Both target k3s on your own hardware. They run different software:

| | zecstack | Zcash Stack |
|:--|:--|:--|
| Maintainer | Zcash Labs | zec.rocks |
| Light wallet server | ztreamer | lightwalletd, optionally Zaino |
| Full node | Zakura, embedded in ztreamer or as its own pod | Zebra, or Zakura |
| Docker Compose option | No | Yes |
| Extras | Wallet PIR, multi-region failover, six Grafana dashboards, alerts | Block explorer, Tor onion service, DNS seeder, zecd |

On NixOS without Kubernetes, [zcash.nix](/guides/zcash-nixos) also packages ztreamer as a systemd service.

## What gets deployed

| Component | Where it runs | On by default | What it does |
|:--|:--|:--|:--|
| ztreamer | StatefulSet, one pod | Yes | Indexes the chain and serves wallet gRPC on port 9067 |
| Zakura | Inside the ztreamer pod (`direct`), or its own StatefulSet (`remote`) | Yes | Full node that ztreamer reads blocks from |
| Traefik ingress and cert-manager certificate | Uses the cluster's Traefik | Yes | TLS for the public host name, Let's Encrypt through HTTP-01 or Cloudflare DNS-01 |
| Snapshot restore | Init container | No | Restores a Zakura state archive into an empty volume |
| Wallet PIR publisher | Sidecar in the pod that runs Zakura | No | Publishes the data that Wallet PIR queries read |
| Wallet PIR query | Its own StatefulSet | No | Answers wallet PIR requests |
| Prometheus, Grafana, Alertmanager | A monitoring-only release | No | Dashboards and alerts for every region |

## Before you install

* **Kubernetes 1.28 or later with Traefik.** k3s ships Traefik and the `local-path` storage class. On other clusters, set `storage.className` to an SSD or NVMe class.
* **cert-manager** in the cluster, and a DNS `A`/`AAAA` record for your host name, unless you set `ingress.enabled: false` for private use. Since 0.28.0 the chart's certificates use ECDSA P-256 keys, replaced on every renewal.
* **A ztreamer image.** The chart's default `image.ref` (since 0.25.0) is the official `ghcr.io/zcashlabs/ztreamer` image, pinned by digest. To use your own build from the [ztreamer Dockerfile](https://github.com/zcashlabs/ztreamer), push it to a registry you control and pin its digest in `image.ref`.
* **A Zakura image only in `remote` mode.** Official images are on Docker Hub as [`zakuracore/zakura`](https://hub.docker.com/r/zakuracore/zakura/tags). The 0.28.0 default is `zakuracore/zakura:1.11.0`, pinned by digest in `zakura.image.ref`.

## Install

1. Copy [`examples/single-node.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/single-node.yaml) to `my-values.yaml`. Set `host`, optionally `acme.email`, and `image.ref` only if you use your own ztreamer build.
2. Install the chart. Keep `acme.environment: staging` for the first install, so a configuration mistake does not use up Let's Encrypt's production rate limit:

   ```sh
   helm upgrade --install zecstack oci://ghcr.io/zcashlabs/charts/zecstack \
     --version 0.28.0 \
     -n zecstack --create-namespace \
     -f my-values.yaml
   ```

   From a checkout of the repository, run `make deps` and use `charts/zecstack` instead of the `oci://` address.
3. Check the pods, the certificate, the health route and the gRPC service:

   ```sh
   kubectl -n zecstack get pods,certificate
   curl -i -k https://lightwallet.example.com/health
   grpcurl -insecure lightwallet.example.com:443 cash.z.wallet.sdk.rpc.CompactTxStreamer/GetLightdInfo
   ```

4. When the staging certificate shows `Ready`, set `acme.environment: production`, run `helm upgrade` again, and drop `-k` and `-insecure`.

Never change `network` (Mainnet or Testnet) on an existing data volume.

## Hardware and storage

The chart's starting points for Mainnet. Leave headroom for k3s and the Linux page cache.

| Deployment | CPU | Memory | Storage |
|:--|:--|:--|:--|
| Full region, `mode: direct` | 4+ vCPU | 8+ GiB | 1 TiB NVMe (Zakura archive state plus the ztreamer index) |
| Full region, `mode: remote` | 4+ vCPU per pod | 8+ GiB per pod | 1 TiB for Zakura plus 100 GiB for the index |
| Index-only region (`remote.node`) | 1-2 vCPU | 2-4 GiB | 40 GiB SSD (the ztreamer index is about 18 GB) |
| Monitoring release | 1-2 vCPU | 2+ GiB | 10 GiB Prometheus plus 1 GiB Grafana |

Wallet PIR adds a publisher (2-4 vCPU, 4-8 GiB RAM, 250 GiB) and query serving (2-4 vCPU, 4-10 GiB RAM, 250 GiB).

## Keep Zakura inside its support window

Each Zakura release has a last supported Mainnet height, written into its code, and refuses to run past it. In `direct` mode that check runs inside ztreamer, because ztreamer starts the embedded Zakura node with Zakura's own start-up code. When the height passes, the ztreamer pod stops serving.

| ztreamer build | Embedded Zakura | Stops after block |
|:--|:--|:--|
| v0.2.0 tag (November 18, 2026) | 1.8.9 | 3,643,309 |
| v0.3.0, chart 0.25.0 and 0.26.0 default | 1.9.0 | 3,660,343 |
| v0.4.4, chart 0.27.0 default | 1.10.0 | 3,728,739 |
| v0.4.5, chart 0.28.0 default | 1.11.0 | 3,752,904 |

NU8 activated at block 3,685,000 on December 17, 2026, and Zakura 1.10.0 is the first release that follows it, so a build that embeds 1.9.x can't serve Mainnet any more. Mainnet produces about 3,456 blocks a day (25-second blocks since NU7). On January 1, 2027 the chain was near block 3,736,500: past the 1.10.0 limit, and about 16,400 blocks (under five days) before the limit of [Zakura 1.11.0](https://github.com/zakura-core/zakura/releases/tag/v1.11.0) (December 23, 2026). [Zakura 1.11.1](https://github.com/zakura-core/zakura/releases/tag/v1.11.1) (January 1, 2027) is supported until block 3,773,636, around January 10, 2027; no ztreamer release or chart embeds it yet.

What to do:

* Check which Zakura version your ztreamer build embeds: the `zakurad` line in ztreamer's [`Cargo.toml`](https://github.com/zcashlabs/ztreamer/blob/main/Cargo.toml).
* Watch the [Zakura releases](https://github.com/zakura-core/zakura/releases). A node logs "Your Zakura release is too old and it will stop running" about three days before its limit.
* Upgrade the chart (or `image.ref`) when ztreamer moves to a new Zakura release, or rebuild your own image.
* In `remote` mode Zakura is a separate image, so you update `zakura.image.ref` on its own (for example to `zakuracore/zakura:1.11.1`).

## Deployment modes

* **`direct` (default):** one pod runs ztreamer with Zakura embedded, on one volume.
* **`remote`:** ztreamer and Zakura run as separate StatefulSets, which you can schedule on different machines. ztreamer gets its index from `remote.replicateFrom`: a signed snapshot base URL, or another ztreamer's gRPC listener (`host:9067`).
* **Index-only region:** a smaller server runs only ztreamer and uses the Zakura node of another release in the same namespace. In the source release, list the client in `nodeRpc.clients`. In the new release, set `mode: remote` and `remote.node.release`. The shared node RPC runs without cookie authentication, because Zakura makes a new cookie on every restart. It offers only Zakura's restricted method set, and a `NetworkPolicy` admits only the listed ztreamer pods.

**Post-quantum compact data (0.27.0, opt-in):** `pqCompactSupport: true` starts ztreamer with `--pq-compact-support`, so it serves `CompactTx.pqVin` and `pqVout` in `GetBlock`, `GetBlockRange` and `GetMempoolTx` and reports `pqCompactSupport` in `GetLightdInfo`. It is off by default.

To move a `remote` release to `direct` mode without copying the chain, point `zakura.storage.existingClaim` at the old Zakura volume.

## Several regions

Install one release per region. Each region answers on its own host name and on a shared name in `hosts`, and GeoDNS sends wallets to the nearest region that passes `/health`.

* **`failover.enabled`:** when the local ztreamer is not ready, Traefik sends wallet gRPC to a ready ztreamer in another region, and `/health` returns `503` so GeoDNS drops the node. Traefik must allow ExternalName services (`providers.kubernetesCRD.allowExternalNameServices: true`).
* **`freshness.enabled`:** ztreamer reports itself unhealthy when the newest block it serves is older than `freshness.maxTipAge` (300 seconds by default) or it cannot reach Zakura.
* **`acme.solver: cloudflare`:** DNS-01 certificates through the Cloudflare API, for a name that several regions share. The token goes in a Kubernetes Secret. Since 0.28.0 the solver follows CNAMEs (`cnameStrategy: Follow`), so `_acme-challenge` can point into another zone.
* **Drain on shutdown (since 0.25.0):** with failover on, ztreamer waits `failover.drainSeconds` (10 by default) before it stops, so Traefik can move traffic first. This uses a native `preStop` sleep and needs Kubernetes 1.29. Set it to `0` on 1.28.

## Snapshot restore

`snapshot.enabled` restores a Zakura state archive into an empty node volume and never overwrites existing data. Set `snapshot.url` and `snapshot.sha256`.

* **Streamed (default):** downloads with `snapshot.connections` parallel range requests (6-12 for a fast CDN) and extracts in one pass. Peak disk is the node state only, but an interrupted restore starts again from zero.
* **Buffered (`snapshot.stream: false`):** downloads the whole archive first (resumable), checks it, then extracts. Peak disk is archive plus state.

The two kinds of snapshot are not checked the same way. Zakura state archives are checked only against the SHA-256 you set: there is no signature. ztreamer index snapshots are signed with Ed25519, and ztreamer verifies the imported ranges against the Zakura node.

## Wallet PIR

[Private Information Retrieval](/zcash-tech/private-information-retrieval) lets a wallet fetch records without the server learning which ones it asked for. In zecstack, one region runs the PIR services: a publisher next to Zakura and the query pods. The other regions forward PIR routes to it (`walletPir.remote.release`). The chart sets no default PIR image (`walletPir.image.ref` is empty), so you build and pin one yourself. See [`examples/wallet-pir.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/wallet-pir.yaml).

## Monitoring

A separate release with `backend.enabled: false` runs Prometheus, Grafana and Alertmanager for every region (see [`examples/monitoring.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/monitoring.yaml)). Each region sets `monitoring.scrapedBy` to that release. Six dashboards cover the overview (with a map of regions), wallet traffic, Zakura, ztreamer, PIR, and hosts and pods. Alerts go to Slack through a webhook URL kept in a Secret; since 0.25.0 they include host clock sync and drift alerts. Since 0.26.0, `monitoring.testnetRegions` scrapes Testnet releases under a separate job, so their metrics never mix with Mainnet panels. Prometheus and Grafana stay private to the cluster.

## Privacy and security

* **Logs:** `logs.level` defaults to `warn`. No component logs client IPs, wallet addresses, block ranges or transaction IDs. Traefik access logs stay off: they would record client IPs.
* **What the operator still sees:** TLS ends on your machine, so wallets trust you with connection metadata. Wallet PIR and rotating between regions reduce what one operator can learn. The chart does not block Tor and does not publish an onion service.
* **Keep private:** the Kubernetes API, Zakura JSON-RPC, Prometheus, Grafana and Alertmanager. Only wallet gRPC, `/health` and the PIR query routes should be public.
* **Reporting a chart vulnerability:** privately to the address in the chart's [SECURITY.md](https://github.com/zcashlabs/zecstack/blob/main/SECURITY.md). Bugs in ztreamer or Zakura go to those projects.

## Links

* [zecstack repository](https://github.com/zcashlabs/zecstack) and its [example values](https://github.com/zcashlabs/zecstack/tree/main/examples)
* [ztreamer](https://github.com/zcashlabs/ztreamer)
* [Zakura releases](https://github.com/zakura-core/zakura/releases)
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)
* [Zcash Stack](/guides/zcash-stack)
* [Indexer Benchmark: Zaino vs Ztreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)
