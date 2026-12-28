# Full node Zebra nke e mere ka ọ sie ike

- Ọ na-eji onye ọrụ pụrụ iche na-enweghị ikike nchịkwa yana mkpuchi sandbox systemd dị n'ọkwa kernel (otu ikewapụ dị ka Docker).  
- RPC na-arụ ọrụ naanị na localhost, na-eji nyocha njirimara cookie echekwara (nke ndabara ma bụrụkwa nke a tụrụ aro).  
- Na NixOS, [zcash.nix](/guides/zcash-nixos) na-ahazi ọrụ `zebrad` nke e tinyekwara n'ime sandbox n'otu aka ahụ site na ahịrị nhazi ole na ole.  

---

## Ihe ndị achọrọ tupu ịmalite

- distro ọ bụla dabere na Ubuntu
- etinyela ngwa mmepe Rust (`rustup` + `cargo`)
- Opekata mpe 300 GB ohere diski efu (nkebi `/var`)

---

## Nhazi Otu Oge (Gbaa ya dịka onye ọrụ nkịtị gị)

### 1. Melite sistemụ ma wụnye ihe ndị dị mkpa maka iwu ya

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Melite Rust ma wụnye zebrad kachasị ọhụrụ

NU8 rụrụ ọrụ na Mainnet na block 3,685,000 na 17 Disemba 2026. Naanị Zebra 8.0.0 na nke ọhụrụ ya na-agbaso chain mgbe ịdị elu ahụ gasịrị; `zebrad` 7.x ma ọ bụ nke ochie na-anọgide n'okpuru iwu ochie. Iwu ya chọrọ Rust 1.91 ma ọ bụ nke ọhụrụ, nke `rustup update` na-etinye.

Ọ bụrụ na ị na-emelite node dị adị site na Zebra 7.x, kwụsị `zebrad` na ihe ọ bụla na-agụ steeti ya ozugbo (dịka Zaino ma ọ bụ Zallet), wee debe nkwado ndabere nke `/var/lib/zebrad/state/v29`. Zebra 8 na-agbanwe ya gaa n'ụdị nchekwa data v30 mgbe mbụ ọ malitere (ọ dịghị mkpa ịmekọrịta ọzọ), 7.x agaghịkwa enwe ike ịgụ ya ma emechaa. Iji kwalite ozugbo site na 6.x chọrọ imekọrịta data niile ọzọ.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` na-ebute ntọhapụ kacha ọhụrụ e bipụtara na crates.io oge niile (enweghị ụdị akọwapụtara nke ọma). Megharịa otu iwu ndị a ma emechaa iji kwalite.

### Mepụta onye ọrụ zebra pụrụ iche na-enweghị ikike nchịkwa

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Mepụta nchekwa data echekwara

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` na-edobe cookie nyocha njirimara RPC. Ọrụ dị n'okpuru nwere ike ide naanị na nchekwa data abụọ a, systemd agaghịkwa ekwe ka ọ malite ma ọ bụrụ na otu n'ime ha adịghị.

### Mepụta nhazi echekwara (`/etc/zebrad/zebrad.toml`)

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

### Mepụta ọrụ systemd e mere ka ọ sie ike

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

Zebra na-ede cookie ọhụrụ oge ọ bụla ọ malitere; naanị onye ọrụ `zebra` nwere ike ịgụ ya (ọnọdụ 600), ọ na-ehichapụkwa ya mgbe ọ kwụsịrị. Jiri `sudo` gụọ ya, dị ka e gosiri n'okpuru. Etinyela ahịrị `ExecStartPost=` nke na-agbanwe ọnọdụ cookie: ọ nwere ike ịrụ ọrụ tupu zebrad edee cookie ahụ, iwu `ExecStartPost=` dara ada na-akwụsịkwa ọrụ ahụ.

---

## Ojiji Kwa Ụbọchị - Usoro Otu Iwu

| Ihe a ga-eme           | Iwu                                          | Nkọwa |
|------------------------|----------------------------------------------|-------|
| **Malite**             | `sudo systemctl start zebrad`                | Otu iwu |
| **Kwụsị**              | `sudo systemctl stop zebrad`                 | Otu iwu |
| **Ọnọdụ**              | `sudo systemctl status zebrad`               | Na-egosi ma ọ na-arụ ọrụ |
| **Ndekọ dị ugbu a**    | `journalctl -u zebrad -f -o short-precise`  | Dochie `screen -r` |
| **Nweta cookie RPC**   | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Naanị mgbe ọ na-arụ ọrụ |

**Ụzọ mkpirisi dị mfe** (tinye na `~/.bashrc` ma ọ bụ `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
