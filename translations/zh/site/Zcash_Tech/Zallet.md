<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zallet

Zallet 是一款用 Rust 编写的全节点 Zcash 钱包。它取代了过去内置于 `zcashd` 中的钱包。`zcashd` 于 2026 年 7 月 18 日在区块高度 3417100 到达支持终止并停止运行后，共识和钱包职责被拆分：**Zebra** 或 **Zakura** 验证链，而 **Zallet** 则管理密钥、扫描 note，并提供钱包 JSON-RPC 接口。

Zallet 目前处于 **beta** 阶段，尚未经过完整审查。破坏性变更可能要求删除并重新创建钱包。在阅读 [The Zallet Book](https://zcash.github.io/zallet/) 中的安全警告之前，不要将其用作存放大量 ZEC 的生产级托管方案。

---

## 简而言之

- Zallet 是一款**全节点 RPC 钱包**，不是移动轻钱包，也不是共识节点。
- 它取代了 `zcashd` 的钱包部分。节点部分则由 [Zebra](/zcash-tech/zebra-full-node) 或 [Zakura](/zcash-tech/zakura-node) 承担。
- 使用 **Rust** 编写，采用 MIT / Apache-2.0 双重许可协议，由 [zcash/zallet](https://github.com/zcash/zallet) 维护。
- 最新发布版本：**v0.1.0-beta.4**（2026 年 11 月 2 日）。它适配 [NU7](NU7.md)，并需要 `zebrad` **7.0.0 或更高版本**。
- 通过唯一的后端 **zebra** 读取链数据：`ReadStateService` 直接读取同一主机上 `zebrad` 的状态目录，并使用 Zebra 的 JSON-RPC。Zaino 后端已在 v0.1.0-beta.4 中移除。
- 提供一组兼容 **zcashd** 的 JSON-RPC 子集。部分方法有所变更，部分方法则被有意省略。
- 密钥材料始终使用 **age** 加密。交易历史、地址和 viewing key 在 `wallet.db` 中以明文存储。
- 一个已签名的压缩包中包含两个二进制文件：`zallet`（启动器）和 `zallet-zebra`。目前只有 **Linux** 能用于同步钱包：macOS 和 Windows 上尚无链后端运行。
- `zallet backup`（beta.4 新增）可为运行中或已停止的钱包创建一致的快照。
- 官方文档：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zallet为何存在

`zcashd` 曾将一个源自 Bitcoin Core 的共识节点和一个钱包打包在同一进程中。这种设计已不复存在。

| 角色 | 旧架构 | 当前架构 |
|------|-----------|---------------|
| 共识 / P2P | `zcashd` | Zebra（`zebrad`）或 Zakura |
| 钱包 / 密钥 / 余额 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| 轻客户端索引器 | `lightwalletd` | Zaino 或 `lightwalletd` |

将钱包从节点中拆分出来意味着：

- 可以更换节点软件（Zebra 或 Zakura），而无需迁移密钥。
- 钱包扫描和花费权限由一个可单独加固的进程负责。
- RPC 语义可以朝着 ZIP 32 账户、Unified Address 和 PCZT 发展，而不必受限于 `zcashd` 的旧有特性。

Zallet 是面向曾将 `zcashd` 用作热钱包、交易所后端、水龙头或挖矿奖励钱包的运营者设计的钱包。

---

## 状态

Zallet 处于 **beta** 阶段。Zallet v0.1.0-beta.2（2026 年 7 月 28 日）在 [Zcash 社区论坛钱包追踪页面](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557)中被列为支持 Ironwood。该追踪页面和 Zallet Book 都未提及 NU7。

实际使用时需要注意：

- 任何 beta 版本都可能引入破坏性变更。你可能需要删除数据目录并重新开始。
- 并非所有 `zcashd` 钱包 RPC 都已移植。
- 部分已移植方法的语义与 `zcashd` 不同。集成方必须阅读 [语义变更页面](https://zcash.github.io/zallet/zcashd/json_rpc.html)。
- 这些 crate 仍在开发中，尚未经过完整审查。
- Zallet **不是**一个 Rust 库。如果你将其作为库依赖，则不享有任何保证。

请通过 [GitHub issues](https://github.com/zcash/zallet/issues/new) 或 [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) 上的 `#wallet-dev` 频道反馈问题。

计划在预期的 RPC 接口完善后进入后续稳定阶段。届时，调用方将需要迁移到 Zallet 的方法，包括文档中说明的语义差异。

---

## 架构

Zallet 分布在多个 Cargo 工作区中，以便每个链后端都能维护自己的依赖关系图。自 v0.1.0-beta.4 起，仅提供 zebra 后端。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

两个二进制文件都会打开同一个 `wallet.db`。在 v0.1.0-beta.3 及之前的版本中，还提供 `zallet-zaino` 后端。如果你的 `zallet.toml` 设置为 `backend = "zaino"`，请将其改为 `backend = "zebra"`。钱包数据库无需迁移，数据目录中的旧 `zaino` 文件夹可以删除。

zebra 后端会直接读取 `zebrad` 的状态数据库，因此需要在**同一主机上**运行一个启用了 `indexer` 功能的 `zebrad`，并访问其状态目录。在网络上通过一个容器中的 Zallet 连接另一个容器中的 `zebrad`，目前没有受支持的配置；需要等到仅支持网络连接的后端推出后才行（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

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

Zallet 是一款**全节点钱包**：它需要一个本地验证节点。它不是轻客户端。有关轻钱包和紧凑区块服务器，请参阅 [Zaino](/zcash-tech/zaino) 和 [轻钱包节点](/zcash-tech/lightwallet-nodes)。

Zcash Foundation 的 [Z3](https://github.com/ZcashFoundation/z3) compose 配置会同时运行 Zebra + Zallet，并可选择单独运行 Zaino，供外部轻客户端使用。其固定版本的镜像早于 NU7 和 Zallet beta.4：使用前请参阅 [Z3 Stack](Z3_Stack.md)。

---

## 账户、地址和密钥

Zallet 围绕 ZIP 32 账户构建，而不是采用 `zcashd` 的单一隐式账户。

- 一个钱包可以包含**多个 BIP 39 助记词**。每个助记词都是独立的花费根，由**种子指纹**（`zip32seedfp1…`）标识。
- **账户**由种子和 ZIP 32 账户索引派生。在同一个 Zallet 实例中，每个账户还拥有一个本地 **UUID**。账户的可移植标识为 `(seedfp, account index)`。
- 地址是通过 `z_getaddressforaccount` 生成的 **ZIP 316 Unified Address**。一个账户可以有多个多样化地址；屏蔽接收方在链上无法关联。
- 导入的花费密钥（`z_importkey`）和仅监视地址（`z_importaddress`）会成为不受任何助记词覆盖的 UUID 账户。
- viewing key 可以导出和导入（`z_exportviewingkey`、`z_importviewingkey`），包括统一完整 viewing key 和传入 viewing key。

`getnewaddress` 尚未实现。请使用 `z_getnewaccount` 和 `z_getaddressforaccount`。

如果启用了 `keystore.require_backup`（即迁移后的 `zcashd` 的 `walletrequirebackup`），那么对于尚未确认备份的助记词，Zallet 会拒绝从中派生新的花费权限。

---

## 加密和备份

密钥材料**始终**经过加密。没有未加密模式，也没有 `encryptwallet` RPC——该 `zcashd` 方法从未得到完整支持。

- 初始化时会创建一个 **age** 身份文件，默认路径为 `{datadir}/encryption-identity.txt`。
- 助记词和导入的花费密钥以 age 密文形式存储在 `wallet.db` 中。
- 数据库的其余部分**未经**加密。如果有人拿到该文件，就能读取历史记录、地址和 viewing key。
- 身份文件可以使用口令短语包装（`generate-encryption-identity -p`）。通过 `walletpassphrase` RPC 解锁，通过 `walletlock` 锁定。
- 如果丢失身份文件或其口令短语，花费密钥将无法恢复。请备份身份文件和每个助记词，并单独备份你保留的任何 `wallet.db` 副本（需加密）。

在 Zallet 运行时手动复制 `wallet.db` 并非安全的备份方式：SQLite 数据可能会损坏。自 v0.1.0-beta.4 起，请使用 [`backup` 命令](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)：

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

该命令会创建运行中或已停止钱包的一致性事务快照，并检查其完整性。如果提供的是目录，它会将文件命名为 `zallet-wallet-backup-<UTC time>.db`，且绝不会覆盖现有文件。如果持续的钱包写入（例如初次同步期间的写入）不断导致复制重启，该命令会在 10 分钟后明确失败：请稍后重试，或先停止钱包。备份**不包含** age 身份文件。请备份该文件，并将其与数据库备份分开存放，因为同时持有这两者的人可以解密密钥。

---

## JSON-RPC

Zallet 通过 HTTP 和 Basic 身份验证实现部分 `zcashd` 钱包 RPC。请绑定到环回地址。远程使用应通过加密隧道进行。`rpc.allow_insecure_remote_bind` 虽然存在，但并不安全。

与 `zcashd` 相比，主要差异如下：

- `getwalletinfo` 中的余额字段为空。请使用 `z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`。
- 手续费遵循 **ZIP 317**。没有 `settxfee`。
- 花费构建正逐步转向 **PCZT**（Partially Created Zcash Transactions，ZIP 374）。PCZT RPC 已在 beta 系列中推出。
- 钱包追赶链进度或从链重组中恢复时，全局**同步锁**会阻止余额和花费 RPC（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

有意省略的方法包括 `createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet` 和 `encryptwallet`。替代方法列于 [Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)。

---

## 要求和已知问题

根据 [Zebra 中关于 Zallet](https://zebra.zfnd.org/user/zallet.html) 的书籍页面：

- **版本必须匹配。** Zallet 0.1.0-beta.3 可读取数据库格式 28，该格式由 Zebra 6.x 写入。Zebra 7.0.0 写入格式 29，因此 beta.3 的 `zebra` 后端无法读取其状态（Zebra 升级指南指出，`zaino` 后端不受影响）。NU7 需要 Zebra 7.0.0 或更高版本，因此升级任一软件之前，请查看 Zallet 的发行说明，确认支持的 Zebra 版本。
- **必须在同一台机器上运行。** Zallet 会直接读取 zebrad 的缓存目录，因此必须与 zebrad 在同一台机器上运行。远程后端目前仅是一个提案（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **索引器构建。** zebrad 必须使用 `indexer` 功能构建。发行二进制文件和已发布的 Docker 镜像均未包含该功能。缺少该功能时，Zallet 仍会启动，但读取到的花费交易索引为空。
- **将索引器保持为私有服务。** 索引器 gRPC 服务没有身份验证。请将其绑定到环回地址（书中使用 127.0.0.1:8230，JSON-RPC 则使用 127.0.0.1:8232）。
- **后端。** 书中指出，从 beta.3 之后的版本起，Zebra 是 Zallet 唯一的链后端。下文所述的 Zaino 后端适用于 beta.3 及更早版本。

---

## 开始使用

官方安装方式（Debian 软件包、Docker、发行二进制文件）详见[安装指南](https://zcash.github.io/zallet/guide/installation/index.html)。发行压缩包命名为 `zallet-v<version>-linux-<amd64|arm64>.tar.gz`，其中包含 `zallet` 和 `zallet-zebra`。Docker 镜像以 `zodlinc/zallet` 的形式发布。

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

使用 `validator_address` 将 `[indexer]` 指向本地 `zebrad` JSON-RPC 端点。此项为必填项，且不会默认使用 localhost。zebra 后端还需要 `[indexer.read_state_service]` 和 `zebrad` 7.0.0 或更高版本；该版本必须启用 `indexer` 功能构建，且其状态目录必须位于同一主机上，这样 Zallet 才能直接读取链状态。`indexer.db_path` 只配置了已移除的 Zaino 后端：现在会忽略该配置并发出警告。

使用 [StageX](https://codeberg.org/stagex/stagex/) 可以构建可复现镜像（Docker 25+、containerd 镜像存储、GNU Make）。

---

## 从 zcashd 迁移

在确认余额并成功测试恢复流程之前，请保留旧的 `zcashd` 数据目录。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

只有启用了 `zcashd-import` 功能的构建版本才包含 `migrate-zcashd-wallet`。读取 `wallet.dat` 需要 **Berkeley DB 6.2** 中的 `db_dump`，这是 `zcashd` 使用的版本。

分步操作说明：[迁移指南：从 zcashd 迁移到 Zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)。

---

## Zallet与其他软件的关系

| | Zallet | zecd | ZODL（Zashi）/ Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 产品类型 | 全节点 RPC 钱包 | 以屏蔽为先的钱包服务器 | 面向终端用户的钱包 | 共识节点 | 索引器 / lightwalletd 替代方案 |
| 替代对象 | `zcashd` 钱包 | 不是可直接替换的 `zcashd` 克隆版本 | 移动端 / 桌面应用 | `zcashd` 节点 | `lightwalletd` |
| 是否需要本地节点 | 是 | 是（默认使用 Zebra） | 否（轻客户端） | 它本身就是节点 | 是 |
| zcashd RPC 兼容性 | 设计为兼容方案 | 仅支持精心挑选的少量方法 | 不适用 | 部分兼容 / Zakura 兼容模式 | API 不同 |
| 托管模式 | 运营者在 `wallet.db` 中持有密钥 | 可通过种子恢复的服务器 | 用户设备上的密钥 | 无钱包 | 无密钥 |

Zallet 和 **zecd** 都可以部署在 Zebra 前端。需要 `z_*` 钱包接口和从 `wallet.dat` 迁移的途径时，请选择 Zallet。如果你想要的是以屏蔽为先、且明确不属于 `zcashd` 克隆版本的钱包服务器，请选择 zecd。

[zallet.io](https://www.zallet.io/) 还提供一款使用相同名称的独立消费级产品。该应用并非本项目。

---

## 相关页面

- [全节点](/zcash-tech/full-nodes) — Zebra、Zakura 和已退役的 `zcashd` 节点
- [Zebra 全节点](/zcash-tech/zebra-full-node) — Zallet 节点的默认后端会读取此节点
- [Zakura 节点](/zcash-tech/zakura-node) — 另一种验证节点
- [Zaino](/zcash-tech/zaino) — 索引器和轻客户端服务器（自 beta.4 起不再是 Zallet 后端）
- [Z3 Stack](Z3_Stack.md) — Zebra + Zallet compose 配置
- [zecd](/zcash-tech/zecd) — 另一种基于 librustzcash 的钱包服务器设计
- [Zcash钱包同步](/zcash-tech/zcash-wallet-syncing) — 屏蔽钱包如何扫描链
- [查看密钥](/zcash-tech/viewing-keys)

## 资源

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [发行版本](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 更新日志](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC 语义变更](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub 迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi 指南（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zallet compose 配置）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
