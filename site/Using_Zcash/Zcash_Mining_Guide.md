<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Zcash_Mining_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Mining Guide: Joining a Mining Pool with Personal Hardware

Point your Equihash ASIC (or hobby GPU) at a pool, share the work with other miners, and get steady ZEC payouts instead of waiting years for a solo block.

> **Further reading**  
> For a complementary privacy-focused field guide covering home mining (including 240 V power and heat reuse), no-account / KYC-free pools, shielded payouts, hosted mining, and hashrate rental, see [minezec.org](https://minezec.org/). It is an independent community resource.

## TL;DR

* Zcash uses [Equihash](/zcash-tech/equihash) proof of work. ASICs dominate the network, so GPUs are mainly for hobbyists and testing.
* Solo mining rarely finds a block for small setups. A pool combines hashrate and pays you a share of each block it finds.
* You need three things: a Zcash wallet address for payouts, mining hardware, and mining software (or the ASIC's built-in dashboard).
* Prefer unified (`u1…`) addresses for shielded payouts where the pool supports them. Shield transparent payouts promptly.
* Pools differ by fee (typically 0–3%), payout method (PPLNS, PPS+, TIDES, etc.), minimum payout, shielded support, and server location.
* Check profitability first: electricity price, hardware cost, and the ZEC price decide whether mining pays at all.
* Advanced route: run your own Zebra or [Zakura](/zcash-tech/zakura-node) node and mine against its `getblocktemplate` RPC.

## Core Explanation

Mining is how new Zcash blocks get made. Miners race to solve an Equihash puzzle; the first valid solution adds the next block and earns the block reward. The more hashrate you contribute, the more often you win, but against today's network a single home rig would almost never win on its own.

A mining pool fixes that. The pool hands each miner smaller pieces of work called shares. Every accepted share proves you contributed hashrate. When anyone in the pool finds a block, the reward is split according to shares, and you get paid automatically once your balance passes the pool's minimum.

The setup has five parts, covered step by step below:

1. A wallet address to receive payouts.
2. Hardware: primarily an Equihash ASIC (GPUs only for hobby/testing).
3. A pool (account or no-account options exist).
4. Mining software pointed at the pool's stratum server, with `YOUR_ADDRESS.WORKER_NAME` as the user name.
5. Monitoring: accepted shares, hashrate, temperature, and unpaid balance.

## Introduction

Zcash (ZEC) is a privacy-focused cryptocurrency that uses the Equihash proof-of-work algorithm for mining. Mining Zcash involves using computational power to solve complex mathematical problems, validating transactions, and securing the network in exchange for ZEC rewards. Due to the network's high difficulty, solo mining is not recommended for most users. Joining a mining pool is the best way to earn consistent rewards by combining your hash power with others.

This guide focuses on mining Zcash using personal hardware. ASICs are far more efficient than GPUs. Check profitability with a tool such as [WhatToMine](https://whattomine.com/) or the [minezec.org calculator](https://minezec.org/calculator/), because electricity costs, hardware prices, and the ZEC price all change the result. Mining may not be profitable for everyone; research local regulations and energy rates.

### MineZec: A Community Guide to Permissionless Zcash Mining

[MineZec](https://minezec.org/) is an independent, community-driven educational resource that helps individuals acquire Zcash (ZEC) through mining rather than purchasing it through centralized exchanges. The project emphasizes privacy, permissionless participation, and decentralized mining.

MineZEC covers three approaches to acquiring ZEC through mining:

- **Home Mining:** Operating personal Equihash ASIC hardware while managing electricity consumption, cooling, noise, and potential heat reuse.
- **Hosted Mining:** Owning mining hardware operated at a third-party facility.
- **Hashrate Rental:** Renting Equihash computational power without purchasing or maintaining physical mining equipment.

MineZEC also explains how miners can receive shielded rewards, participate in mining pools without mandatory account registration, and contribute to a more distributed Zcash mining ecosystem.

Although mining can reduce reliance on centralized exchanges, it does not guarantee anonymity. Hardware purchases, electricity consumption, and network connections can still reveal information about miners.

### Block time and rewards

NU7 activated ZIP 218, which shortens the target block time from 75 seconds to 25 seconds (3,456 blocks per day) and sets the block subsidy to 0.52083333 ZEC. Of each subsidy, 80% goes to the miner (~0.4167 ZEC), 12% to a coinholder-controlled fund, and 8% to Zcash Community Grants. Daily issuance remains roughly the same as before NU7 because blocks arrive three times as often. The halving interval is 5,040,000 blocks. See [Zcash Monetary Policy](/start-here/zcash-monetary-policy) for the full schedule.

For a miner this means blocks and pool shares arrive more often, with a smaller reward each. Your expected share of the daily reward still depends on your hashrate compared with the whole network.

MineZEC's [mining explanation](https://minezec.org/how-it-works/) also describes the post-NU7 fee allocation: 40% of transaction fees go to miners and 60% to the Network Sustainability Mechanism reserve. Expected solo blocks per day can be approximated as `(your hashrate / network hashrate) × 3,456`, assuming continuous operation. Actual results vary.

## Requirements

### Hardware

**ASIC Mining (recommended):**

- Equihash-compatible ASICs such as the Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) or earlier Z15-series units.
- Current full-size Equihash ASICs typically require a dedicated 200–240 V circuit (similar to a dryer outlet). Plan for continuous load and proper electrical installation.
- These machines are loud (~75 dB) and produce significant heat. Suitable for dedicated spaces such as a garage, workshop, or outdoors. Heat can be reused for space heating in cooler months.
- Buy from reputable sources. Emerging smaller/lower-power home units are in development; verify specifications before purchase.
- Compare energy efficiency in J/kSol. MineZEC lists the Z15 Pro at approximately 3.31 J/kSol; older models may be viable with inexpensive electricity. See the [MineZec hardware selection guide](https://minezec.org/guide/)

**GPU Mining (hobby / testing only):**

- NVIDIA or AMD GPUs with at least 4 GB VRAM (e.g., RTX 3060 or similar).
- Far less efficient than ASICs. Multi-GPU rigs can achieve modest hashrates but are not competitive for profitability.
- Requires a suitable motherboard, sufficient PSU, and good cooling.

**General:** Stable internet and a computer for setup/monitoring. ASICs dominate the network.

### Software

- **Operating System:** Windows 10/11 or Linux (Ubuntu recommended for stability).
- **Mining Software:**
  - For ASICs: Use the manufacturer's built-in firmware/dashboard (e.g., Bitmain's web interface).
  - For GPUs: lolMiner (supports AMD/NVIDIA), GMiner, or miniZ (NVIDIA-focused). Download from official GitHub repos (e.g., github.com/Lolliedieb/lolMiner-releases).
- **Wallet:** A Zcash wallet to receive payouts. Recommended:
  - Shielded / unified: ZODL Wallet, Zingo (Mobile/Desktop), Zkool (mobile/desktop).
  - Prefer a unified address (`u1…`) for shielded payouts where the pool supports it.
  - Transparent (`t1…`) addresses are simpler but less private — shield promptly.
  - Download from [wallets](/using-zcash/wallets). Back up your seed phrase securely.

### Other

- **Electricity:** Calculate costs carefully. A Z15 Pro draws ~2.8 kW continuously.
- **Antivirus:** Disable during setup as it may flag miners as threats.
- **Privacy notes:** Newly mined coins have no purchase history on-chain. Off-chain signals (hardware purchase records, power bills, IP address to the pool) can still exist. Prefer no-account pools and shielded payouts where practical.

## Step-by-Step Guide to Joining a Mining Pool

### Step 1: Set Up Your Zcash Wallet

1. Download and install a wallet from the official Zcash website [wallets](/using-zcash/wallets).
2. Create a new wallet and back up your seed phrase securely.
3. Generate a receiving address. Prefer a unified (`u1…`) address for shielded payouts if the pool supports it. Note it down.
4. If using a transparent address (`t1…`), use it only for mining and shield the funds promptly.

### Step 2: Prepare Your Hardware

**For ASICs:**

1. Connect the ASIC to a suitable 200–240 V power circuit and Ethernet.
2. Find its IP address using a network scanner or the manufacturer's tool.
3. Access the web dashboard (default credentials are often root/root — change them).

**For GPUs (hobby only):**

1. Install GPUs in your PC and update drivers (NVIDIA: GeForce Experience; AMD: Radeon Software).
2. Overclock if experienced (use MSI Afterburner for stability; aim for +100-200 core clock, -500 memory for efficiency).

> **Warning:** Ensure proper ventilation. Mining generates substantial heat. Start small to test. Have a qualified electrician size the dedicated circuit for continuous operation under local electrical rules; see the [MineZEC power and cooling checklist](https://minezec.org/guide/)

### Step 3: Choose and Join a Mining Pool

Mining pools distribute work and share rewards based on your contributed hashrate. Select based on fees (typically 0–3%), payout method, minimum payout, shielded/unified support, server location (low latency), reliability, and whether an account or KYC is required.

**Pools the community uses.** Fees, payout minimums, and rules change — confirm them on each pool's site:

- **2Miners** (zec.2miners.com): ~1% fee, PPLNS (solo option available), no registration required.
- **F2Pool** (zec.f2pool.com): PPS+ style, multi-coin support.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS options, global servers.
- **AntPool** (zec.antpool.com): Bitmain-associated, ASIC-friendly.
- **Foundry Zcash Pool** (foundrydigital.com/foundry-zcash-pool/): Professional Zcash mining pool by Foundry Digital. Uses PPLNS payouts, offers transparent reward tracking and enterprise-grade support. Best suited for institutional and large-scale ASIC miners; requires account verification.
- **Luxor**: Established pool with FPPS options.
- **Sovright** (mining.sovright.com): A Zcash pool built on Stratum V2, currently running as a public testnet. No live ZEC payouts yet, so treat it as a way to test your setup rather than an earnings source. See the dedicated section below for details.
- Others: Kryptex Pool, Sluicey, and smaller no-account options.

For a privacy-oriented directory that lists no-account / KYC-free pools first (including options with shielded coinbase or `u1` payouts), see [minezec.org/pools](https://minezec.org/pools/). Prefer smaller pools when practical to support decentralization. Always verify current stratum endpoints, fees, and payout rules on the pool's own site.

1. Visit the pool's website (or note the stratum address for no-account pools).
2. Create an account if required, or simply use your wallet address.
3. Add your Zcash wallet address for payouts.
4. Note the pool's stratum server and port for your region.

### Step 4: Install and Configure Mining Software

**For ASICs (example: Bitmain Antminer):**

1. Log into the web dashboard.
2. Go to Miner Configuration.
3. Add pool details:
   - URL: `stratum+tcp://zec.2miners.com:1010` (or the pool's recommended endpoint)
   - Username: `YOUR_WALLET_ADDRESS.WORKER_NAME`
   - Password: `x` (or as specified by the pool)
4. Save and reboot the miner.

The [MineZec explanation guide](https://minezec.org/guide/) also describes configuring backup pool endpoints and giving each ASIC a distinct worker name. Confirm address compatibility, worker syntax, and failover settings before saving.

**For GPUs (example: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Replace `YOUR_WALLET_ADDRESS` with your ZEC address and set a worker name. Use regional servers when available (e.g., `eu.zec.2miners.com:1010`).

**For other software (e.g., GMiner):**

```bash
miner.exe --algo 125_4 --server zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

**Test:** Run for 10–15 minutes; check console for accepted shares and hashrate.

### Step 5: Start Mining and Monitor

1. Launch the miner: it will connect to the pool and begin submitting shares.
2. Monitor via:
   - Pool dashboard (look up by wallet address for no-account pools): hashrate, unpaid balance, and stats.
   - Software console or ASIC dashboard: errors, temperature (keep within manufacturer limits).
   - Tools: Use HiveOS or SimpleMining OS for remote rig management.
3. Payouts: Most pools pay automatically when you reach the minimum (e.g., 0.05 ZEC). Check pool rules.

### Monitoring Foundry Zcash Pool

For Foundry Zcash Pool users:

- Monitor miner performance through the Foundry pool dashboard.
- Check:
  - Active workers
  - Reported hashrate
  - Accepted shares
  - Estimated rewards
  - Payout status

Because Foundry uses a PPLNS reward model, mining rewards depend on contributed shares over the pool's reward window rather than instant hashrate alone.

Recommended monitoring practices:

- Compare ASIC dashboard hashrate with Foundry reported hashrate.
- Investigate rejected shares, stale shares, or connection instability.
- Maintain stable network connectivity because downtime reduces submitted shares and potential rewards.

## Other Ways to Obtain Hashrate

- **Hosted mining:** You own the machine; a facility handles power, cooling, and often repairs. You still choose the pool and payout address. See [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate rental:** Rent Equihash hashrate on a marketplace and point it at a pool. No hardware to house, but costs can exceed earnings and prices move. See [minezec.org hashrate rental](https://minezec.org/rental/).

## Sovright: Testnet Pool and Relay Network

Sovright (sovright.com) runs a Stratum V2 mining pool and a separate block relay network. They do different jobs, so they are covered separately below.

### Mining Pool (mining.sovright.com)

Sovright's pool runs on a public Zcash testnet (NU6, Stratum V2), not mainnet. The testnet does not pay out real ZEC. Use it to test your miner configuration, not to earn.

- No account is required to start. Point a CPU or ASIC Equihash miner at the pool and your shares show up on a live dashboard.
- Sovright also publishes an open source Stratum V2 proxy for miners who want to choose their own block templates instead of just taking the pool's jobs:

  ```bash
  git clone https://github.com/sovright/mining-infra
  cd mining-infra
  cargo build --release -p sovright-v1-stratum-proxy
  ./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
  ```

  Point your miner at the proxy instead of the pool directly:

  ```
  stratum+tcp://<your-proxy-ip>:3334
  ```

  using a worker name like `yourname.rig1`.

- Sovright's transparency page states an "include all" policy for shielded transactions, unlike some pools that filter them out. Each block gets a signed attestation so the policy can be checked independently.
- Create an account at mining.sovright.com (Google or email sign in) to track your own workers instead of the sample dashboard data.

### Relay Network (relay.sovright.com)

Sovright separately runs a public block relay network on Zcash mainnet. When a pool finds a block, how fast that block reaches the rest of the network determines how often it gets orphaned, meaning it loses the propagation race and the reward for it is lost. The relay forwards blocks across four regions using compact block relay with forward error correction.

The public dashboard shows the effect live: relay-connected regions see new blocks in well under half the time plain peer to peer gossip takes, and the dashboard tracks the network's live orphan rate.

This is infrastructure for pool operators, not individual miners. Sovright's open source mining-infra repository documents a submitblock relay gateway for fanning found blocks into the mesh faster than native P2P. To connect, contact Sovright directly (support@sovright.com) for relay peer addresses and an auth key.

## Mining against your own Zebra node

Everything above points your miner at someone else's pool. The other route is to run a node yourself and have your mining software ask it for work. Since zcashd halted on 18 July 2026, that means [Zebra](/zcash-tech/zebra-full-node), the node this section covers.

Zebra's part is small and specific: it builds block templates and accepts solved blocks over its RPC interface. The hashing is done by mining software, and sharing rewards between several miners is the job of pool software. Whether mining alone ever finds a block depends on your share of the network's hash rate, which this section does not try to estimate. That is why the introduction to this page does not recommend solo mining for most users.

The steps follow two Zebra Book pages, [Mining Zcash with Zebra](https://zebra.zfnd.org/user/mining.html) and [Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html), as they stood on 8 October 2026. Key names and defaults change between releases, so check the Book before you rely on one.

### Set the address that receives the reward

Create a config file with the default settings, then edit it:

```bash
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```

A miner address is required ([Book: Miner address](https://zebra.zfnd.org/user/mining.html#miner-address)):

```toml
[mining]
miner_address = "YOUR_ADDRESS"
```

Zebra accepts a transparent P2PKH or P2SH address, a Sapling address, or a Unified Address. For a Unified Address with more than one receiver, the Book says Zebra pays a single receiver, "preferring Orchard, then Sapling, then transparent".

Two optional keys go in the same `[mining]` section:

| Key | What it does | Limit |
|---|---|---|
| `extra_coinbase_data` | Adds a public tag, such as a pool name, to the coinbase input of every block you mine, after Zebra's own marker ([Book](https://zebra.zfnd.org/user/mining.html#extra-coinbase-data)) | 86 bytes. Above that, "Zebra refuses to start" |
| `miner_memo` | Attaches a shielded memo to the reward output. Unlike `extra_coinbase_data` it is not public: only someone with a viewing key for the receiving address can read it ([Book](https://zebra.zfnd.org/user/mining.html#miner-memo)) | 512 bytes. It only works when the reward goes to a shielded receiver. With a transparent address it "silently has no effect" |

### Open the RPC port

Mining software talks to Zebra over JSON-RPC, which stays off until you give it an address to listen on ([Book: RPC section](https://zebra.zfnd.org/user/mining.html#rpc-section)):

```toml
[rpc]
listen_addr = "127.0.0.1:8232"
```

8232 is the standard RPC port on Mainnet. `127.0.0.1` keeps the port reachable from the same machine only.

Since Zebra 2.0.0 a cookie protects the RPC port, a method similar to the one zcashd used. Zebra writes the cookie when the RPC endpoint starts and deletes it at shutdown. By default the file sits in Zebra's cache directory, for example `/home/user/.cache/zebra/.cookie` on Linux, and holds one line:

```text
__cookie__:PASSWORD
```

`rpc.cookie_dir` moves the file. `rpc.enable_cookie_auth = false` turns the check off, and with it the only authentication the RPC port has: anything that can reach the port can then call it.

### Start Zebra and let it sync

```bash
zebrad
```

Zebra reads the config from the default location. Pass `-c /path/to/zebrad.toml` to use another file. Wait for the sync to finish. The log shows `sync_percent=100.000%` when it has ([Book: Running zebra](https://zebra.zfnd.org/user/mining.html#running-zebra)). [Zebra Full Node](/zcash-tech/zebra-full-node) covers hardware and disk space.

### Check it with getblocktemplate

`getblocktemplate` is the call mining software makes to get work, so it is also the quickest test ([Book: Testing the setup](https://zebra.zfnd.org/user/mining.html#testing-the-setup)). Put the contents of your cookie file in place of `__cookie__:PASSWORD`:

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' -H 'Content-type: application/json' http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

A working setup returns a `result` object with the fields a miner needs, among them `previousblockhash`, `coinbasetxn`, `target` and `height`. If you set `extra_coinbase_data`, the Book explains how to find your tag in `coinbasetxn.data`.

### Point your mining software at it

Give your mining or pool software the RPC endpoint, `127.0.0.1:8232`, and the user name and password from the cookie. The Book says Zebra "supports the RPC methods needed to run most mining pool software" ([Book: Run a mining pool](https://zebra.zfnd.org/user/mining.html#run-a-mining-pool)).

Two notes from the Book before you pick software:

- **s-nomp is for testing only.** The Book calls its s-nomp setup "experimental" and says s-nomp "is not compatible with NU5, so some mining functions are disabled". Its [Testnet guide](https://zebra.zfnd.org/user/mining-testnet-s-nomp.html) adds that s-nomp "has not been officially updated for NU5 or later network upgrades" and points production miners to pool software that supports the current upgrades.
- **Zebra ships a ready-made stack.** The Zebra repository has a Docker Compose setup in [`docker/mining/`](https://github.com/ZcashFoundation/zebra/tree/main/docker/mining) that starts Zebra together with a mining pool and, if you ask for it, a CPU miner. The pool in it is s-nomp and it starts on Testnet unless you change it, so treat it as a way to learn the moving parts.

### The Docker route

The Book's shortest path is the `zfnd/zebra` Docker image, with the address and the RPC port passed as environment variables ([Book: Mining with Zebra in Docker](https://zebra.zfnd.org/user/mining-docker.html)). The command below is the Book's with one change: it publishes the RPC port on the host's loopback address only, so other machines cannot reach it.

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

This starts a Mainnet node, publishes the P2P port (8233) on the Docker host, and makes the RPC port (8232) reachable from the host itself only. Print the cookie with:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

- **Keep `0.0.0.0` in `ZEBRA_RPC__LISTEN_ADDR`.** That is the address Zebra listens on inside the container. Docker forwards a published port to the container's own network interface, so a Zebra listening on `127.0.0.1` inside the container would not receive the connection, even from the host. The `127.0.0.1:` in front of `-p` is what keeps the port off the network.
- **The Book's command** publishes the RPC port with `-p 8232:8232`, which opens it on every network interface of the host.
- **To practise on Testnet**, add `-e ZEBRA_NETWORK__NETWORK="Testnet"`, set `ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:18232`, publish `-p 18233:18233` and `-p 127.0.0.1:18232:18232`, and give a Testnet address. A Mainnet address stops Zebra from starting on Testnet, and the other way round.

Paying miners out and handling the wallet are outside this section. For the wallet side, see [Zallet](/zcash-tech/zallet).

## Tips and Best Practices

- **Profitability:** Use calculators (WhatToMine, [minezec.org calculator](https://minezec.org/calculator/)). Numbers change with ZEC price, network hashrate, and electricity rates. A Z15 Pro is the current reference machine for estimates.
- **Privacy:** Prefer unified (`u1…`) addresses and no-account pools. Shield transparent payouts promptly. Avoid address reuse.
- **Security:** Use strong passwords; enable 2FA on pools/wallets. Never share private keys. Change default ASIC credentials.
- **Troubleshooting:** If no shares, check firewall, antivirus, or wrong config. Join forums like [forum.zcashcommunity.com](https://forum.zcashcommunity.com) or Reddit r/zec.
- **Monitoring:** Compare ASIC dashboard hashrate with pool-reported hashrate. Investigate rejected or stale shares. Maintain stable connectivity.
- **Environment:** Mining consumes energy; use renewable sources if possible. Heat reuse can offset some cost in colder climates.
- **Updates:** Zcash continues to evolve. Check official sources for network changes.

## Related pages

- [Zcash Mining Pools](/using-zcash/zcash-mining-pools) — pool listings and comparisons
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy) — block rewards and issuance
- [Wallets](/using-zcash/wallets) — choose a wallet for payouts
- [Zebra Full Node](/zcash-tech/zebra-full-node) — run your own node
- [minezec.org](https://minezec.org/) — privacy-focused mining field guide (home, hosted, rental, no-account pools)
