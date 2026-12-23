# Hardened Zebra повний вузол

- Використовує окремого непривілейованого користувача та ізоляцію systemd на рівні ядра (такий самий рівень ізоляції, як у Docker).  
- RPC доступний лише через localhost і використовує автентифікацію захищеним cookie (типово й рекомендовано).  
- У NixOS [zcash.nix](/guides/zcash-nixos) налаштовує так само ізольовану службу `zebrad` за допомогою кількох рядків конфігурації.  

---

## Передумови

- Будь-який дистрибутив на основі Ubuntu
- Встановлений ланцюжок інструментів Rust (`rustup` + `cargo`)
- Щонайменше 300 GB вільного місця на диску (розділ `/var`)

---

## Початкове налаштування (виконайте від імені звичайного користувача)

### 1. Оновіть систему й установіть залежності для збирання

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Оновіть Rust і встановіть найновішу версію zebrad

NU8 активовано в Mainnet на блоці 3,685,000 17 грудня 2026 року. Після цього номера висоти ланцюгом слідують лише Zebra версії 8.0.0 і новіші; `zebrad` версії 7.x або старіша застрягне на старих правилах. Для збирання потрібен Rust версії 1.91 або новішої, яку встановлює `rustup update`.

Якщо ви оновлюєте наявний вузол із Zebra версії 7.x, зупиніть `zebrad` і все, що безпосередньо читає його дані (наприклад, Zaino або Zallet), а потім створіть резервну копію `/var/lib/zebrad/state/v29`. Zebra версії 8 під час першого запуску переводить його на формат бази даних v30 (без повторної синхронізації), і після цього версія 7.x вже не зможе її читати. Для прямого оновлення з версії 6.x потрібна повна повторна синхронізація.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` завжди завантажує найновіший опублікований випуск із crates.io (без фіксації версії). Щоб оновити пізніше, повторіть ті самі команди.

### Створіть окремого непривілейованого користувача zebra

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Створіть захищений каталог даних

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` зберігає cookie автентифікації RPC. Служба нижче може записувати лише в ці два каталоги, і systemd відмовиться запускати її, якщо будь-якого з них немає.

### Створіть захищену конфігурацію (`/etc/zebrad/zebrad.toml`)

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

### Створіть посилену службу systemd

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

Zebra створює новий cookie під час кожного запуску, доступний для читання лише користувачеві `zebra` (режим 600), і видаляє його після зупинки. Прочитайте його за допомогою `sudo`, як показано нижче. Не додавайте рядок `ExecStartPost=`, який змінює режим cookie: він може виконатися до того, як zebrad запише cookie, а помилка команди `ExecStartPost=` зупинить службу.

---

## Щоденне використання — робочий процес однією командою

| Дія                  | Команда                                      | Примітки |
|-------------------------|----------------------------------------------|-------|
| **Запустити**               | `sudo systemctl start zebrad`                | Одна команда |
| **Зупинити**                | `sudo systemctl stop zebrad`                 | Одна команда |
| **Стан**              | `sudo systemctl status zebrad`               | Показує, чи запущена служба |
| **Поточні журнали**           | `journalctl -u zebrad -f -o short-precise`  | Замінює `screen -r` |
| **Отримати RPC cookie**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Лише під час роботи служби |

**Зручні псевдоніми команд** (додайте до `~/.bashrc` або `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
