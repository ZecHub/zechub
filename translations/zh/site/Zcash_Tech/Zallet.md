<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zallet

Zallet 是一个用 Rust 编写的全节点 Zcash 钱包。它是对过去内置于 `zcashd` 中的钱包的替代。`zcashd` 于 2026 年 7 月 18 日在区块高度 3417100 达到停止支持终点后，共识和钱包职责被拆分：**Zebra** 或 **Zakura** 负责验证链，**Zallet** 则保管密钥、扫描 note，并提供钱包 JSON-RPC 接口。

Zallet 目前处于 **beta** 阶段，尚未经过完整审查。破坏性变更可能要求删除并重新创建钱包。在阅读 [Zallet Book](https://zcash.github.io/zallet/) 中的安全警告之前，不要将其用作存放大量 ZEC 的生产托管方案。

---

## 简介

- Zallet 是一个 **全节点 RPC 钱包**，不是移动轻钱包，也不是共识节点。
- 它取代了 `zcashd` 的钱包部分。节点部分由 [Zebra](/zcash-tech/zebra-full-node) 或 [Zakura](/zcash-tech/zakura-node) 承担。
- 使用 **Rust** 编写，采用 MIT / Apache-2.0 双重许可协议，维护于 [zcash/zallet](https://github.com/zcash/zallet)。
- 最新发布版本：**v0.1.0-beta.4**（2026 年 11 月 2 日）。它遵循 [NU7](NU7.md)，并需要 `zebrad` **7.0.0 或更高版本**。
- 通过唯一后端 **zebra** 读取链数据：`ReadStateService` 直接访问同一主机上 `zebrad` 的状态目录，并使用 Zebra 的 JSON-RPC。Zaino 后端已在 v0.1.0-beta.4 中移除。
- 提供与 **zcashd 兼容的 JSON-RPC** 子集。部分方法有所变更，部分方法则是有意省略的。
- 密钥材料始终使用 **age** 加密。交易历史、地址和 viewing key 明文存储在 `wallet.db` 中。
- 一个签名归档中包含 2 个二进制文件：`zallet`（启动器）和 `zallet-zebra`。目前**仅支持 Linux** 同步钱包：macOS 和 Windows 上都不会运行链后端。
- `zallet backup`（beta.4 新增）可以为运行中或已停止的钱包创建一致的快照。
- 官方文档：[Zallet Book](https://zcash.github.io/zallet/)。

---

## Zallet 的存在意义

`zcashd` 曾将基于 Bitcoin Core 衍生版本的共识节点和钱包捆绑在同一个进程中。这种设计已经不复存在。

| 职责 | 旧架构 | 当前架构 |
|------|-----------|---------------|
| 共识 / P2P | `zcashd` | Zebra（`zebrad`）或 Zakura |
| 钱包 / 密钥 / 余额 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| 轻客户端索引器 | `lightwalletd` | Zaino 或 `lightwalletd` |

将钱包从节点中拆分出来意味着：

- 无需迁移密钥即可更换节点软件（Zebra 与 Zakura）。
- 钱包扫描和花费权限由一个可单独加强安全防护的进程负责。
- RPC 语义可以朝着 ZIP 32 账户、统一地址和 PCZT 的方向演进，无需继续受 `zcashd` 特性的限制。

Zallet 面向过去将 `zcashd` 用作热钱包、交易所后端、水龙头或挖矿付款钱包的运营者。

---

## 状态

Zallet 目前处于 **beta** 阶段。

这在实际使用中意味着：

- 任何 beta 版本都可能引入破坏性变更。你可能需要删除数据目录并重新开始。
- 并非所有 `zcashd` 钱包 RPC 都已移植。
- 部分已移植方法的语义与 `zcashd` 不同。集成时必须阅读 [语义变更页面](https://zcash.github.io/zallet/zcashd/json_rpc.html)。
- 相关 crate 仍在开发中，尚未经过完整审查。
- Zallet **不是**一个 Rust 库。将其作为库依赖时不作任何保证。

请通过 [GitHub issues](https://github.com/zcash/zallet/issues/new) 或 [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) 上的 `#wallet-dev` 频道提供反馈。

计划在预期的 RPC 接口完备后进入后续稳定阶段。届时，调用方将需要迁移到 Zallet 的方法，包括文档中说明的语义差异。

---

## 架构

Zallet 分布在多个 Cargo 工作区中，使每个链后端都能维护各自的依赖关系。从 v0.1.0-beta.4 起，发行版只包含 zebra 后端。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

两个二进制文件都会打开同一个 `wallet.db`。截至 v0.1.0-beta.3，还提供 `zallet-zaino` 后端。如果你的 `zallet.toml` 显示 `backend = "zaino"`，请将其改为 `backend = "zebra"`。钱包数据库无需迁移，可以删除数据目录中的旧 `zaino` 文件夹。

zebra 后端直接读取 `zebrad` 的状态数据库，因此需要在**同一主机上**运行一个启用了 `indexer` 特性构建的 `zebrad`，并访问其状态目录。一个容器中的 Zallet 通过网络连接到另一个容器中的 `zebrad`，目前没有受支持的配置；需等到仅通过网络访问的后端推出（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

典型部署：

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet 是一个**全节点钱包**：它要求本地运行验证节点。它不是轻客户端。关于轻钱包和紧凑区块服务器，请参阅 [Zaino](/zcash-tech/zaino) 和 [轻钱包节点](/zcash-tech/lightwallet-nodes)。

Zcash Foundation 的 [Z3](https://github.com/ZcashFoundation/z3) compose 堆栈会一起运行 Zebra + Zallet，并可选地单独运行 Zaino，供外部轻客户端使用。其固定版本的镜像早于 NU7 和 Zallet beta.4：使用前请参阅 [Z3 堆栈](Z3_Stack.md)。

---

## 账户、地址和密钥

Zallet 采用 ZIP 32 账户模型，而不是 `zcashd` 的单个隐式账户。

- 一个钱包可以保存**多个 BIP 39 助记词**。每个助记词都是独立的花费根，用**种子指纹**（`zip32seedfp1…`）标识。
- **账户**由种子通过 ZIP 32 账户索引派生。在同一个 Zallet 实例中，每个账户还具有本地 **UUID**。账户的可移植标识是 `(seedfp, account index)`。
- 地址是 **ZIP 316 统一地址**，由 `z_getaddressforaccount` 生成。一个账户可以有多个多样化地址；屏蔽接收方在链上无法关联。
- 导入的花费密钥（`z_importkey`）和仅供查看的地址（`z_importaddress`）会成为 UUID 账户，不受任何助记词覆盖。
- viewing key 可以导出和导入（`z_exportviewingkey`、`z_importviewingkey`），包括统一全 viewing key 和传入 viewing key。

目前尚未实现 `getnewaddress`。请使用 `z_getnewaccount` 和 `z_getaddressforaccount`。

如果启用了 `keystore.require_backup`（即迁移后的 `zcashd` 的 `walletrequirebackup`），Zallet 会拒绝从尚未确认备份的助记词派生新的花费权限。

---

## 加密和备份

密钥材料**始终**经过加密。没有未加密模式，也没有 `encryptwallet` RPC——该 `zcashd` 方法从未得到完整支持。

- 初始化时会创建一个 **age** 身份，默认路径为 `{datadir}/encryption-identity.txt`。
- 助记词和导入的花费密钥会作为 age 密文存储在 `wallet.db` 中。
- 数据库其余部分不会加密。如果有人拿到数据库文件，就能读取历史记录、地址和 viewing key。
- 身份文件可以用密码短语加密封装（`generate-encryption-identity -p`）。使用 `walletpassphrase` RPC 解锁，使用 `walletlock` 锁定。
- 丢失身份文件或其密码短语会导致花费密钥无法恢复。请备份身份文件、每个助记词，以及（单独加密的）你保留的任何 `wallet.db` 副本。

在 Zallet 运行时手动复制 `wallet.db` 并不是安全的备份方式：SQLite 文件可能会损坏。从 v0.1.0-beta.4 起，请使用 [`backup` 命令](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)：

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

该命令会为运行中或已停止的钱包创建事务一致且经过完整性检查的快照。如果指定目录，它会将文件命名为 `zallet-wallet-backup-<UTC time>.db`，且不会覆盖已有文件。如果持续的钱包写入（例如初始同步期间）导致复制过程反复重启，该命令会在 10 分钟后明确报错退出：请稍后重试，或先停止钱包。备份**不包含** age 身份文件。请单独备份该文件，并与数据库备份分开存放，因为同时持有两者的任何人都能解密密钥。

---

## JSON-RPC

Zallet 通过 HTTP Basic 认证实现部分 `zcashd` 钱包 RPC。请绑定到环回地址。远程使用应通过加密隧道进行。`rpc.allow_insecure_remote_bind` 存在且不安全。

与 `zcashd` 的主要差异：

- `getwalletinfo` 上的余额字段为空。请使用 `z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`。
- 手续费遵循 **ZIP 317**。没有 `settxfee`。
- 花费构建正在转向使用 **PCZT**（部分创建的 Zcash 交易，ZIP 374）。beta 系列中已加入 PCZT RPC。
- 全局**同步锁**会在钱包追赶同步或从链重组中恢复时，阻止余额和花费 RPC（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

有意省略的方法包括 `createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet` 和 `encryptwallet`。替代方法列于 [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)。

---

## 要求和已知问题

以下内容摘自 [Zebra 关于 Zallet](https://zebra.zfnd.org/user/zallet.html) 的书籍页面：

- **版本必须匹配。** Zallet 0.1.0-beta.4 遵循 NU7，其 `zebra` 后端需要 zebrad 7.0.0 或更高版本（[发行说明](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)）。较早的 beta 版本（0.1.0-beta.3）读取数据库格式 28，该格式由 Zebra 6.x 写入，且无法读取 Zebra 7.0.0 写入的格式 29 状态。
- **必须在同一台机器上运行。** Zallet 直接读取 zebrad 的缓存目录，因此必须与 zebrad 在同一台机器上运行。远程后端目前仅为提案（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **索引器构建。** zebrad 必须使用 `indexer` 特性构建。发行版二进制文件和已发布的 Docker 镜像均未包含该特性。未启用该特性时，Zallet 可以启动，但读取到的花费交易索引为空。
- **保护索引器。** 索引器 gRPC 服务没有身份验证。请将其绑定到环回地址（书中使用 127.0.0.1:8230，JSON-RPC 使用 127.0.0.1:8232）。
- **后端。** 从 0.1.0-beta.4 起，Zebra 是 Zallet 唯一的链后端。Zaino 后端已移除。

---

## 开始使用

官方安装方式（Debian 软件包、Docker、发行版二进制文件）见 [安装指南](https://zcash.github.io/zallet/guide/installation/index.html)。发行版归档文件名为 `zallet-v<version>-linux-<amd64|arm64>.tar.gz`，其中包含 `zallet` 和 `zallet-zebra`。Docker 镜像以 `zodlinc/zallet` 发布。

最简新钱包流程：

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

使用 `validator_address` 将 `[indexer]` 指向本地 `zebrad` JSON-RPC 端点。此参数为必填项，且不会默认指向 localhost。zebra 后端还需要 `[indexer.read_state_service]` 和一个 `indexer` 特性构建的 `zebrad` 7.0.0 或更高版本；其状态目录必须位于同一主机上，以便 Zallet 直接读取链状态。`indexer.db_path` 过去只配置了已移除的 Zaino 后端：现在会忽略此设置并发出警告。

可以使用 [StageX](https://codeberg.org/stagex/stagex/)（Docker 25+、containerd 镜像存储和 GNU Make）构建可复现镜像。

---

## 从 zcashd 迁移

在确认余额并测试恢复流程之前，请保留旧的 `zcashd` 数据目录。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` 仅包含在启用了 `zcashd-import` 特性的构建中。读取 `wallet.dat` 需要 `zcashd` 使用的 **Berkeley DB 6.2** 中的 `db_dump`。

逐步操作说明：[迁移指南：zcashd 至 Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)。

---

## Zallet 与其他软件的关系

| | Zallet | zecd | ZODL（Zashi）/ Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 定义 | 全节点 RPC 钱包 | 以屏蔽优先的钱包服务器 | 面向终端用户的钱包 | 共识节点 | 索引器 / lightwalletd 替代品 |
| 替代对象 | `zcashd` 钱包 | 并非可直接替换的 `zcashd` 克隆版 | 手机 / 桌面应用 | `zcashd` 节点 | `lightwalletd` |
| 需要本地节点 | 是 | 是（默认使用 Zebra） | 否（轻客户端） | 它本身就是节点 | 是 |
| zcashd RPC 兼容性 | 定位为兼容路线 | 仅支持少量选定子集 | 不适用 | 部分兼容 / Zakura 兼容模式 | API 不同 |
| 托管模式 | 运营者在 `wallet.db` 中持有密钥 | 可通过种子恢复的服务器 | 用户设备密钥 | 没有钱包 | 没有密钥 |

Zallet 和 **zecd** 都可以部署在 Zebra 前面。需要 `z_*` 钱包接口和从 `wallet.dat` 迁移的途径时，选择 Zallet。如果你想要以屏蔽优先、并明确不作为 `zcashd` 克隆版的钱包服务器，则选择 zecd。

---

## 相关页面

- [全节点](/zcash-tech/full-nodes) — Zebra、Zakura 和已退役的 `zcashd` 节点
- [Zebra 全节点](/zcash-tech/zebra-full-node) — Zallet 默认后端读取的节点
- [Zakura 节点](/zcash-tech/zakura-node) — 另一种验证节点
- [Zaino](/zcash-tech/zaino) — 索引器和轻客户端服务器（自 beta.4 起不再是 Zallet 后端）
- [Z3 堆栈](Z3_Stack.md) — Zebra + Zallet compose 堆栈
- [zecd](/zcash-tech/zecd) — 另一种基于 librustzcash 的钱包服务器设计
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing) — 屏蔽钱包如何扫描链
- [查看密钥](/zcash-tech/viewing-keys)

## 资源

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [版本](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 更新日志](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC 语义变更](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub 迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi 指南（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zallet compose 堆栈）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
