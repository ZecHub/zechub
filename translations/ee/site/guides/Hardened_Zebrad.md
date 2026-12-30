# Ɖo Ɖoɖo Ŋusẽtɔ Zebra ɣaɣla dzesi ŋɔŋlɔ blibo [Full Node]

- Eziaa dɔwɔla si me dze agbagba o kple kernel-level systemd sandboxing (ŋuteteɖeɖe si le Docker).  
- RPC ƒe dɔwɔwɔ le localhost ko, eye secure cookie auth (si wòŋlɔ ɖoɖi, eye wòle be nàzã).  
- Le NixOS la, [zcash.nix](/guides/zcash-nixos) ɖoa `zebrad` service si le sandbox me abe esia ke ene, to configuration ƒe ŋɔŋlɔ sue aɖewo ko ŋu.  

---

## Nu Siwo Hiã

- distro si nye Ubuntu ƒe nutata
- Rust toolchain si wòɖo ɖe eme (`rustup` kple `cargo`)
- Disk ƒe nɔnɔme si kɔ 300 GB alo wu (`/var` partition)

---

## Ɖoɖoɖo Ðeka (Wɔe abe wò ŋutɔ ƒe dɔwɔla ene)

### 1. Ɖo system la ŋu eye nàɖo build dependencies ɖe eme

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Ɖo Rust ŋu eye nàɖo zebrad yeyetɔ ɖe eme

NU8 ɖe Mainnet dzi le gaɖoɖowo ƒuƒoƒe [block] 3,685,000 dzi le 2026 ƒe December 17. Zebra 8.0.0 kple siwo va emegbe ko kplɔ ɖoɖonu [chain] la yina le teƒe ma; `zebrad` 7.x alo si kɔ wu la tsi ɖe se xoxowo dzi. Ehiã Rust 1.91 alo si wu, eye `rustup update` ɖoa esia ɖe eme.

Ne èle ɣaɣla dzesi ŋɔŋlɔ si wòle xoxo tso Zebra 7.x ŋu la ŋuti, ɖe `zebrad` ŋu, eye nàɖe nu siwo katã xɔa eƒe nɔnɔme ŋu (abe Zaino alo Zallet ene), eye emegbe nàwɔ `/var/lib/zebrad/state/v29` ƒe backup. Zebra 8 trɔna eƒe database ɖe v30 format dzi le eƒe dɔgbɔgblɔ gbãtɔ me (resync mele eme o), eye 7.x mate ŋu axlẽe o le esia megbe. Ne èle tsɔtsɔ tso 6.x dzaa la, ehiã be yèatrɔ dɔgbɔgblɔ blibo.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` ɖoa release yeyetɔ si woɖe ɖe go le crates.io la ɖe eme zi sia zi (version pin mele eme o). Gbugbɔ wɔ nu siawo ƒe ɖoɖo le ɣeyiɣi bubu me ne èdi be yèatrɔ.

### Wɔ zebra dɔwɔla si me dze agbagba o

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Wɔ data ƒe nɔƒe si dedie

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` nye RPC auth cookie la ƒe nɔƒe. Service si le anyi la ate ŋu aŋlɔ ɖe nɔƒe eve siawo ko, eye systemd gbea be wòaƒu dɔ ne nɔƒe evea dometɔ aɖe menɔ anyi o.

### Wɔ configuration dedie (`/etc/zebrad/zebrad.toml`)

```bash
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

### Wɔ systemd service si ŋu woɖo kpɔ

```bash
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

Zebra wɔa cookie yeye le esime wòƒua dɔ zi geɖe sia geɖe, eye `zebra` dɔwɔla la ko ate ŋu axlẽe (mode 600); ekuae ne wòdze dɔ. Xlẽe kple `sudo`, abe alesi le anyi ene. Mègatsɔ `ExecStartPost=` line si trɔa cookie ƒe mode ɖo eme o: ate ŋu awɔ dɔ hafi zebrad ŋlɔ cookie la ɖi, eye ne `ExecStartPost=` dɔwɔwɔ la dze agɔ la, service la megadze dɔ o.

---

## Ɣe sia Ɣe ƒe Zãzã - Dɔwɔwɔ si Wòwɔna kple Ŋɔŋlɔɖeɖe Ðeka

| Dɔwɔwɔ | Command | Ŋuɖoɖo |
|-------------------------|----------------------------------------------|-------|
| **Dze dɔ**               | `sudo systemctl start zebrad`                | Ŋɔŋlɔɖeɖe ɖeka |
| **Tsi dɔ**                | `sudo systemctl stop zebrad`                 | Ŋɔŋlɔɖeɖe ɖeka |
| **Nɔnɔme**              | `sudo systemctl status zebrad`               | Efia ne wòle dɔ wɔm |
| **Logwo si le yiyi edzi**           | `journalctl -u zebrad -f -o short-precise`  | Ete `screen -r` teƒe |
| **Xɔ RPC cookie**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Le esime wòle dɔ wɔm ko |

**Aliases si wòwɔa nu sesẽ** (tsɔwo ɖe `~/.bashrc` alo `~/.zshrc` me):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
