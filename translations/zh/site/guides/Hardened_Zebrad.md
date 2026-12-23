# 加固的 Zebra 全节点 (Full Node)

- 使用专用的非特权用户 + 内核级 systemd 沙箱隔离（与 Docker 的隔离级别相同）。  
- RPC 仅限 localhost，并使用安全 cookie 进行身份验证（默认且推荐）。  
- 在 NixOS 上，[zcash.nix](/guides/zcash-nixos) 只需几行配置，就能设置一个采用类似沙箱隔离的 `zebrad` 服务。  

---

## 前提条件

- 任意基于 Ubuntu 的发行版
- 已安装 Rust 工具链（`rustup` + `cargo`）
- 至少 300 GB 可用磁盘空间（`/var` 分区）

---

## 一次性设置（以普通用户身份运行）

### 1. 更新系统并安装构建依赖

```bash
sudo apt update && sudo apt install -y build-essential pkg-config libclang-dev clang libssl-dev protobuf-compiler
```

### 更新 Rust 并安装最新版 zebrad

NU8 已于 2026 年 12 月 17 日在区块 3,685,000 激活 Mainnet。只有 Zebra 8.0.0 及更高版本会在该高度之后遵循这条链；7.x 或更旧版本的 `zebrad` 会停留在旧规则上。构建需要 Rust 1.91 或更新版本，`rustup update` 会安装该版本。

如果要将现有节点从 Zebra 7.x 升级，请停止 `zebrad` 以及任何直接读取其状态的程序（例如 Zaino 或 Zallet），然后备份 `/var/lib/zebrad/state/v29`。Zebra 8 会在首次启动时将其迁移到 v30 数据库格式（无需重新同步），之后 7.x 将无法读取该数据库。直接从 6.x 升级则需要完整重新同步。

```bash
rustup update
cargo install --locked --force zebrad
sudo cp ~/.cargo/bin/zebrad /usr/local/bin/zebrad
sudo chown root:root /usr/local/bin/zebrad
sudo chmod 755 /usr/local/bin/zebrad
zebrad --version
```

`cargo install --locked --force zebrad` 始终从 crates.io 获取最新发布版本（不固定版本号）。之后可重新运行相同命令进行升级。

### 创建专用的非特权 zebra 用户

```bash
sudo adduser --system --group --no-create-home --shell /usr/sbin/nologin zebra
```

### 创建安全的数据目录

```bash
sudo mkdir -p /var/lib/zebrad
sudo chown zebra:zebra /var/lib/zebrad
sudo chmod 700 /var/lib/zebrad
sudo mkdir -p /var/lib/zebrad-rpc
sudo chown zebra:zebra /var/lib/zebrad-rpc
sudo chmod 750 /var/lib/zebrad-rpc
```

`/var/lib/zebrad-rpc` 存放 RPC 身份验证 cookie。下方的服务只能写入这两个目录；如果其中任意一个不存在，systemd 就会拒绝启动服务。

### 创建安全配置（`/etc/zebrad/zebrad.toml`）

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

### 创建加固的 systemd 服务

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

Zebra 每次启动时都会写入新的 cookie，该 cookie 仅对 `zebra` 用户可读（权限模式 600），并会在服务停止时删除。请按下方所示，使用 `sudo` 读取它。不要添加会更改 cookie 权限模式的 `ExecStartPost=` 行：它可能会在 zebrad 写入 cookie 之前运行，而且如果 `ExecStartPost=` 命令失败，服务就会停止。

---

## 日常使用 - 单命令工作流

| 操作                  | 命令                                      | 备注 |
|-------------------------|----------------------------------------------|-------|
| **启动**               | `sudo systemctl start zebrad`                | 一条命令 |
| **停止**               | `sudo systemctl stop zebrad`                 | 一条命令 |
| **状态**               | `sudo systemctl status zebrad`               | 显示是否正在运行 |
| **实时日志**           | `journalctl -u zebrad -f -o short-precise`  | 替代 `screen -r` |
| **获取 RPC cookie**      | `sudo cat /var/lib/zebrad-rpc/.cookie`       | 仅在运行时可用 |

**便捷别名**（添加到 `~/.bashrc` 或 `~/.zshrc`）：

```bash
alias zebra-start='sudo systemctl start zebrad'
alias zebra-stop='sudo systemctl stop zebrad'
alias zebra-status='sudo systemctl status zebrad'
alias zebra-logs='journalctl -u zebrad -f'
alias zebra-cookie='sudo cat /var/lib/zebrad-rpc/.cookie'
```
