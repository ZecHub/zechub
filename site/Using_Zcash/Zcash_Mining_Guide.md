# Zcash Mining Guide: Joining a Mining Pool with Personal Hardware

Point your Equihash ASIC (or hobby GPU) at a pool, share the work with other miners, and get steady ZEC payouts instead of waiting years for a solo block.

> **Further reading**  
> For a complementary privacy-focused field guide covering home mining (including 240 V power and heat reuse), no-account / KYC-free pools, shielded payouts, hosted mining, and hashrate rental, see [minezec.org](https://minezec.org/). It is an independent community resource.

## TL;DR

- Zcash uses Equihash (200,9) proof of work. ASICs dominate the network; GPUs are mainly for hobbyists and testing.
- Solo mining rarely finds a block for small setups. A pool combines hashrate and pays you a share of each block it finds.
- You need three things: a Zcash wallet address for payouts, mining hardware, and mining software (or the ASIC's built-in dashboard).
- Prefer unified (`u1…`) addresses for shielded payouts where the pool supports them. Shield transparent payouts promptly.
- Pools differ by fee (typically 0–3%), payout method (PPLNS, PPS+, TIDES, etc.), minimum payout, shielded support, and server location.
- Check profitability first: electricity price, hardware cost, and the ZEC price decide whether mining pays at all.
- Advanced route: run your own Zebra node and mine against its `getblocktemplate` RPC.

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

### Block time and rewards

NU7 activated ZIP 218, which shortens the target block time from 75 seconds to 25 seconds (3,456 blocks per day) and sets the block subsidy to 0.52083333 ZEC. Of each subsidy, 80% goes to the miner (~0.4167 ZEC), 12% to a coinholder-controlled fund, and 8% to Zcash Community Grants. Daily issuance remains roughly the same as before NU7 because blocks arrive three times as often. The halving interval is 5,040,000 blocks. See [Zcash Monetary Policy](https://zechub.wiki/zcash-monetary-policy) for the full schedule.

For a miner this means blocks and pool shares arrive more often, with a smaller reward each. Your expected share of the daily reward still depends on your hashrate compared with the whole network.

## Requirements

### Hardware

**ASIC Mining (recommended):**

- Equihash-compatible ASICs such as the Bitmain Antminer Z15 Pro (~840 kSol/s, ~2,780 W) or earlier Z15-series units.
- Current full-size Equihash ASICs typically require a dedicated 200–240 V circuit (similar to a dryer outlet). Plan for continuous load and proper electrical installation.
- These machines are loud (~75 dB) and produce significant heat. Suitable for dedicated spaces such as a garage, workshop, or outdoors. Heat can be reused for space heating in cooler months.
- Buy from reputable sources. Emerging smaller/lower-power home units are in development; verify specifications before purchase.

**GPU Mining (hobby / testing only):**

- NVIDIA or AMD GPUs with at least 4 GB VRAM (e.g., RTX 3060 or similar).
- Far less efficient than ASICs. Multi-GPU rigs can achieve modest hashrates but are not competitive for profitability.
- Requires a suitable motherboard, sufficient PSU, and good cooling.

**General:** Stable internet and a computer for setup/monitoring. ASICs dominate the network.

### Software

- **Operating System:** Windows 10/11 or Linux (Ubuntu recommended for stability).
- **Mining Software:**
  - For ASICs: Use the manufacturer's built-in firmware/dashboard (e.g., Bitmain's web interface).
  - For GPUs: lolMiner, GMiner, or miniZ. Download from official GitHub repositories.
- **Wallet:** A Zcash wallet to receive payouts. Recommended:
  - Shielded / unified: ZODL Wallet, Zingo, Zkool.
  - Prefer a unified address (`u1…`) for shielded payouts where the pool supports it.
  - Transparent (`t1…`) addresses are simpler but less private — shield promptly.
  - Download from official sources. Back up your seed phrase securely.

### Other

- **Electricity:** Calculate costs carefully. A Z15 Pro draws ~2.8 kW continuously.
- **Antivirus:** Disable during setup as it may flag miners as threats.
- **Privacy notes:** Newly mined coins have no purchase history on-chain. Off-chain signals (hardware purchase records, power bills, IP address to the pool) can still exist. Prefer no-account pools and shielded payouts where practical.

## Step-by-Step Guide to Joining a Mining Pool

### Step 1: Set Up Your Zcash Wallet

1. Download and install a wallet from official sources.
2. Create a new wallet and back up your seed phrase securely.
3. Generate a receiving address. Prefer a unified (`u1…`) address for shielded payouts if the pool supports it. Note it down.
4. If using a transparent address (`t1…`), use it only for mining and shield the funds promptly.

### Step 2: Prepare Your Hardware

**For ASICs:**

1. Connect the ASIC to a suitable 200–240 V power circuit and Ethernet.
2. Find its IP address using a network scanner or the manufacturer's tool.
3. Access the web dashboard (default credentials are often root/root — change them).

**For GPUs (hobby only):**

1. Install GPUs and update drivers.
2. Ensure adequate cooling and power delivery.

> **Warning:** Ensure proper ventilation. Mining generates substantial heat. Start small to test.

### Step 3: Choose and Join a Mining Pool

Mining pools distribute work and share rewards based on your contributed hashrate. Select based on fees (typically 0–3%), payout method, minimum payout, shielded/unified support, server location (low latency), reliability, and whether an account or KYC is required.

**Pools the community uses.** Fees, payout minimums, and rules change — confirm them on each pool's site:

- **2Miners** (zec.2miners.com): ~1% fee, PPLNS (solo option available), no registration required.
- **F2Pool** (zec.f2pool.com): PPS+ style, multi-coin support.
- **ViaBTC** (zec.viabtc.com): PPS+/PPLNS options, global servers.
- **AntPool** (zec.antpool.com): Bitmain-associated, ASIC-friendly.
- **Foundry Zcash Pool**: Professional/institutional pool using PPLNS. Requires account verification. Best suited for larger operators.
- **Luxor**: Established pool with FPPS options.
- **Sovright** (mining.sovright.com): Stratum V2 testnet pool for testing. No live ZEC payouts. See dedicated section below.
- Others: Kryptex, Sluicey, and smaller no-account options.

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

**For GPUs (example: lolMiner):**

```bash
lolMiner.exe --coin ZEC --pool zec.2miners.com:1010 --user YOUR_WALLET_ADDRESS.WORKER_NAME --pass x
```

Replace `YOUR_WALLET_ADDRESS` with your ZEC address and set a worker name. Use regional servers when available.

**Test:** Run for 10–15 minutes and check for accepted shares and hashrate.

### Step 5: Start Mining and Monitor

1. Launch the miner or confirm the ASIC is hashing.
2. Monitor via:
   - Pool dashboard (look up by wallet address for no-account pools): hashrate, unpaid balance, accepted shares.
   - Software console or ASIC dashboard: errors, temperature (keep within manufacturer limits).
   - Optional: HiveOS or SimpleMining OS for remote management.
3. Payouts: Most pools pay automatically when you reach the minimum. Confirm the rules.

## Other Ways to Obtain Hashrate

- **Hosted mining:** You own the machine; a facility handles power, cooling, and often repairs. You still choose the pool and payout address. See [minezec.org hosted mining](https://minezec.org/hosting/).
- **Hashrate rental:** Rent Equihash hashrate on a marketplace and point it at a pool. No hardware to house, but costs can exceed earnings and prices move. See [minezec.org hashrate rental](https://minezec.org/rental/).

## Mining against your own Zebra node

Everything above points your miner at someone else's pool. The other route is to run a node yourself and have your mining software ask it for work. Since zcashd halted on 18 July 2026, that means Zebra.

Zebra's part is small and specific: it builds block templates and accepts solved blocks over its RPC interface. The hashing is done by mining software or an ASIC.

### Configuration notes

- Enable the RPC interface carefully. `rpc.enable_cookie_auth = false` turns authentication off — anything that can reach the port can call it. Prefer cookie authentication.
- Zebra reads config from the default location. Pass `-c /path/to/zebrad.toml` to use another file.
- Wait for sync to finish (`sync_percent=100.000%`).

### Test with getblocktemplate

```bash
curl --silent --data-binary '{"jsonrpc": "1.0", "id":"curltest", "method": "getblocktemplate", "params": [] }' \
  -H 'Content-type: application/json' \
  http://__cookie__:PASSWORD@127.0.0.1:8232/ | jq
```

A working setup returns a result object with fields such as `previousblockhash`, `coinbasetxn`, `target`, and `height`.

### Point mining software at it

Give your mining or pool software the RPC endpoint (`127.0.0.1:8232`) and the cookie credentials. Zebra supports the RPC methods needed to run most mining pool software.

**Notes:**
- s-nomp is experimental / for testing only and has limited compatibility with recent network upgrades.
- Zebra ships a Docker Compose example in `docker/mining/` (includes a pool and optional CPU miner). Treat it as a learning tool.

### Docker example (loopback RPC only)

```bash
docker run -d --name zebra_local \
  -e ZEBRA_MINING__MINER_ADDRESS="YOUR_ADDRESS" \
  -e ZEBRA_RPC__LISTEN_ADDR=0.0.0.0:8232 \
  -p 8233:8233 \
  -p 127.0.0.1:8232:8232 \
  -v zebrad-cache:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```

Retrieve the cookie with:

```bash
docker exec -it zebra_local cat /home/zebra/.cache/zebra/.cookie
```

The `127.0.0.1:` prefix on the RPC port publish keeps it off the public network. For Testnet, adjust network, ports, and address accordingly.

Paying miners out and handling the wallet are outside this section. See Zallet and the Zebra documentation for more details.

## Sovright: Testnet Pool and Relay Network

Sovright (sovright.com) runs a Stratum V2 mining pool and a separate block relay network.

### Mining Pool (mining.sovright.com)

Sovright's pool runs on a public Zcash testnet (Stratum V2), not mainnet. The testnet does not pay out real ZEC. Use it to test miner configuration.

No account is required to start. Point a CPU or ASIC Equihash miner at the pool and shares appear on a live dashboard.

Sovright publishes an open-source Stratum V2 proxy:

```bash
git clone https://github.com/sovright/mining-infra
cd mining-infra
cargo build --release -p sovright-v1-stratum-proxy
./target/release/sovright-v1-stratum-proxy --listen 0.0.0.0:3334 --upstream 34.28.134.13:3333
```

Point your miner at the proxy:

```
stratum+tcp://<your-proxy-ip>:3334
```

using a worker name like `yourname.rig1`.

Sovright's transparency page states an "include all" policy for shielded transactions. Each block gets a signed attestation so the policy can be checked independently. Create an account at mining.sovright.com to track your own workers.

### Relay Network (relay.sovright.com)

Sovright runs a public block relay network on Zcash mainnet. Faster block propagation reduces orphan risk. The relay forwards blocks across regions using compact block relay with forward error correction.

The public dashboard shows the effect live. This is infrastructure for pool operators, not individual miners. Contact support@sovright.com for relay peer details.

## Tips and Best Practices

- **Profitability:** Use calculators (WhatToMine, minezec.org). Numbers change with ZEC price, network hashrate, and electricity rates. A Z15 Pro is the current reference machine for estimates.
- **Privacy:** Prefer unified (`u1…`) addresses and no-account pools. Shield transparent payouts promptly. Avoid address reuse.
- **Security:** Use strong passwords and 2FA where available. Never share private keys. Change default ASIC credentials.
- **Troubleshooting:** If no shares, check firewall, antivirus, configuration, and latency. Join [forum.zcashcommunity.com](https://forum.zcashcommunity.com) for help.
- **Monitoring:** Compare ASIC dashboard hashrate with pool-reported hashrate. Investigate rejected or stale shares. Maintain stable connectivity.
- **Environment:** Mining consumes energy. Use renewable sources if possible. Heat reuse can offset some cost in colder climates.
- **Updates:** Zcash continues to evolve. Check official sources for network changes.

## Related pages

- [Zcash Mining Pools](https://zechub.wiki/using-zcash/zcash-mining-pools) — pool listings and comparisons
- [Zcash Monetary Policy](https://zechub.wiki/zcash-monetary-policy) — block rewards and issuance
- [Wallets](https://zechub.wiki/using-zcash/wallets) — choose a wallet for payouts
- [Zebra Full Node](https://zechub.wiki/zebra) — run your own node
- [minezec.org](https://minezec.org/) — privacy-focused mining field guide (home, hosted, rental, no-account pools)
