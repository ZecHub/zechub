# Zebra Nódù Kíkún tí a ti mú ààbò rẹ̀ lágbára

- Ó ń lo olùlò àkànṣe tí kò ní àṣẹ olùdarí àti ìyàsọ́tọ̀ systemd ní ìpele kernel (ìyàsọ́tọ̀ kan náà bíi Docker).  
- RPC wà fún localhost nìkan, ó sì ń lo ìjẹ́rìí cookie tó ní ààbò (àṣàyàn àkọ́kọ́ àti èyí tí a ṣeduro).  
- Lórí NixOS, [zcash.nix](/guides/zcash-nixos) ń ṣètò iṣẹ́ `zebrad` kan tí a tún ti ya sọ́tọ̀ bákan náà, pẹ̀lú ìlà ìṣètò díẹ̀.  

---

## Àwọn Ohun Tí A Nílò Ṣáájú

- distro èyíkéyìí tó dá lórí Ubuntu
- Àwọn irinṣẹ́ Rust tí a ti fi sí ẹ̀rọ (`rustup` + `cargo`)
- Ó kéré tán 300 GB ààyè disk òfo (ìpín `/var`)

---

## Ìṣètò Ìgbà Kan (Ṣe é gẹ́gẹ́ bí olùlò déédéé rẹ)

### 1. Ṣe àtúnṣe ètò náà kí o sì fi àwọn ìgbẹ́kẹ̀lé ìkọ́lé sí ẹ̀rọ

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Ṣe àtúnṣe Rust kí o sì fi zebrad tuntun jù lọ sí ẹ̀rọ

NU8 ti ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù 3,685,000 ní ọjọ́ 17 Oṣù Kejìlá 2026. Zebra 8.0.0 àti àwọn ẹ̀yà tó tẹ̀lé nìkan ló ń tẹ̀lé chain lẹ́yìn gíga yẹn; `zebrad` 7.x tàbí àtijọ́ jù bẹ́ẹ̀ lọ yóò di mọ́ àwọn òfin àtijọ́. Ìkọ́lé nílò Rust 1.91 tàbí tuntun jù, èyí tí `rustup update` ń fi sí ẹ̀rọ.

Tí o bá ń ṣe àtúnṣe nódù tó ti wà láti Zebra 7.x, dá `zebrad` dúró àti ohunkóhun tó ń ka ipò rẹ̀ tààrà (bíi Zaino tàbí Zallet), lẹ́yìn náà ṣe àfikún ìpamọ́ fún `/var/lib/zebrad/state/v29`. Zebra 8 yóò yí i padà sí ọ̀nà ìṣètò dátà v30 ní ìgbà àkọ́kọ́ tí o bá bẹ̀rẹ̀ (kò nílò láti tún sync ṣe), 7.x kò sì lè kà á lẹ́yìn náà. Ṣíṣe àtúnṣe tààrà láti 6.x nílò láti tún sync gbogbo rẹ̀ ṣe.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` máa ń gba ìtújáde tuntun jù lọ tí a tẹ̀ jáde láti crates.io ní gbogbo ìgbà (kò dì mọ́ ẹ̀yà kan pàtó). Tún àwọn àṣẹ kan náà ṣiṣẹ́ nígbà tó bá yá láti ṣe àtúnṣe.

### Ṣẹ̀dá olùlò zebra àkànṣe tí kò ní àṣẹ olùdarí

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Ṣẹ̀dá àkójọpọ̀ dátà tó ní ààbò

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` ló ń tọ́jú cookie ìjẹ́rìí RPC. Iṣẹ́ tó wà ní ìsàlẹ̀ lè kọ sí àwọn àkójọpọ̀ méjèèjì wọ̀nyí nìkan, systemd kò sì ní bẹ̀rẹ̀ iṣẹ́ náà bí ọ̀kan nínú wọn kò bá sí.

### Ṣẹ̀dá ìṣètò tó ní ààbò (`/etc/zebrad/zebrad.toml`)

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

### Ṣẹ̀dá iṣẹ́ systemd tó ní ààbò tó lágbára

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

Zebra ń kọ cookie tuntun ní gbogbo ìgbà tí ó bá bẹ̀rẹ̀; olùlò `zebra` nìkan ló lè kà á (mode 600), ó sì ń pa á rẹ́ nígbà tó bá dáwọ́ dúró. Kà á pẹ̀lú `sudo`, gẹ́gẹ́ bí a ṣe fi hàn ní ìsàlẹ̀. Má ṣe fi ìlà `ExecStartPost=` kún un tó ń yí mode cookie padà: ó lè ṣiṣẹ́ kí zebrad tó kọ cookie náà, àṣẹ `ExecStartPost=` tó bá kùnà á sì dá iṣẹ́ náà dúró.

---

## Lílò Ojoojúmọ́ - Ṣíṣàn Iṣẹ́ Pẹ̀lú Àṣẹ Kan

| Ìṣe                  | Àṣẹ                                      | Àwọn Àlàyé |
|-------------------------|----------------------------------------------|-------|
| **Bẹ̀rẹ̀**               | `sudo systemctl start zebrad`                | Àṣẹ kan |
| **Dáwọ́ dúró**                | `sudo systemctl stop zebrad`                 | Àṣẹ kan |
| **Ipò**              | `sudo systemctl status zebrad`               | Ó fi hàn bóyá ó ń ṣiṣẹ́ |
| **Àkọsílẹ̀ ìgbàlódé**           | `journalctl -u zebrad -f -o short-precise`  | Ó rọ́pò `screen -r` |
| **Gba cookie RPC**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Nígbà tó ń ṣiṣẹ́ nìkan |

**Àwọn àṣẹ àtẹ̀lé fún ìrọ̀rùn** (fi kún `~/.bashrc` tàbí `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
