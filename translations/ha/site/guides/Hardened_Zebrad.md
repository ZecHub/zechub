# Tsaron Zebra Full Node

- Yana amfani da keɓaɓɓen mai amfani marar gata da keɓewar systemd a matakin kernel (irin keɓewar da Docker ke bayarwa).  
- RPC yana aiki ne a localhost kaɗai, tare da ingantaccen tantancewa ta cookie (shi ne saitin tsoho kuma abin da aka ba da shawara).  
- A NixOS, [zcash.nix](/guides/zcash-nixos) yana kafa sabis na `zebrad` mai irin wannan keɓewa, ta hanyar ƴan layukan saitawa.  

---

## Abubuwan da ake buƙata kafin farawa

- kowace rarraba tsarin aiki da ta dogara da Ubuntu
- An girka kayan aikin Rust (`rustup` + `cargo`)
- Aƙalla 300 GB na sararin faifai da babu komai (bangaren `/var`)

---

## Saitin Sau ɗaya (A gudanar a matsayin mai amfani na yau da kullum)

### 1. Sabunta tsarin da girka abubuwan dogaro don gini

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Sabunta Rust da girka sabon sigar zebrad

NU8 ya fara aiki a Mainnet a tubalin bayanai 3,685,000 ranar 17 Disamba 2026. Zebra 8.0.0 da sababbin sigogi ne kawai ke bin chain bayan wannan tsayin; `zebrad` mai sigar 7.x ko tsohuwa yana makale da tsoffin ƙa'idoji. Gina shi na buƙatar Rust 1.91 ko sabuwa, wadda `rustup update` ke girkawa.

Idan kuna sabunta node ɗin da ke aiki daga Zebra 7.x, ku dakatar da `zebrad` da duk wani abu da ke karanta bayanan da yake amfani da su kai tsaye (kamar Zaino ko Zallet), sannan ku yi wa `/var/lib/zebrad/state/v29` ajiyar kwafi. Zebra 8 yana sauya shi zuwa tsarin bayanan v30 a farkon farawa (ba tare da sake daidaita bayanai ba), kuma 7.x ba zai iya karanta shi daga baya ba. Sabuntawa kai tsaye daga 6.x na buƙatar sake daidaita bayanai gaba ɗaya.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` kullum yana samo sabon sigar da aka fitar daga crates.io (ba a ƙayyade sigar ba). Ku sake gudanar da waɗannan umarni iri ɗaya daga baya don sabuntawa.

### Ƙirƙiri keɓaɓɓen mai amfani zebra marar gata

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Ƙirƙiri amintaccen kundin bayanai

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` yana riƙe da cookie na tantancewar RPC. Sabis ɗin da ke ƙasa zai iya rubuta bayanai a cikin waɗannan kundin biyu kaɗai, kuma systemd ba zai ƙaddamar da shi ba idan ɗaya daga cikinsu babu.

### Ƙirƙiri amintaccen fayil ɗin saitawa (`/etc/zebrad/zebrad.toml`)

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

### Ƙirƙiri ingantaccen sabis na systemd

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

Zebra yana rubuta sabon cookie duk lokacin da ya fara, kuma mai amfani `zebra` kaɗai zai iya karanta shi (yanayin 600), sannan yana share shi idan ya tsaya. Ku karanta shi da `sudo`, kamar yadda aka nuna a ƙasa. Kada ku ƙara layin `ExecStartPost=` da ke sauya yanayin cookie: yana iya gudana kafin zebrad ya rubuta cookie ɗin, kuma idan umarnin `ExecStartPost=` ya gaza, sabis ɗin zai tsaya.

---

## Amfani na Kullum - Tsarin Umarni Ɗaya

| Aiki                  | Umarni                                      | Bayani |
|-------------------------|----------------------------------------------|-------|
| **Fara**               | `sudo systemctl start zebrad`                | Umarni ɗaya |
| **Dakatar**                | `sudo systemctl stop zebrad`                 | Umarni ɗaya |
| **Matsayi**              | `sudo systemctl status zebrad`               | Yana nuna ko yana aiki |
| **Rajistan ayyuka kai tsaye**           | `journalctl -u zebrad -f -o short-precise`  | Yana maye gurbin `screen -r` |
| **Samo cookie na RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Yayin da yake aiki kaɗai |

**Gajerun laƙabi masu sauƙin amfani** (a ƙara zuwa `~/.bashrc` ko `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
