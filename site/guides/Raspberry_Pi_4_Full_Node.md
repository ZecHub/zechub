# Run a Full Node on a Raspberry Pi 4 (Zebra + Zallet)

*Migrated from the original zcashd-based guide. zcashd reached its automatic End-of-Support halt on July 18, 2026, so this guide now uses **Zebra** (the current full node, maintained by the Zcash Foundation) and **Zallet** (the wallet built to replace zcashd's built-in wallet).*

## What you'll learn
- How to flash and configure Ubuntu Server 22.04+ (64-bit) on a Raspberry Pi 4 for headless use
- How to install and run Zebra, either via Docker, a pre-built binary, or a build with the `indexer` feature that Zallet needs
- How to install, configure, and initialize Zallet, including wallet encryption setup
- How to optionally migrate an existing zcashd config/wallet into Zallet

## What changed from the old guide
The previous version of this guide walked through compiling **zcashd** natively on a Pi 4 — a single-threaded compile that took 3–4 hours because the Pi 4 doesn't have enough memory for a parallel (`-j$(nproc)`) build. Zebra and Zallet both now ship **official pre-built ARM64 binaries and Docker images**. A Zebra node on its own needs no compiling. Running Zallet on top of it does: Zallet needs Zebra's `indexer` feature, which the pre-built Zebra binaries and images leave out (Step 4, Option C).

## Prerequisites
- A Raspberry Pi 4 (4 GB RAM or more recommended)
- A microSD card (32 GB+) for the OS
- An external SSD/HDD with USB 3.0 support — **Zebra needs roughly 300 GB for cached Mainnet data**, growing over time, so don't try to run this off the microSD card alone
- A computer with a microSD card slot (to flash the OS image)
- A wired Ethernet connection or Wi-Fi
- Basic comfort with the command line over SSH

## Step 1: Flash Ubuntu Server 22.04+ (64-bit)
Zebra's and Zallet's pre-built binaries and Docker images require **glibc 2.34+**, which means **Ubuntu Server 22.04 or newer (64-bit/aarch64)**.

1. Install the Raspberry Pi Imager on your main computer.
2. Insert your microSD card.
3. Choose **Other general-purpose OS → Ubuntu → Ubuntu Server 22.04 LTS (64-bit)** (or newer).
4. Use the Imager's advanced options (gear icon) to pre-configure hostname, enable SSH, and set Wi-Fi credentials if needed, for a headless first boot.
5. Write the image, insert the card, power on the Pi.
6. SSH in: `ssh <username>@<pi-hostname-or-ip>`

## Step 2: Attach and mount external storage
1. Connect your external SSD/HDD via USB 3.0.
2. Identify the device: `lsblk`
3. Format (if new) and mount it, e.g. to `/mnt/zcash-data`, with a standard `mkfs`/`fstab` setup so it auto-mounts on reboot. Then make it yours: `sudo chown $USER: /mnt/zcash-data`.

## Step 3: Update the system
```bash
sudo apt update && sudo apt full-upgrade -y
sudo reboot
```

## Step 4: Install and run Zebra
If you plan to run Zallet (Step 5 onward), use **Option C**. Zallet reads chain data straight from Zebra's state database, and the [Zallet Book](https://zcash.github.io/zallet/guide/setup.html#reading-chain-state-from-a-local-zebrad) asks for a `zebrad` built with the `indexer` feature. The Docker image and the pre-built binaries leave that feature out. Options A and B as shown here also leave Zebra's RPC and indexer ports off, so `zallet start` stops with an error such as "transport error". If you turn those ports on and `zebra_state_path` (Step 6) points at Zebra's data, Zallet starts and shows no error, but without the feature it can't look up which transaction spent a transparent output ([Zebra Book: known issues](https://zebra.zfnd.org/user/zallet.html#known-issues)). In a Regtest test without it, a restored wallet still showed the right balance after a full scan; this was not tested on Mainnet.

Whichever option you pick, use Zebra 8.0.1 or newer. [NU8](/zcash-tech/nu8) activated on Mainnet at block 3,685,000 (17 December 2026), and Zebra 7 and older can't follow the chain past that height ([release notes](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)). Zebra 8.0.1 stops itself after block 3,777,123 (about 12 January 2027), so install a newer one before then. If you already run Zebra 7, back up `state/v29` first: Zebra 8 converts the database one way ([upgrade steps](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0)). Zallet 0.1.0-beta.6 can only read the new database format (v30).

### Option A — Docker (recommended)
```bash
sudo apt install -y docker.io
sudo usermod -aG docker $USER   # log out/in after this
docker run -d \
  --name zebra \
  -p 8233:8233 \
  -v /mnt/zcash-data/zebra:/home/zebra/.cache/zebra \
  zfnd/zebra:latest
```
Check progress: `docker logs -f zebra`

### Option B — Pre-built binary via cargo binstall
```bash
sudo apt install -y build-essential   # C compiler and linker for cargo install
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source "$HOME/.cargo/env"
cargo install cargo-binstall
cargo binstall zebrad
zebrad start
```
This installs a pre-built `aarch64` binary — no compiling required.

### Option C — Build with the `indexer` feature (needed for Zallet)
```bash
# Rust: see Option B. Build dependencies from Zebra's README ("Manual Install"):
sudo apt install -y clang libclang-dev protobuf-compiler
cargo install --locked zebrad --features indexer
mkdir -p ~/.config
zebrad generate -o ~/.config/zebrad.toml
```
This compiles Zebra on the Pi itself, which takes far longer than installing a pre-built binary. Then set these values in the existing sections of `~/.config/zebrad.toml`, which is where `zebrad` looks for its config by default:
```toml
[rpc]
listen_addr = "127.0.0.1:8232"
indexer_listen_addr = "127.0.0.1:8230"

[state]
cache_dir = "/mnt/zcash-data/zebra"
```
Start it with `zebrad start`. Its startup log lists the compiled features; `indexer` should be among them.

**On sync time:** expect this to take a while — commonly-cited first-sync figures (roughly 2 hours) come from reference hardware that is more powerful than a Pi 4's CPU, so your actual sync time on real Pi 4 hardware will likely run longer.

## Step 5: Install Zallet
Zallet is currently in **beta** (0.1.0-beta.6, released 30 December 2026) — expect breaking changes, and don't treat it as production-ready custody for significant funds yet. Use beta.5 or later: it is the first release that follows NU8. If you already run beta.4, save a copy of the wallet with `zallet -d /mnt/zcash-data/zallet backup <file>` before you upgrade, because beta.4 cannot open the wallet database once beta.5 has opened it.

### Option A — Docker (recommended)
```bash
docker pull zodlinc/zallet:latest
```
This image supports ARM64 (via a Nix-based build) and runs from a minimal, shell-less filesystem — pass configuration and data paths explicitly via `--datadir` and volume mounts (see Step 6).

If you are importing a zcashd wallet (Step 9), use Option B instead. The import needs a tool called `db_dump`, which the 0.1.0-beta.6 Docker image does not include ([a later release will](https://github.com/zcash/zallet/pull/1069)).

### Option B — Build from source
```bash
# Requires Rust 1.95+ (see Step 4B for rustup install)
sudo apt install -y clang libclang-dev protobuf-compiler
CARGO_TARGET_DIR="$HOME/zallet-build" cargo install --locked --git https://github.com/zcash/zallet.git zallet-zebra --features rpc-cli,zcashd-import
cargo install --locked --git https://github.com/zcash/zallet.git zallet
```
Zallet is two binaries: `zallet`, a launcher, and `zallet-zebra`, the backend it runs. Install both; the launcher alone stops with "failed to run the backend binary `zallet-zebra`". The `zcashd-import` feature provides the migration commands in Steps 6 and 9 and is off by default in a source build. `CARGO_TARGET_DIR` keeps the build directory, which holds the `db_dump` tool that Step 9 needs; without it, Cargo deletes that directory after installing. If you import a zcashd wallet, keep `~/zallet-build` until the import is done. Zallet's crates aren't yet published to crates.io during the beta, so installing from the git repo is the supported source method. The [release page](https://github.com/zcash/zallet/releases) also has a pre-built `linux-arm64` archive with both binaries, but without `db_dump`.

## Step 6: Configure Zallet
Create the data directory:
```bash
mkdir -p /mnt/zcash-data/zallet
```
Then create `zallet.toml` in it:
```toml
[builder.limits]
[consensus]
network = "main"
[database]
[external]
[features]
as_of_version = "0.0.0"
[features.deprecated]
[features.experimental]
[indexer]
validator_address = "127.0.0.1:8232"   # Zebra's JSON-RPC endpoint
validator_cookie_path = "/home/<username>/.cache/zebra/.cookie"
[indexer.read_state_service]
grpc_address = "127.0.0.1:8230"        # Zebra's indexer_listen_addr
zebra_state_path = "/mnt/zcash-data/zebra"   # Zebra's [state] cache_dir
[keystore]
[note_management]
[rpc]
bind = ["127.0.0.1:28232"]
```
Zallet must run on the same machine as Zebra, because it opens Zebra's state directory (read-only). Without the `[indexer.read_state_service]` section, `zallet start` fails with "the zebra-state backend requires an [indexer.read_state_service] config section". Zebra protects its RPC port with a cookie by default; `validator_cookie_path` points at that file. If you set `rpc_user`/`rpc_password` in Zebra instead, use `validator_user` and `validator_password`. There is no `validator_cookie_auth` option, and Zallet refuses to load a config with an unknown key.

**Migrating from zcashd?** If you still have an old `zcash.conf`, let Zallet write the file instead of creating it by hand (it doesn't overwrite an existing `zallet.toml` unless you add `--force`):
```bash
zallet migrate-zcash-conf --zcashd-datadir /path/to/old/zcashd/datadir -o /mnt/zcash-data/zallet/zallet.toml \
  --this-is-beta-code-and-you-will-need-to-redo-the-migration-later
```
The flag is `--zcashd-datadir`; `--datadir` is rejected here. During the beta, both migration commands refuse to run without the `--this-is-beta-code-...` flag. The generated file leaves the `[indexer]` section empty, so fill it in and add `[indexer.read_state_service]` as shown above. Also check that `[rpc]` has a `bind` line: without one, Zallet's RPC server stays off and the `zallet rpc` commands below fail.

## Step 7: Set up wallet encryption
Zallet encrypts all key material using `age`/`rage`:
```bash
zallet -d /mnt/zcash-data/zallet generate-encryption-identity -p
cargo install rage   # reads the exported recovery phrase in Step 8
```
Choose a passphrase when asked; it can't be empty. **Save it: you cannot recover the identity file without it.** Don't make the identity with `rage-keygen` 0.13.0 and its default settings: Zallet 0.1.0-beta.6 can't read that newer key type ([zallet#1051](https://github.com/zcash/zallet/issues/1051)).

## Step 8: Initialize and start the wallet
Importing a zcashd wallet? Run only `init-wallet-encryption` here, then do Step 9, then come back for the backup and `start`.

```bash
zallet -d /mnt/zcash-data/zallet init-wallet-encryption
zallet -d /mnt/zcash-data/zallet generate-mnemonic
```
**Only run `generate-mnemonic` once** unless you deliberately want multiple independent spending roots.

Back up the recovery phrase before you start Zallet. These commands fail while Zallet is running, and Zallet gives out no new address until the backup is confirmed.

```bash
zallet -d /mnt/zcash-data/zallet export-mnemonic --armor > mnemonic.age
rage -d -i /mnt/zcash-data/zallet/encryption-identity.txt mnemonic.age
zallet -d /mnt/zcash-data/zallet confirm-backup
```
`rage` shows the 24 words. Write them down with their numbers; `confirm-backup` asks for three of them.

If you imported a zcashd wallet, the phrase doesn't cover everything. Also keep the original `wallet.dat`, a copy made with `zallet backup`, and the identity file with its passphrase ([Zallet Book](https://zcash.github.io/zallet/zcashd/index.html)).

With Zebra running, start Zallet. It keeps running, so use a second terminal for other commands.

```bash
zallet -d /mnt/zcash-data/zallet start
```
The identity file has a passphrase, so unlock a new wallet before you create an account in it: `zallet -d /mnt/zcash-data/zallet rpc walletpassphrase @- 60`. This asks for the passphrase and unlocks the wallet for 60 seconds. Then create the account: `zallet -d /mnt/zcash-data/zallet rpc z_getnewaccount main`.

## Step 9: Migrating an existing zcashd wallet (optional)
Do this after `init-wallet-encryption` and before `start` in Step 8: Zebra must be running and Zallet stopped. Wait until Zebra is fully synced, or Zallet can miss older funds ([Zallet Book](https://zcash.github.io/zallet/zcashd/index.html)).

```bash
zallet -d /mnt/zcash-data/zallet migrate-zcashd-wallet --zcashd-datadir /path/to/old/zcashd/datadir \
  --this-is-beta-code-and-you-will-need-to-redo-the-migration-later
```
Reading `wallet.dat` needs Berkeley DB 6.2's `db_dump`. A source build from Step 5 uses the copy in `~/zallet-build`, so you don't need zcashd installed. If Zallet says `db_dump` was not found, first check that `wallet.dat` is in the directory you gave: a missing file gives the same message. Otherwise run the `zallet-zebra` command from Step 5, Option B, with `--force` added, or point `--zcashd-install-dir` at a zcashd install that has it. If you are importing a zcashd wallet, skip `generate-mnemonic` in Step 8: the migration brings the wallet's own mnemonic across.

## Step 10: Verify everything works
```bash
zallet -d /mnt/zcash-data/zallet rpc getwalletstatus
```
Run this while Zallet is running. When the wallet is synced, the `wallet_tip` height equals `node_tip`. Then check that balances and addresses match expectations.

## Troubleshooting
- **Zebra build/runtime issues on ARM:** if building from source, install the Rust ARM toolchain — running x86_64 build tools on ARM hardware will run noticeably slower, per Zebra's own documentation.
- **Storage filling up:** Zebra's ~300 GB footprint keeps growing — plan headroom.
- **Docker permission errors:** log out/back in after adding your user to the `docker` group, or use `sudo` in the meantime.
- **Zallet container has no shell:** the official `zodlinc/zallet` image is from-scratch by design — always pass `--datadir` explicitly and mount your data directory as a volume.

## Hardware notes vs. the old zcashd guide
A Zebra node on its own needs no compiling on the Pi, but the Zebra build that Zallet needs (Step 4, Option C) does. 4 GB RAM is a reasonable starting point; monitor with `htop` and consider the 8 GB Pi 4 variant if you see heavy swapping.

## Additional resources
- [Zebra Book](https://zebra.zfnd.org) — official Zebra documentation
- [Zallet Book](https://zcash.github.io/zallet/) — official Zallet documentation
- [zcashd End-of-Support notice](https://z.cash/support/zcashd-deprecation)

---

*If you found this guide useful, consider supporting ZecHub on its [donation page](https://zechub.wiki/donation).*
