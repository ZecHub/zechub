<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zallet

Zallet 是一款使用 Rust 编写的全节点 Zcash 钱包。它取代了过去内置于 `zcashd` 中的钱包。`zcashd` 于 2026 年 7 月 18 日在区块高度 3417100 到达支持终止停用节点后，共识和钱包职责便分开了：**Zebra** 或 **Zakura** 负责验证链，**Zallet** 则负责保管密钥、扫描 note 并提供钱包 JSON-RPC 接口。

Zallet 目前处于 **beta** 阶段，尚未经过全面审查。破坏性变更可能要求删除并重新创建钱包。在阅读 [The Zallet Book](https://zcash.github.io/zallet/) 中的安全警告之前，不要将其作为存放大量 ZEC 的生产级托管方案。

---

## 简而言之

- Zallet 是一款 **全节点 RPC 钱包**，不是移动轻钱包，也不是共识节点。
- 它取代了 `zcashd` 的钱包部分。节点部分由 [Zebra](/zcash-tech/zebra-full-node) 或 [Zakura](/zcash-tech/zakura-node) 承担。
- 使用 **Rust** 编写，采用 MIT / Apache-2.0 双重许可，在 [zcash/zallet](https://github.com/zcash/zallet) 中维护。
- 最新发布版本：**v0.1.0-beta.4**（2026 年 11 月 2 日）。它跟随 [NU7](NU7.md)，并且需要 `zebrad` **7.0.0 或更高版本**。
- 通过一个后端 **zebra** 读取链数据：`ReadStateService` 直接访问同一主机上 `zebrad` 的状态目录，并使用 Zebra 的 JSON-RPC。Zaino 后端已在 v0.1.0-beta.4 中移除。
- 提供 **兼容 zcashd 的 JSON-RPC** 子集。部分方法有所变更；部分方法则被有意省略。
- 密钥材料始终使用 **age** 加密。交易历史、地址和 viewing key 以明文形式存储在 `wallet.db` 中。
- 一个已签名归档中包含两个二进制文件：`zallet`（启动器）和 `zallet-zebra`。目前仅支持在 **Linux** 上同步钱包：macOS 和 Windows 上都无法运行链后端。
- `zallet backup`（beta.4 新增）可对正在运行或已停止的钱包创建一致性快照。
- 官方文档：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zallet为何存在

`zcashd` 曾将一个源自 Bitcoin Core 的共识节点和钱包打包在同一进程中。这种设计已不复存在。

| 角色 | 旧技术栈 | 当前技术栈 |
|------|-----------|---------------|
| 共识 / P2P | `zcashd` | Zebra（`zebrad`）或 Zakura |
| 钱包 / 密钥 / 余额 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| 轻客户端索引器 | `lightwalletd` | Zaino 或 `lightwalletd` |

将钱包从节点中拆分出来意味着：

- 可以更换节点软件（Zebra 与 Zakura 之间切换），而无需迁移密钥。
- 钱包扫描和花费权限由独立进程管理，可以分别进行安全限制。
- RPC 语义可以逐步转向 ZIP 32 账户、统一地址和 PCZT，而不必继续受限于 `zcashd` 的旧有特性。

Zallet 面向过去将 `zcashd` 用作热钱包、交易所后端、水龙头或挖矿付款钱包的运营者。

---

## 状态

Zallet 目前处于 **beta** 阶段。Zallet v0.1.0-beta.2（2026 年 7 月 28 日）在 [Zcash Community Forum 钱包跟踪页面](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557) 中被列为支持 Ironwood。该跟踪页面和 Zallet Book 都没有提及 NU7。

实际影响如下：

- 任何 beta 版本都可能引入破坏性变更。你可能需要删除数据目录并重新开始。
- 并非所有 `zcashd` 钱包 RPC 都已移植。
- 部分已移植方法的语义与 `zcashd` 不同。集成方必须阅读 [altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)。
- 相关 crate 仍在开发中，尚未经过全面审查。
- Zallet **不是** Rust 库。如果将其作为库依赖，不提供任何保证。

请通过 [GitHub issues](https://github.com/zcash/zallet/issues/new) 或 [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) 上的 `#wallet-dev` 频道反馈。

计划在实现预期的 RPC 接口后进入稳定阶段。届时，调用方需要迁移到 Zallet 的方法，包括文档中说明的语义差异。

---

## 架构

Zallet 通过 Cargo 工作空间拆分，以便各链后端可以使用各自的依赖关系。从 v0.1.0-beta.4 起，只发布 zebra 后端。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

两个二进制文件都会打开同一个 `wallet.db`。在 v0.1.0-beta.3 及更早版本中，还提供 `zallet-zaino` 后端。如果你的 `zallet.toml` 中写着 `backend = "zaino"`，请将其改为 `backend = "zebra"`。钱包数据库无需迁移，可以删除数据目录中的旧 `zaino` 文件夹。

zebra 后端会直接读取 `zebrad` 的状态数据库，因此需要一台 **同一主机** 上构建时启用了 `indexer` 功能的 `zebrad`，以及它的状态目录。一个容器中的 Zallet 通过网络连接到另一个容器中的 `zebrad`，目前没有受支持的部署方式；需等待仅通过网络访问的后端推出（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

典型部署方式：

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zallet 是一款 **全节点钱包**：它需要本地验证节点。它不是轻客户端。有关轻钱包和紧凑区块服务器，请参阅 [Zaino](/zcash-tech/zaino) 和 [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)。

Zcash Foundation 的 [Z3](https://github.com/ZcashFoundation/z3) compose 技术栈会一起运行 Zebra + Zallet，并可选择单独运行 Zaino，供外部轻客户端使用。其固定版本的镜像早于 NU7 和 Zallet beta.4：使用前请参阅 [Z3 Stack](Z3_Stack.md)。

---

## 账户、地址和密钥

Zallet 基于 ZIP 32 账户构建，而不是采用 `zcashd` 的单个隐式账户。

- 一个钱包可以保存**多个 BIP 39 助记词**。每个助记词都是独立的花费根，通过**种子指纹**（`zip32seedfp1…`）标识。
- **账户**通过种子和 ZIP 32 账户索引派生。在同一个 Zallet 实例中，每个账户还具有本地 **UUID**。账户的可移植身份是 `(seedfp, account index)`。
- 地址是 **ZIP 316 统一地址**，通过 `z_getaddressforaccount` 生成。一个账户可以拥有多个多样化地址；屏蔽接收方无法在链上关联。
- 导入的花费密钥（`z_importkey`）和仅观察地址（`z_importaddress`）会成为不由任何助记词覆盖的 UUID 账户。
- viewing key 可以导出和导入（`z_exportviewingkey`、`z_importviewingkey`），包括统一完整 viewing key 和传入 viewing key。

`getnewaddress` 尚未实现。请使用 `z_getnewaccount` 和 `z_getaddressforaccount`。

如果启用了 `keystore.require_backup`（也就是迁移后的 `zcashd` `walletrequirebackup`），那么对于尚未确认备份的助记词，Zallet 会拒绝从中派生新的花费权限。

---

## 加密与备份

密钥材料**始终**经过加密。没有未加密模式，也没有 `encryptwallet` RPC——该 `zcashd` 方法从未得到全面支持。

- 设置时会创建一个 **age** 身份文件，默认路径为 `{datadir}/encryption-identity.txt`。
- 助记词和导入的花费密钥会以 age 密文形式存储在 `wallet.db` 中。
- 数据库其余部分**未加密**。如果有人取得文件，就能读取历史记录、地址和 viewing key。
- 身份文件可以使用口令包装（`generate-encryption-identity -p`）。使用 `walletpassphrase` RPC 解锁；使用 `walletlock` 锁定。
- 如果丢失身份文件或其口令，花费密钥将无法恢复。请备份身份文件和每个助记词；如果保留任何 `wallet.db` 副本，也请单独加密后备份。

在 Zallet 运行时手动复制 `wallet.db` 并非安全的备份方式：SQLite 文件可能会损坏。从 v0.1.0-beta.4 起，请使用 [`backup` 命令](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)：

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

该命令会为正在运行或已停止的钱包创建与交易一致且经过完整性检查的快照。如果给定目录，它会将文件命名为 `zallet-wallet-backup-<UTC time>.db`，并且绝不会覆盖已有文件。如果钱包持续写入（例如初次同步期间），导致复制过程不断重启，该命令会在 10 分钟后明确报错退出；请稍后重试，或先停止钱包。备份**不包含** age 身份文件。请单独备份该文件，并与数据库备份分开存放，因为同时持有这两者的人可以解密密钥。

---

## JSON-RPC

Zallet 通过 HTTP 和 Basic 身份验证实现了部分 `zcashd` 钱包 RPC。请绑定到回环地址。远程使用应通过加密隧道进行。`rpc.allow_insecure_remote_bind` 虽然存在，但并不安全。

与 `zcashd` 的主要差异：

- `getwalletinfo` 中的余额字段为空。请使用 `z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`。
- 手续费遵循 **ZIP 317**。没有 `settxfee`。
- 花费构建正在迁移到 **PCZT**（部分构建的 Zcash 交易，ZIP 374）。PCZT RPC 已在 beta 系列中推出。
- 当钱包正在追赶链进度或从链重组中恢复时，全局**同步锁**会阻止余额和花费 RPC（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

有意省略的方法包括 `createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet` 和 `encryptwallet`。替代方法列于 [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)。

---

## 要求和已知问题

根据 [Zebra 手册中关于 Zallet](https://zebra.zfnd.org/user/zallet.html) 的页面：

- **版本必须匹配。** Zallet 0.1.0-beta.3 可读取数据库格式 28，该格式由 Zebra 6.x 写入。Zebra 7.0.0 写入格式 29，因此 beta.3 的 `zebra` 后端无法读取其状态（Zebra 升级指南说明 `zaino` 后端不受影响）。NU7 需要 Zebra 7.0.0 或更高版本，因此在升级任一软件之前，请查看 Zallet 的发行说明，确认支持的 Zebra 版本。
- **必须运行在同一台机器上。** Zallet 会直接读取 zebrad 的缓存目录，因此必须与 zebrad 在同一台机器上运行。远程后端目前仅是提案（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **索引器构建。** zebrad 必须在构建时启用 `indexer` 功能。发行版二进制文件和已发布的 Docker 镜像均未包含该功能。若未启用，Zallet 会启动，但读取到的花费交易索引为空。
- **保持索引器私有。** 索引器 gRPC 服务没有身份验证。请将其绑定到回环地址（手册使用 127.0.0.1:8230，JSON-RPC 使用 127.0.0.1:8232）。
- **后端。** 手册称，从 beta.3 之后的版本开始，Zebra 是 Zallet 唯一的链后端。下文所述的 Zaino 后端适用于 beta.3 及更早版本。

---

## 开始使用

官方安装方式（Debian 软件包、Docker、发行版二进制文件）见 [installation guide](https://zcash.github.io/zallet/guide/installation/index.html)。发行版归档文件命名为 `zallet-v<version>-linux-<amd64|arm64>.tar.gz`，其中包含 `zallet` 和 `zallet-zebra`。Docker 镜像以 `zodlinc/zallet` 发布。

创建新钱包的最简流程：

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

使用 `validator_address` 将 `[indexer]` 指向本地 `zebrad` JSON-RPC 端点。此参数必填，且不会默认指向 localhost。zebra 后端还需要 `[indexer.read_state_service]` 和一个版本为 7.0.0 或更高、构建时启用了 `indexer` 功能的 `zebrad`；其状态目录必须位于同一主机上，以便 Zallet 直接读取链状态。`indexer.db_path` 只配置了已移除的 Zaino 后端：现在会忽略该参数并发出警告。

可以使用 [StageX](https://codeberg.org/stagex/stagex/) 构建可复现镜像（需要 Docker 25+、containerd 镜像存储和 GNU Make）。

---

## 从 zcashd 迁移

在确认余额并测试过恢复流程之前，请保留旧的 `zcashd` 数据目录。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet` 仅适用于启用了 `zcashd-import` 功能的构建版本。读取 `wallet.dat` 需要 **Berkeley DB 6.2** 中的 `db_dump`，这是 `zcashd` 使用的版本。

分步运营者说明：[Migration Guide: zcashd 到 Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)。

---

## Zallet 与其他软件的关系

| | Zallet | zecd | ZODL（Zashi）/ Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 类型 | 全节点 RPC 钱包 | 优先支持屏蔽功能的钱包服务器 | 面向最终用户的钱包 | 共识节点 | 索引器 / lightwalletd 替代品 |
| 替代对象 | `zcashd` 钱包 | 不是可直接替换的 `zcashd` 克隆版 | 移动端 / 桌面应用 | `zcashd` 节点 | `lightwalletd` |
| 是否需要本地节点 | 是 | 是（默认使用 Zebra） | 否（轻客户端） | 本身就是节点 | 是 |
| zcashd RPC 兼容性 | 设计为兼容路径 | 仅支持少量选定方法 | 不适用 | 部分兼容 / Zakura 兼容模式 | API 不同 |
| 托管模式 | 运营者在 `wallet.db` 中持有密钥 | 可通过种子恢复的服务器 | 用户设备上的密钥 | 不含钱包 | 不含密钥 |

Zallet 和 **zecd** 都可以部署在 Zebra 前面。需要 `z_*` 钱包接口并希望从 `wallet.dat` 迁移时，请选择 Zallet。如果你想要一个优先支持屏蔽功能且明确**不是** `zcashd` 克隆版的服务器，请选择 zecd。

[zallet.io](https://www.zallet.io/) 还有一款名称相同的独立消费者产品。该应用并非本项目。

---

## 相关页面

- [Full Nodes](/zcash-tech/full-nodes) — Zebra、Zakura 和已退役的 `zcashd` 节点
- [Zebra Full Node](/zcash-tech/zebra-full-node) — 钱包 Zallet 默认后端读取的节点
- [Zakura Node](/zcash-tech/zakura-node) — 可替代的验证节点
- [Zaino](/zcash-tech/zaino) — 索引器和轻客户端服务器（自 beta.4 起不再是 Zallet 后端）
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose 技术栈
- [zecd](/zcash-tech/zecd) — 另一种基于 librustzcash 的钱包服务器设计
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — 屏蔽钱包如何扫描链
- [Viewing Keys](/zcash-tech/viewing-keys)

## 资源

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose stack)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
