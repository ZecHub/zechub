<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zecstack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zecstack: Run a ztreamer Light Wallet Server on Kubernetes

[zecstack](https://github.com/zcashlabs/zecstack) is [Zcash Labs](/zcash-organizations/zcash-labs)' Helm chart for running a Zcash light wallet server on Kubernetes, published under the MIT licence. It deploys [ztreamer](https://github.com/zcashlabs/ztreamer), Zcash Labs' Rust indexer and light wallet server (the software behind the public fastz.cash network, see [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)), together with a [Zakura](/zcash-tech/zakura-node) full node. Optional parts add Wallet PIR, snapshot restore, TLS through Traefik and cert-manager, failover between regions, and Prometheus and Grafana monitoring.

This page follows chart **0.24.0**, the first tagged release (December 2, 2026), and notes where the main branch has moved on. The chart's [README](https://github.com/zcashlabs/zecstack/blob/main/README.md) and [`values.yaml`](https://github.com/zcashlabs/zecstack/blob/main/charts/zecstack/values.yaml) are the reference.

## TL;DR

* **One Helm release per region.** Each release serves wallets over lightwalletd's `CompactTxStreamer` gRPC on port 443, plus a `/health` route for load balancers.
* **Zakura runs inside ztreamer by default** (`mode: direct`), so the Zakura version is the one compiled into your ztreamer build. **The ztreamer v0.2.0 tag embeds Zakura 1.8.9, which stops running after block 3,643,309** (early December 2026). Build ztreamer from a commit that embeds Zakura 1.9.0 or later. See [Keep Zakura inside its support window](#keep-zakura-inside-its-support-window).
* **You build the ztreamer image yourself.** There is no public ztreamer image: build it from the ztreamer repository's Dockerfile, push it to your registry and pin a digest in `image.ref`.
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
* **cert-manager** in the cluster, and a DNS `A`/`AAAA` record for your host name, unless you set `ingress.enabled: false` for private use.
* **A ztreamer image** built from the [ztreamer Dockerfile](https://github.com/zcashlabs/ztreamer) and pushed to a registry you control. Pin it by digest in `image.ref`.
* **A Zakura image only in `remote` mode.** Official images are on Docker Hub as [`zakuracore/zakura`](https://hub.docker.com/r/zakuracore/zakura/tags). Pin a tag or digest in `zakura.image.ref`.

## Install

1. Copy [`examples/single-node.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/single-node.yaml) to `my-values.yaml`. Set `image.ref` and `host`, and optionally `acme.email`.
2. Install the chart. Keep `acme.environment: staging` for the first install, so a configuration mistake does not use up Let's Encrypt's production rate limit:

   ```sh
   helm upgrade --install zecstack oci://ghcr.io/zcashlabs/charts/zecstack \
     --version 0.24.0 \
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
| main branch, early December 2026 | 1.9.0 | 3,660,343 |

Mainnet produced about 3,440 blocks a day in early December 2026 (75-second blocks would give 1,152), so these heights arrive sooner than older estimates suggest. On December 3, 2026 the chain was near block 3,638,000: about a day and a half before the 1.8.9 limit, and about a week before the 1.9.0 limit.

What to do:

* Check which Zakura version your ztreamer build embeds: the `zakurad` line in ztreamer's [`Cargo.toml`](https://github.com/zcashlabs/ztreamer/blob/main/Cargo.toml).
* Watch the [Zakura releases](https://github.com/zakura-core/zakura/releases). A node logs "Your Zakura release is too old and it will stop running" about three days before its limit.
* Rebuild ztreamer when it moves to a new Zakura release, then update `image.ref`.
* In `remote` mode Zakura is a separate image, so you update `zakura.image.ref` on its own.

## Deployment modes

* **`direct` (default):** one pod runs ztreamer with Zakura embedded, on one volume.
* **`remote`:** ztreamer and Zakura run as separate StatefulSets, which you can schedule on different machines. ztreamer gets its index from `remote.replicateFrom`: a signed snapshot base URL, or another ztreamer's gRPC listener (`host:9067`).
* **Index-only region:** a smaller server runs only ztreamer and uses the Zakura node of another release in the same namespace. In the source release, list the client in `nodeRpc.clients`. In the new release, set `mode: remote` and `remote.node.release`. The shared node RPC runs without cookie authentication, because Zakura makes a new cookie on every restart. It offers only Zakura's restricted method set, and a `NetworkPolicy` admits only the listed ztreamer pods.

To move a `remote` release to `direct` mode without copying the chain, point `zakura.storage.existingClaim` at the old Zakura volume.

## Several regions

Install one release per region. Each region answers on its own host name and on a shared name in `hosts`, and GeoDNS sends wallets to the nearest region that passes `/health`.

* **`failover.enabled`:** when the local ztreamer is not ready, Traefik sends wallet gRPC to a ready ztreamer in another region, and `/health` returns `503` so GeoDNS drops the node. Traefik must allow ExternalName services (`providers.kubernetesCRD.allowExternalNameServices: true`).
* **`freshness.enabled`:** ztreamer reports itself unhealthy when the newest block it serves is older than `freshness.maxTipAge` (300 seconds by default) or it cannot reach Zakura.
* **`acme.solver: cloudflare`:** DNS-01 certificates through the Cloudflare API, for a name that several regions share. The token goes in a Kubernetes Secret.
* **Drain on shutdown (main branch, after 0.24.0):** with failover on, ztreamer waits `failover.drainSeconds` (10 by default) before it stops, so Traefik can move traffic first. This uses a native `preStop` sleep and needs Kubernetes 1.29. Set it to `0` on 1.28.

## Snapshot restore

`snapshot.enabled` restores a Zakura state archive into an empty node volume and never overwrites existing data. Set `snapshot.url` and `snapshot.sha256`.

* **Streamed (default):** downloads with `snapshot.connections` parallel range requests (6-12 for a fast CDN) and extracts in one pass. Peak disk is the node state only, but an interrupted restore starts again from zero.
* **Buffered (`snapshot.stream: false`):** downloads the whole archive first (resumable), checks it, then extracts. Peak disk is archive plus state.

The two kinds of snapshot are not checked the same way. Zakura state archives are checked only against the SHA-256 you set: there is no signature. ztreamer index snapshots are signed with Ed25519, and ztreamer verifies the imported ranges against the Zakura node.

## Wallet PIR

[Private Information Retrieval](/zcash-tech/private-information-retrieval) lets a wallet fetch records without the server learning which ones it asked for. In zecstack, one region runs the PIR services: a publisher next to Zakura and the query pods. The other regions forward PIR routes to it (`walletPir.remote.release`). The PIR image is also one you build and pin yourself. See [`examples/wallet-pir.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/wallet-pir.yaml).

## Monitoring

A separate release with `backend.enabled: false` runs Prometheus, Grafana and Alertmanager for every region (see [`examples/monitoring.yaml`](https://github.com/zcashlabs/zecstack/blob/main/examples/monitoring.yaml)). Each region sets `monitoring.scrapedBy` to that release. Six dashboards cover the overview (with a map of regions), wallet traffic, Zakura, ztreamer, PIR, and hosts and pods. Alerts go to Slack through a webhook URL kept in a Secret. Prometheus and Grafana stay private to the cluster.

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
