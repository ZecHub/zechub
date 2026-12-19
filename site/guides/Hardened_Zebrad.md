# Hardened Zebra Full Node

- Uses a dedicated unprivileged user + kernel-level systemd sandboxing (same isolation as Docker).  
- RPC is localhost-only with secure cookie auth (default & recommended).  
- On NixOS, [zcash.nix](/guides/zcash-nixos) sets up a similarly sandboxed `zebrad` service from a few lines of configuration.  


---

## Prerequisites

- any Ubuntu-based distro
- Rust toolchain installed (`rustup` + `cargo`)
- At least 300 GB free disk space (`/var` partition)


---

## One-Time Setup (Run as your normal user)

### 1. Update system & install build dependencies

```
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

## Update Rust and install latest zebrad (8.0.0 or newer)

NU8 activates on Mainnet at block 3,685,000, around 03:20 UTC on 17 December 2026. Only [Zebra 8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0) and later follow the chain after that height; every 7.x release stops just before it. Building it needs Rust 1.91 or newer, which `rustup update` installs. If you are upgrading an existing node from Zebra 7.x, stop it and back up `/var/lib/zebrad/state/v29` first: Zebra 8 moves it to the new v30 database format on first start, and 7.x can't read it afterwards. A node still on 6.x needs a full resync. If you mine, check `mining.miner_address` before restarting: Zebra 8 won't start with a Sapling-only address.

```
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

## Create dedicated unprivileged zebra user

```
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```


## Create secure data directory

```
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` holds the RPC auth cookie. The service below can write only to these two directories, and systemd refuses to start it if either one is missing.

## Create secure configuration (/etc/zebrad/zebrad.toml)

```
sudo mkdir -p /etc/zebrad
sudo tee /etc/zebrad/zebrad.toml > /dev/null <<EOF
[network]
network = "Mainnet"
listen_addr = "0.0.0.0:8233"
# Peer cache. The default, ~/.cache/zebra, isn't writable by this service
cache_dir = "/var/lib/zebrad"

[state]
cache_dir = "/var/lib/zebrad"

[rpc]
# Enable RPC on localhost only (never expose to the internet!)
listen_addr = "127.0.0.1:8232"

# Cookie authentication 
enable_cookie_auth = true     # the default, shown to be explicit
# Without this line the cookie goes to ~/.cache/zebra, which this service can't write to,
# and zebrad stops at startup with "Zebra must be able to write the auth cookie to the disk"
cookie_dir = "/var/lib/zebrad-rpc"
EOF

sudo chown zebra:zebra /etc/zebrad/zebrad.toml
sudo chmod 600 /etc/zebrad/zebrad.toml
```

## Create hardened systemd service

```
sudo tee /etc/systemd/system/zebrad.service > /dev/null <<EOF
[Unit]
Description=Zebra Zcash Full Node (zebrad)
After=network.target

[Service]
Type=simple
User=zebra
Group=zebra
ExecStart=/usr/local/bin/zebrad --config /etc/zebrad/zebrad.toml start

UMask=0027

# Kernel-level sandboxing (makes native zebrad as isolated as Docker)
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
NoNewPrivileges=yes
RestrictAddressFamilies=AF_INET AF_INET6
RestrictNamespaces=yes
MemoryDenyWriteExecute=yes
ReadWritePaths=/var/lib/zebrad /var/lib/zebrad-rpc

LimitNOFILE=65535
Restart=on-failure
RestartSec=5s
EOF

sudo systemctl daemon-reload
```

Zebra writes a new cookie each time it starts, readable only by the `zebra` user (mode 600), and deletes it when it stops. Read it with `sudo`, as below. Don't add an `ExecStartPost=` line that changes the cookie's mode: it can run before zebrad has written the cookie, and a failed `ExecStartPost=` command stops the service.

## Keep zebrad upgraded: every release stops itself

Each Zebra release has an end-of-support height on Mainnet. Shortly before it (the last 4 days for 7.2.0, the last 7 days for 8.0.0), zebrad logs `Your Zebra release is too old and it will stop running`. Once the chain passes that height, zebrad halts with a `Zebra refuses to run` panic about 10 seconds after every start. `Restart=on-failure` can't get past this: the service keeps restarting into the same halt until you install a newer release.

| Release | Stops on Mainnet |
|---------|------------------|
| [7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) (22 October 2026) | after block 3,684,728, around 17 December 2026 |
| [7.1.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.1.0) (16 November 2026) | around 10 December 2026 |
| [7.2.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.2.0) (1 December 2026) | after block 3,684,728, around 17 December 2026 |
| [7.3.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.3.0) (7 December 2026) | after block 3,676,768, around 14 December 2026 |
| [8.0.0-rc.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0-rc.0) and [8.0.0-rc.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0-rc.1) (10 and 11 December 2026) | after block 3,680,355, around 15 December 2026, 19:00 UTC |
| [8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0) (15 December 2026) | after block 3,777,123, around 12 January 2027 |

So a newer release can stop before an older one: 7.1.0 stops a week before 7.0.0, 7.3.0 about two days before 7.2.0, and the 8.0.0 release candidates about two days before 7.2.0 as well. 7.3.0 is supported for only 7 days and the release candidates for 4, and their release notes ask operators to move to the next release before it stops. These dates come from each release's `end_of_support.rs` and release notes (checked 15 December 2026).

Two more things about 8.0.0 and its release candidates. They upgrade the state database from v29 to v30 one way, so copy `state/v29` in your `cache_dir` before the first start, and upgrade tools that read Zebra's state directly (Zaino, Zallet) at the same time. They also update `serde_json` to fix a crafted JSON-RPC request that could crash Zebra ([RUSTSEC-2026-0650](https://rustsec.org/advisories/RUSTSEC-2026-0650.html)); the 7.x releases ship an affected version (1.0.149), which is one more reason to keep the RPC `listen_addr` on `127.0.0.1` as configured above. 7.2.0 also fixes three ways a peer could stall a node's sync or crash it, so the Zebra team asks every node operator to be on 7.2.0 or later. Testnet nodes don't halt, but public Testnet activated NU8 at block 4,726,000: 7.x nodes forked off there and 8.0.0-rc.0 at block 4,727,361, so a Testnet node needs 8.0.0 (or rc.1), and one that finalized past those blocks on the old release must delete its Testnet state and resync. On Mainnet, NU8 activates at block 3,685,000 (around 03:20 UTC on 17 December). [8.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.0) is the only release in the table above that follows the chain past that block, so upgrade before then. It also fixes an issue that could delay responses from the JSON-RPC server (GHSA-7vxv-9632-vrcj).

zebrad logs the height it runs until once an hour, so you can check your own node:

```
journalctl -u zebrad --since "-2h" | grep -E "supported until block|stop running at block"
```

To upgrade, build the new release, then stop the service before replacing the binary (copying over a running binary fails with "Text file busy"):

```
rustup update
cargo install --locked --force zebrad
sudo systemctl stop zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
sudo systemctl start zebrad
zebrad --version
```

## Daily Usage - Single-Command Workflow

| Action                  | Command                                      | Notes |
|-------------------------|----------------------------------------------|-------|
| **Start**               | `sudo systemctl start zebrad`                | One command |
| **Stop**                | `sudo systemctl stop zebrad`                 | One command |
| **Status**              | `sudo systemctl status zebrad`               | Shows if running |
| **Live logs**           | `journalctl -u zebrad -f -o short-precise`  | Replaces `screen -r` |
| **Get RPC cookie**      | `sudo cat /var/lib/zebrad-rpc/.cookie`           | Only while running |

**Convenience aliases** (add to `~/.bashrc` or `~/.zshrc`):
```
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
