# Укреплённый полный узел Zebra

- Использует отдельную непривилегированную учётную запись и песочницу systemd на уровне ядра (та же изоляция, что и в Docker).  
- RPC доступен только через localhost с безопасной аутентификацией cookie (по умолчанию и рекомендуется).  
- В NixOS [zcash.nix](/guides/zcash-nixos) настраивает аналогично изолированную службу `zebrad` с помощью нескольких строк конфигурации.  

---

## Предварительные требования

- любой дистрибутив на основе Ubuntu
- установленный набор инструментов Rust (`rustup` + `cargo`)
- не менее 300 ГБ свободного места на диске (раздел `/var`)

---

## Первоначальная настройка (выполняйте от имени обычного пользователя)

### 1. Обновление системы и установка зависимостей для сборки

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### Обновление Rust и установка последней версии zebrad

NU8 активировано в Mainnet на блоке 3 685 000 17 декабря 2026 года. После этой высоты цепочку продолжают отслеживать только Zebra версии 8.0.0 и новее; узел версии 7.x или старше `zebrad` застрянет на старых правилах. Для сборки требуется Rust версии 1.91 или новее, которую устанавливает `rustup update`.

Если вы обновляете существующий узел с Zebra версии 7.x, остановите `zebrad` и всё, что напрямую читает его состояние (например, Zaino или Zallet), а затем создайте резервную копию `/var/lib/zebrad/state/v29`. При первом запуске Zebra версии 8 переводит его в формат базы данных v30 (без повторной синхронизации), после чего версия 7.x уже не сможет его прочитать. При прямом обновлении с версии 6.x потребуется полная повторная синхронизация.

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` всегда загружает самую новую опубликованную версию с crates.io (версия не фиксируется). Позже повторите те же команды, чтобы выполнить обновление.

### Создание отдельного непривилегированного пользователя zebra

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### Создание защищённого каталога данных

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` хранит cookie для аутентификации RPC. Служба ниже может записывать данные только в эти два каталога, и systemd отказывается запускать её, если отсутствует хотя бы один из них.

### Создание защищённой конфигурации (`/etc/zebrad/zebrad.toml`)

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

### Создание усиленной службы systemd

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

Zebra записывает новую cookie при каждом запуске. Её может читать только пользователь `zebra` (режим 600), а при остановке службы она удаляется. Прочитайте её с помощью `sudo`, как показано ниже. Не добавляйте строку `ExecStartPost=`, изменяющую режим доступа к cookie: она может выполниться до того, как zebrad запишет cookie, а при ошибке команды `ExecStartPost=` служба остановится.

---

## Ежедневное использование — выполнение одной командой

| Действие               | Команда                                      | Примечания |
|------------------------|----------------------------------------------|------------|
| **Запуск**             | `sudo systemctl start zebrad`                | Одна команда |
| **Остановка**          | `sudo systemctl stop zebrad`                 | Одна команда |
| **Состояние**           | `sudo systemctl status zebrad`               | Показывает, запущена ли служба |
| **Текущие журналы**    | `journalctl -u zebrad -f -o short-precise`  | Заменяет `screen -r` |
| **Получить RPC-cookie** | `sudo cat /var/lib/zebrad-rpc/.cookie`       | Только во время работы |

**Удобные псевдонимы команд** (добавьте в `~/.bashrc` или `~/.zshrc`):

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
