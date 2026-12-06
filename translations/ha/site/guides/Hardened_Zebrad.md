# Cikakken kariyar Zebra Full Node

- Yana amfani da keɓaɓɓen mai amfani marar gata + keɓewar systemd a matakin kernel (keɓewa ɗaya da ta Docker).  
- RPC yana aiki ne kawai a localhost, tare da ingantaccen tantancewa ta cookie (shi ne saitin tsoho kuma aka fi ba da shawara).  
- A kan NixOS, [zcash.nix](/guides/zcash-nixos) yana saita sabis ɗin `zebrad` mai irin wannan keɓewa da layukan saituna kaɗan.  


---

## Abubuwan da ake buƙata

- kowace rarrabawar Linux da aka gina bisa Ubuntu
- an shigar da kayan aikin Rust (`rustup` + `cargo`)
- Akalla 300 GB na sararin faifai kyauta (bangaren `/var`)


---

## Saitin Sau ɗaya (Gudanarwa a matsayin mai amfani na yau da kullum)

### 1. Sabunta tsarin kuma shigar da abubuwan dogaro na gini

```
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

## Sabunta Rust kuma shigar da sabuwar zebrad (7.0.0 ko sabuwa)

NU7 ta fara aiki a Mainnet a tubalin bayanai na 3,543,405. [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) da waɗanda suka biyo bayanta ne kawai ke bin chain bayan wannan tsayi, don haka `zebrad` na 6.x ko tsohuwa tana makale da tsoffin ƙa'idoji. Gina shi yana buƙatar Rust 1.91 ko sabuwa, wanda `rustup update` ke girkawa. Idan kuna sabunta node da ake da shi daga Zebra 6.x, ku fara yin ajiyar wariyar `/var/lib/zebrad/state/v28`: Zebra 7 yana mayar da shi zuwa sabon tsarin bayanan v29 a farkon farawa, kuma 6.x ba zai iya karanta shi daga baya ba.

```
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

## Ƙirƙiri keɓaɓɓen mai amfani zebra marar gata

```
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```


## Ƙirƙiri amintaccen kundin bayanai

```
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` yana adana cookie na tantancewar RPC. Sabis ɗin da ke ƙasa zai iya rubutawa a waɗannan kundin adireshi biyu kawai, kuma systemd ba zai bari ya fara ba idan ɗayansu babu.

## Ƙirƙiri amintaccen fayil ɗin saituna (/etc/zebrad/zebrad.toml)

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

## Ƙirƙiri ingantaccen sabis na systemd mai kariya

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

Zebra yana rubuta sabon cookie duk lokacin da ya fara, mai amfani `zebra` ne kaɗai zai iya karantawa (yanayin 600), kuma yana goge shi idan ya tsaya. Ku karanta shi da `sudo`, kamar yadda aka nuna a ƙasa. Kada ku ƙara layin `ExecStartPost=` da ke sauya yanayin cookie: yana iya gudana kafin zebrad ya rubuta cookie ɗin, kuma idan umarnin `ExecStartPost=` ya gaza, sabis ɗin zai tsaya.

## Amfanin Kullum - Tsarin Umurni Ɗaya

| Aiki                    | Umarni                                      | Bayani |
|-------------------------|----------------------------------------------|-------|
| **Fara**                | `sudo systemctl start zebrad`                | Umarni ɗaya |
| **Tsayar**              | `sudo systemctl stop zebrad`                 | Umarni ɗaya |
| **Matsayi**             | `sudo systemctl status zebrad`               | Yana nuna ko yana aiki |
| **Rajistan ayyuka kai tsaye** | `journalctl -u zebrad -f -o short-precise`  | Yana maye gurbin `screen -r` |
| **Samo cookie na RPC**   | `sudo cat /var/lib/zebrad-rpc/.cookie`           | Sai lokacin da yake aiki |

**Gajerun umarnin sauƙaƙawa** (ƙara su a `~/.bashrc` ko `~/.zshrc`):
```
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
