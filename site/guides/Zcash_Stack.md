<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Stack.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Stack: Run a Light Wallet Server on Kubernetes or Docker

[Zcash Stack](https://github.com/zecrocks/zcash-stack) is the open-source deployment kit from the team behind zec.rocks. It packages a Zcash full node, a light wallet server and optional extras (Zaino, a block explorer, a Tor hidden service, a DNS seeder, zecd, a gRPC-web proxy for browser wallets) as a Helm chart for Kubernetes and as Docker Compose files. The zec.rocks lightwalletd servers all run from this chart. The project is funded by [Zcash Community Grants](https://zcashcommunitygrants.org/).

This page summarises what the kit deploys, what you need before installing it, and the settings that matter most. It follows chart version **0.4.19** (published December 16, 2026). The project's own [chart README](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md) and [workshop notes](https://github.com/zecrocks/zcash-stack/tree/main/docs) are the reference; read them before you run anything in production.

## TL;DR

- **Two ways in.** A Helm chart for Kubernetes (k3s on your own NVMe hardware is the main target; GKE Standard and Autopilot also work) and Docker Compose files for a single machine. The workshop recommends Docker if you are new to running servers and Kubernetes if you already run fleets.
- **One chain node plus a light wallet server.** The recommended setup is Zebra + lightwalletd. Zakura can replace Zebra as the backend, and Zaino can replace or sit beside lightwalletd.
- **Plan for about 600 GiB of disk.** Zebra's chain state was ~260 GiB in June 2026 and is growing; the light wallet cache adds ~17 GiB. A full sync takes days, so the chart can restore from a published snapshot instead.
- **The chart pins image versions, so upgrade it before end-of-support heights.** Chart 0.4.19 pins Zebra 8.0.0, Zakura 1.10.1, lightwalletd v0.7.0 and Zaino 0.11.0. NU8 activates on Mainnet at block 3,685,000, around 03:20 UTC on December 17, and **0.4.18 is the first chart that follows it with every default image**: charts up to 0.4.16 run a Zebra that halts just before NU8, and charts up to 0.4.17 a lightwalletd (v0.6.3 or earlier) that stops syncing at it. Upgrade before December 17 (see *Node releases expire* below). On public Testnet, charts before 0.4.17 run a Zebra that no longer follows the chain (see *Testnet* below).
- **Register your server.** Public operators can add their server to the [hosh.zec.rocks](https://hosh.zec.rocks/zec) monitor so wallets and users can see whether it is up.

## What gets deployed

Every component is a switch in the chart's [`values.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/values.yaml). Only lightwalletd is on by default, and it needs a chain node, so the example files turn Zebra on as well.

| Component | Image in chart 0.4.19 | Default | What it does |
|:--|:--|:--|:--|
| Zebra | `zfnd/zebra:8.0.0` | off (on in the examples) | Full node; validates the chain and serves RPC to everything else |
| Zakura | `zakuracore/zakura:1.10.1` | off | Zebra fork; a drop-in backend for lightwalletd or Zaino instead of Zebra |
| lightwalletd | `electriccoinco/lightwalletd:v0.7.0` | on | Light wallet server (gRPC) for mobile and desktop wallets |
| Zaino | `emersonian/zcash-zaino:0.11.0-no-tls` | off | Rust indexer that also serves light wallets |
| Block explorer | `emersonian/zcash-explorer:v0.0.6` | off | Web explorer reading the node's JSON-RPC (Zaino can't back it: it serves gRPC only) |
| Tor | `osminogin/tor-simple:0.4.9.18` | off | Publishes lightwalletd or Zaino as a `.onion` service |
| DNS seeder | `zfnd/dnsseeder:v1.11.0` | off | Helps new nodes find peers |
| zecd | `ghcr.io/zecrocks/zecd:0.11.0-rc1` | off | Shielded-first wallet server (see [zecd](/zcash-tech/zecd)) |
| gRPC-web proxy | `envoyproxy/envoy:v1.40.2` | off | Lets browser wallets talk to lightwalletd, which browsers can't reach over raw gRPC |
| WebZjs wallet | `ghcr.io/zecrocks/webzjs-wallet` | off | Browser wallet; needs the gRPC-web proxy on the same host |

Two version notes. x86-64 Zakura builds since 1.8.0 refuse to start on CPUs without BMI2 and ADX ([Zakura Node](/zcash-tech/zakura-node) has the details). And Zaino jumped from 0.8.0 to 0.11 in chart 0.4.12, which changes more than the image:

- **Where it comes from.** Zaino now lives at [umbriel-sys/zaino](https://github.com/umbriel-sys/zaino), which published zainod 0.11.0 on December 4, 2026. It publishes no container image yet, so the chart runs a no-TLS community build (`emersonian/zcash-zaino`, the same publisher as the chart's explorer image): 0.11.0-rc.2 in chart 0.4.12, the 0.11.0 release in 0.4.13.
- **Config keys.** 0.11 has a new config file layout, and the chart's `zaino.config` keys changed with it: `dbSize`, `service` and `cache` are gone; `indexes` (default set `lightclient`) and `serve` replace them. Move any of the old keys your values file sets before you upgrade.
- **Disk and memory.** The Mainnet lightclient index is about 36 GiB (the `full` set about 59 GiB), so the volume default rose from 40 GiB to 80 GiB and the memory limit from 6 GiB to 12 GiB. The volume size sits in the StatefulSet's volume claim template, which Kubernetes doesn't let `helm upgrade` change. On an existing install, set `zaino.volumes.data.size` in your values file to the size you have (40Gi by default) and grow the existing PVC with `kubectl edit pvc` instead; the recommended StorageClasses allow online expansion.
- **Probes.** Health checks now use `/readyz` and `/livez` on a new admin port (9998). `/readyz` passes once Zaino serves, while its indexes are still building. Chart 0.4.13 also sets `ZAINO_ADMIN__LISTEN_ADDRESS` to `0.0.0.0:9998`, because the image's entrypoint exports a loopback default for the admin port that wins over the config file, and the probes can't reach a loopback-only port. If you run Zaino from your own manifests, set the same variable.

## Node releases expire: upgrade to chart 0.4.19

Every Zebra and Zakura release halts on Mainnet once the chain passes its end-of-support height. A halted node restarts straight back into the same halt, so the pod just crash-loops until it runs a newer image. Recent releases are supported for only one to three weeks, so expect a chart upgrade about every week.

| Component | Older charts run | Chart 0.4.19 runs | Supported until |
|:--|:--|:--|:--|
| Zakura | 0.4.16: 1.10.0 (same support window). 0.4.13 to 0.4.15: 1.9.1 or 1.9.3, **halted** after block 3,678,627 (December 15). 0.4.12 and older: releases that halted earlier | [1.10.1](https://github.com/zakura-core/zakura/releases/tag/v1.10.1), supports NU8 | block 3,728,739, around **December 28, 2026** |
| Zebra | 0.4.12 to 0.4.16: 7.2.0, halts after block 3,684,728, around **December 17, 2026**, just before NU8. 0.4.11 and older: 7.1.0, halted around December 10 | [8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0), supports NU8 | block 3,777,123, around **January 12, 2027** |
| lightwalletd | 0.4.12 to 0.4.17: v0.6.3. 0.4.11 and older: v0.6.2. Both **stop syncing at NU8** (block 3,685,000) | [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0), supports NU8 | doesn't halt |

Charts 0.4.17 (December 15) and 0.4.18 (December 16) added these in two steps: 0.4.17 moved to Zebra 8.0.0 and Zakura 1.10.1 but kept lightwalletd v0.6.3, so it still stops serving wallets at NU8; 0.4.18 added lightwalletd v0.7.0. Zebra 8.0.0 (December 15) is the first Zebra release that follows Mainnet past NU8 at block 3,685,000; 7.2.0, 7.3.0 and the 8.0.0 release candidates all stop before it. Like the release candidates, it moves Zebra's state from v29 to v30 one way, so upgrade Zaino with it if Zaino reads that state directly. lightwalletd v0.6.3 and earlier stop syncing at NU8, because they can't parse the V7 transactions that every block carries from then on. [lightwalletd v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0) (December 16) adds NU8 support, so upgrade it before December 17. On its first start it keeps the cached blocks below the NU8 height and fetches later ones again, so no resync from scratch is needed.

```bash
helm repo update
helm diff upgrade zcash zcash/zcash-stack -f values.yaml
helm upgrade zcash zcash/zcash-stack -f values.yaml
```

If you run Zaino, read the Zaino notes above first. If you added image overrides earlier (for example the Zebra 8.0.0 override below, before chart 0.4.17), drop them now so they don't hold you on old images later.

If a node release ships before the chart pins it, override the image yourself. The chart pins each image by tag **and** digest (`image: repo:tag@sha256:hash`), and the digest wins, so changing only `tag` leaves you on the old image. Set both, using the multi-arch index digest from Docker Hub:

```yaml
# overrides.yaml
zebra:
  image:
    tag: 8.0.0
    hash: f067b780eb416e7cfd0b0e36f9c84a690e396e6c6a9959431a2f479ef4564571
```

Then run the same two helm commands with `-f values.yaml -f overrides.yaml`, and delete the override once a chart release catches up.

What changes with the node images since 0.4.11:

- **Zakura 1.9.x upgrades the database one way.** On first start from 1.8.x it converts the state to format v32 and moves finalized transaction bodies to static files. Leave about 11 GB free on a Mainnet archive node and take a volume snapshot first: older releases can't open the upgraded state, so going back means a fresh sync or that snapshot. 1.9.0 also dropped the end-of-support opt-out. 1.9.1 adds the optional `[mempool] reject_shielded_pools` setting and needs no config changes. 1.9.2 and later move the database to format 35, again one way.
- **Zakura 1.10.0 and NU8.** Nodes advertise protocol version 170210. From NU8, `getblocksubsidy` returns `fundingstreams` as an empty list (pool software that reads it unconditionally, such as S-NOMP, would otherwise stop at activation), and from block 3,685,000 `getblocktemplate` returns a v7 coinbase; pools that build or edit their own coinbase must handle it. If you run a separate zcashd sidecar next to Zakura, upgrade it to v1.4.0 before activation ([release notes](https://github.com/zakura-core/zakura/releases/tag/v1.10.0)).
- **Zakura 1.10.1** keeps large V7 post-quantum transactions from blocking the node's async workers and moves the managed zcashd sidecar to v1.4.1; no config changes ([release notes](https://github.com/zakura-core/zakura/releases/tag/v1.10.1)).
- **lightwalletd v0.7.0** adds NU8: it parses V7 transactions, including the post-quantum transparent inputs and outputs, and its block cache gets a new format. `GetBlockRange` and `GetMempoolTx` now reject unknown `PoolType` values with `InvalidArgument` instead of ignoring them ([release notes](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)).
- **Chart 0.4.19** raises the memory request to 3 GiB for Zebra and 4 GiB for Zakura (12 GiB limit), so check that your nodes have room, and adds optional `nodeSelector`, `tolerations`, `affinity` and `updateStrategy.partition` settings to every StatefulSet.
- **Zebra 7.2.0** fixes three ways a peer could stall a node's sync or crash it (GHSA-65g4-c4v4-9rfq, GHSA-64rh-c68m-hq57, GHSA-g9wm-xjq3-x3c2).
- **lightwalletd v0.6.3** fixes a `GetMempoolStream` race that in v0.6.2 can leave a lock held, so every later mempool stream blocks until you restart the pod (GHSA-fhv5-hm8v-q7fw), and closes a gap in the 0.6.2 request-size limit for `GetTaddressTxids` / `GetTaddressTransactions` (GHSA-jjjw-r66r-mjgf). It also caps active streaming calls server-wide (`--max-concurrent-stream-rpcs`, default 400).

A running Zebra pod tells you its cutoff: `kubectl logs` shows "Zebra release is supported until block N" every hour, and "stop running at block N" in its last 4 days ([Hardened Zebrad](/guides/hardened-zebrad) has the details).

### Testnet

NU8 has activated on public Testnet at block 4,726,000, and nodes that don't support it split off there. According to the [Zebra 8.0.0-rc.1 release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0-rc.1), Zebra 7.x (including the 7.2.0 of charts 0.4.12 to 0.4.16) forked at that block and 8.0.0-rc.0 at block 4,727,361, so a Testnet install needs Zebra 8.0.0-rc.1 or later: chart 0.4.17 or newer, which pins 8.0.0. A Testnet node that finalized past 4,726,000 on 7.x, or past 4,727,361 on 8.0.0-rc.0, must delete its Testnet state and resync (don't restore a snapshot taken on the rc.0 fork); `getblockhash 4727361` should return the block starting `000007071846`. Zakura 1.9.1 and older (charts 0.4.14 and older) also leave Testnet at 4,726,000; [1.9.2 and later](https://github.com/zakura-core/zakura/releases/tag/v1.9.2) support NU8 on Testnet. The chart's DNS seeder moved to [Zeeder 1.10.0](https://github.com/ZcashFoundation/zeeder/releases/tag/v1.10.0) (1.11.0 since chart 0.4.17) for the same reason: older seeders hand Testnet clients peers on the abandoned chain. On Mainnet, NU8 activates at block 3,685,000 (see above).

## Kubernetes: before you install

The chart deploys against three things you set up once per cluster.

1. **An ingress controller.** The chart creates a standard Kubernetes `Ingress` and defaults to the `nginx` class; ingress-nginx is recommended because it handles gRPC the same way on k3s and GKE. On k3s, either install k3s with `--disable traefik` or keep Traefik and set `ingress.className: traefik` plus `ingress.backendProtocol: GRPC` (the chart then emits a Traefik `IngressRoute`, because a plain Ingress through Traefik returns HTTP 500 on gRPC). On GKE, the built-in `gce` ingress class can't route gRPC to lightwalletd or Zaino.
2. **cert-manager and a ClusterIssuer** for automatic Let's Encrypt certificates (`examples/cluster-issuer.yaml`; test against the staging issuer first). On GKE Autopilot, install cert-manager with `--set global.leaderElection.namespace=cert-manager`, or issuer creation fails with an x509 "unknown authority" error. You can skip cert-manager and point `<service>.ingress.tls.secretName` at your own certificate instead.
3. **A StorageClass.** `local-path` is fine on k3s with NVMe. On GKE, give Zebra a provisioned-IOPS class (the repo ships a Hyperdisk example) and raise the regional disk quota first: new GKE projects allow only 500 GB of SSD and 500 GB of Hyperdisk per region, and a chain node wants 300 to 500 GB, so the volume otherwise sticks in `Pending` with `QUOTA_EXCEEDED`. `storageClassName` can't be changed on an existing StatefulSet without recreating the volume.

Then point a DNS record for each hostname at the ingress controller's external IP. If you don't have DNS yet, list an [sslip.io](https://sslip.io) name such as `203-0-113-7.sslip.io` next to your real hostname: it resolves to the embedded IP, so a certificate is issued straight away. Keep your own hostname as the primary one for permanent servers.

## Kubernetes: install

```bash
helm repo add zcash https://zecrocks.github.io/zcash-stack
helm repo update
# copy an example from the repo's examples/ folder, set your hostnames and RPC credentials, then:
helm install zcash zcash/zcash-stack -f examples/zebra-mainnet.yaml
```

The [`zebra-mainnet.yaml`](https://github.com/zecrocks/zcash-stack/blob/main/examples/zebra-mainnet.yaml) example turns on Zebra, connects lightwalletd to it, gives lightwalletd a 40 GiB cache and a TLS ingress, and keeps the node's RPC inside the cluster. Change the placeholder RPC username and password before installing. Other examples cover testnet, GKE, GKE Autopilot with high availability, a Tor hidden service and the sslip.io bootstrap.

To upgrade, run `helm repo update`, preview the change with the helm-diff plugin (`helm diff upgrade zcash zcash/zcash-stack -f values.yaml`), then `helm upgrade` with the same arguments. If you are coming from a 0.0.x chart, read [MIGRATION.md](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/MIGRATION.md) first: 0.1.0 replaced the old Traefik setup with standard Ingress and cert-manager, and the values layout changed.

## Sizing

| | Steady state | Initial sync | Disk |
|:--|:--|:--|:--|
| Zebra | ~0.1 vCPU, 1.6 GiB | CPU, IOPS and memory heavy | ~260 GiB (June 2026) and growing; chart default 500 GiB |
| lightwalletd | ~0.15 vCPU, 165 MiB | builds its cache block by block | ~17 GiB; chart default 40 GiB |
| Zaino 0.11 | no figure published yet | memory peaks near 8 GiB building the Mainnet lightclient index (~18 GiB for `full`); chart limit 12 GiB | ~36 GiB lightclient, ~59 GiB full; chart default 80 GiB |

The whole stack requests about 1.5 vCPU and 4.5 GiB of memory. For one machine the chart suggests 8 vCPU, 32 GiB of RAM and about 1 TB of NVMe (on GKE, an `n2-standard-8` with a 500 GiB Hyperdisk or pd-ssd volume). The default requests already satisfy GKE Autopilot's minimums, and CPU limits are left off so the sync can burst.

## Settings worth knowing

**Snapshot restore.** Set `<chain>.initSnapshot.enabled: true` (with `initSnapshot.url`, `gs://` or `https://`) to start from a published snapshot instead of syncing from genesis. The restore marks its progress, redoes an interrupted download cleanly and never wipes a healthy volume from an earlier install. A snapshot is a trust shortcut: blocks after it are still validated, and a bad snapshot shows up as blocks that fail to validate. The workshop puts a from-scratch sync at about 10 days and a snapshot start at about 10 hours.

**Scaling and zero downtime.** lightwalletd and Zaino are thin caches in front of the node, so run `replicas: 2` for rolling updates without downtime (a PodDisruptionBudget is added automatically when replicas are above 1). Chain nodes are not for load: each replica is another full node with its own volume and its own sync, so run one, or two for redundancy.

**Inbound peers.** By default Zebra only makes outbound connections. `zebra.p2pPublic.enabled: true` accepts inbound peers on port 8233 (18233 on testnet) and advertises your address; pick `externalAddrFrom: hostIP` on bare metal and k3s, `nodeExternalIP` on clouds where the node's own IP is private, or `loadBalancer` with a reserved static IP on GKE Autopilot.

**TLS and gRPC.** TLS ends at the ingress and plain HTTP/2 runs inside the cluster, so several hostnames can point at one lightwalletd. Keep `path: /` with `pathType: Prefix`, because gRPC method paths need it. If the first certificate fails because of the HTTPS redirect, issue it with the staging issuer or temporarily set `ingress.tls.sslRedirect: "false"`.

**Tor hidden service.** Useful when your cluster has no public IP or domain:

```yaml
tor:
  enabled: true
  targetService: zaino   # or lightwalletd
  hiddenServicePort: 443
```

Read the address with `kubectl exec -it tor-0 -- cat /var/lib/tor/hidden_service/hostname` and test it through a local Tor client with [zecping](https://github.com/zecrocks/zecping): `./zecping -socks localhost:9150 -addr <address>.onion:443`.

**Around network upgrades.** Zebra may ban peers still on old versions and stall, logging that chain updates have stalled. Its ban list lives in memory, so `kubectl delete pod zebra-0` clears it; the pod comes back on the same chain data without a resync.

## Docker Compose

For a single machine, clone the repo and start the default file from the `docker/` folder:

```bash
git clone https://github.com/zecrocks/zcash-stack.git
cd zcash-stack/docker
docker compose up --detach
docker compose logs --follow
```

`compose.yaml` runs Zebra, lightwalletd and [Watchtower](https://containrrr.dev/watchtower/) on x86; `compose.arm.yaml` does the same on ARM hosts. Watchtower pulls new images automatically, and the default file uses the `zfnd/zebra:latest` tag and an untagged lightwalletd image, so it follows new releases without manual upgrades (on December 15, 2026 those resolve to Zebra 8.0.0 and lightwalletd v0.6.3). **The ARM file doesn't:** its `emersonian/zcash-zebra:latest` image was last updated on September 10, 2025 and is the same image as that repository's `v2.5.0` tag, long past its end-of-support height and older than NU7, so it can't follow Mainnet. The official `zfnd/zebra` images are published for `linux/arm64` as well, so change that line to `image: zfnd/zebra:latest` on ARM hosts. `compose.zaino.yaml` swaps lightwalletd for Zaino, using the same 0.11.0-rc.2 build as the chart. Other files add a Caddy TLS front end, a VPS proxy and an autossh tunnel for nodes at home.

Set `LIGHTWALLETD_DONATION_ADDRESS` in the `.env` file to your own unified address to publish it as the server's donation address. Running `./download-snapshot.sh` from the `docker/` folder before the first `docker compose up` downloads a chain snapshot instead of syncing from scratch.

## Connecting and monitoring

The workshop's second class covers how to expose the server: a public static IP, hiding your home IP behind an SSH tunnel to a VPS or Tailscale Funnel, or a Tor-only server. Test the result by pointing a wallet at it (in ZODL, Advanced Settings; see [Changing the server in your wallet](/zcash-tech/lightwallet-nodes)) or by calling `GetLightdInfo` with a gRPC client.

For monitoring, the third class lists the manual Docker commands and suggests registering a public server with [hosh](https://hosh.zec.rocks/zec), the zec.rocks uptime monitor. Registration is a pull request adding your hostname and port to hosh's server list. Help with any step is offered on the [zec.rocks workshops forum](https://workshops.zec.rocks).

## Common mistakes

**Installing lightwalletd without a chain node.** lightwalletd reads from Zebra (or Zakura). Turn one on, or start from an example file that does.

**Leaving the example RPC credentials in place.** The examples ship placeholders. RPC stays inside the cluster, but change them anyway.

**Running a chain node on GKE's default disk quota.** The volume never binds. Raise the regional quota before installing.

**Scaling Zebra for load.** Every Zebra replica is a full extra sync. Scale lightwalletd or Zaino instead.

**Pinning an old chart through a network upgrade or an end-of-support height.** A node that predates an upgrade stops following Mainnet after it (Zebra needs 7.0.0 or later since NU7), and every Zebra and Zakura release halts at its own end-of-support height. Run `helm repo update` and upgrade the chart (or override the image, as above) before activation heights and end-of-support heights.

## Related Pages

- [Zcash Lightwallet Nodes](/zcash-tech/lightwallet-nodes): what a light wallet server can and cannot see, and public servers.
- [Zebra Full Node](/zcash-tech/zebra-full-node): the validator this stack runs.
- [Zakura Node](/zcash-tech/zakura-node): the Zebra fork the chart can run instead.
- [Zaino](/zcash-tech/zaino): the Rust indexer.
- [zecd](/zcash-tech/zecd): the wallet server the chart can add.
- [Zcash Node RPC and Indexing](/guides/zcash-node-rpc-and-indexing): Zebra RPC, Zallet and indexers.
- [How to run Zebra on Akash Network](/guides/akash-network-zebra): another way to host a node.

## Resources

- [zecrocks/zcash-stack](https://github.com/zecrocks/zcash-stack) (repository, releases and examples)
- [Zcash Stack Helm chart README](https://github.com/zecrocks/zcash-stack/blob/main/charts/zcash-stack/README.md)
- [Workshop notes: Sync, Connect, Observe](https://github.com/zecrocks/zcash-stack/tree/main/docs)
- [Docker README](https://github.com/zecrocks/zcash-stack/blob/main/docker/README.md)
- [Artifact Hub listing](https://artifacthub.io/packages/search?repo=zcash)
- [hosh.zec.rocks](https://hosh.zec.rocks/zec) (public server monitor)

**Last updated:** December 2026 (chart 0.4.16)
