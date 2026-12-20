# Nódù Kíkún tí a ti mú ààbò rẹ̀ lágbára Zebra

- Ó ń lo aṣàmúlò aláìní àṣẹ àkànṣe àti ìyàsọ́tọ̀ systemd ní ipele kernel (ìyàsọ́tọ̀ kan náà bíi ti Docker).  
- RPC wà fún localhost nìkan, ó sì ń lo ìfọwọ́sí secure cookie (ètò àìyípadà àti èyí tí a dámọ̀ràn).  
- Lórí NixOS, [zcash.nix](/guides/zcash-nixos) ń ṣètò iṣẹ́ `zebrad` kan tí a yà sọ́tọ̀ bákan náà pẹ̀lú àwọn ìlà díẹ̀ ti ìṣètò.  


---

## Àwọn ohun tí a nílò ṣáájú

- distro èyíkéyìí tó dá lórí Ubuntu
- irinṣẹ́ ìkọ́lé Rust tí a ti fi sí ẹ̀rọ (`rustup` + `cargo`)
- Ó kéré tán 300 GB ààyè disiki òfo (ìpín `/var`)


---

## Ìṣètò Ìgbà Kan (Ṣe é gẹ́gẹ́ bí aṣàmúlò déédéé rẹ)

### 1. Ṣe àtúnṣe ètò náà kí o sì fi àwọn ìgbẹ́kẹ̀lé ìkọ́lé sí i

```
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

## Ṣe àtúnṣe Rust kí o sì fi zebrad tuntun jù lọ sí i (7.0.0 tàbí tuntun jù bẹ́ẹ̀ lọ)

NU7 ti ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù 3,543,405. [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) àti àwọn àtẹ̀lé rẹ̀ nìkan ló ń tẹ̀lé chain lẹ́yìn gíga yẹn, nítorí náà 6.x tàbí `zebrad` àtijọ́ jù bẹ́ẹ̀ lọ yóò di mọ́ àwọn òfin àtijọ́. Kí a tó lè kọ́ ọ, a nílò Rust 1.91 tàbí tuntun jù bẹ́ẹ̀ lọ, èyí tí `rustup update` ń fi sí ẹ̀rọ. Tí o bá ń ṣe àgbékalẹ̀ àtúnṣe fún nódù tó ti wà láti Zebra 6.x, kọ́kọ́ ṣe àfìyèsí ààbò fún `/var/lib/zebrad/state/v28`: Zebra 7 yóò yí i padà sí ìṣètò dátà v29 tuntun ní ìgbà àkọ́kọ́ tí ó bá bẹ̀rẹ̀, 6.x kò sì ní lè kà á lẹ́yìn náà.

```
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

## Ṣẹ̀dá aṣàmúlò zebra àkànṣe tí kò ní àṣẹ àkànṣe

```
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```


## Ṣẹ̀dá àkójọpọ̀ dátà tó ní ààbò

```
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` ló ń tọ́jú kuki ìfọwọ́sí RPC. Iṣẹ́ tó wà ní ìsàlẹ̀ yìí lè kọ sínú àwọn àkójọpọ̀ dátà méjèèjì wọ̀nyí nìkan, systemd yóò sì kọ̀ láti bẹ̀rẹ̀ iṣẹ́ náà tí ọ̀kan nínú wọn kò bá sí.

## Ṣẹ̀dá ìṣètò tó ní ààbò (/etc/zebrad/zebrad.toml)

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

## Ṣẹ̀dá iṣẹ́ systemd tó mú ààbò lágbára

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

Zebra ń kọ kuki tuntun ní gbogbo ìgbà tí ó bá bẹ̀rẹ̀, aṣàmúlò `zebra` nìkan ló lè kà á (mode 600), ó sì ń pa á rẹ́ nígbà tó bá dá iṣẹ́ dúró. Lo `sudo` láti kà á, gẹ́gẹ́ bí a ṣe ṣàlàyé ní ìsàlẹ̀. Má ṣe fi ìlà `ExecStartPost=` kún un tó ń yí mode kuki padà: ó lè ṣiṣẹ́ kí zebrad tó kọ kuki náà, àṣẹ `ExecStartPost=` tó bá kùnà sì máa dá iṣẹ́ náà dúró.

## Ìlò Ojoojúmọ́ - Ṣíṣàn Iṣẹ́ Pẹ̀lú Àṣẹ Kan

| Ìṣe                  | Àṣẹ                                      | Àlàyé |
|-------------------------|----------------------------------------------|-------|
| **Bẹ̀rẹ̀**               | `sudo systemctl start zebrad`                | Àṣẹ kan |
| **Dá dúró**                | `sudo systemctl stop zebrad`                 | Àṣẹ kan |
| **Ipò**              | `sudo systemctl status zebrad`               | Ó fi hàn bóyá ó ń ṣiṣẹ́ |
| **Àkọsílẹ̀ iṣẹ́ lọ́wọ́lọ́wọ́**           | `journalctl -u zebrad -f -o short-precise`  | Ó rọ́pò `screen -r` |
| **Gba kuki RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`           | Nígbà tó bá ń ṣiṣẹ́ nìkan |

**Àwọn àṣẹ àfikún fún ìrọ̀rùn** (fi kún `~/.bashrc` tàbí `~/.zshrc`):
```
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
