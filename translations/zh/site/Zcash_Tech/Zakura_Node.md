<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zakura节点

Zakura 是一款免费、开源的 Zcash 全节点实现，专为大规模运行而构建。它从 [Zebra](/zcash-tech/zebra-full-node) 分叉而来，由 **Valar Group** 与 **Project Tachyon** 合作开发，Zakura 带来了显著更快的同步速度、原生区块修剪功能，以及兼容旧版 `zcashd` 工具的兼容层。1.0.0 版于 2026 年 7 月 15 日发布，1.7.0 版（2026 年 10 月 22 日）新增了 NU7 支持。新版本发布频繁，请查看 [Zakura 发布](https://github.com/zakura-core/zakura/releases)以了解当前版本。此后版本快速迭代：1.7.0 版（2026 年 10 月 22 日）在主网上激活了 NU7，1.8 系列则于 11 月接续发布。

---

## 简而言之

- Zakura 是一款以 Rust 编写的 Zcash 全节点，由 Zebra 分叉而来，并与其保持共识兼容。
- NU7 于 2026 年 11 月 6 日激活。主网节点需要运行 Zakura 1.7.0 或更高版本，或 Zebra 7.0.0 或更高版本。
- 根据项目方提供的数据，原生区块修剪和已发布的快照可减少磁盘占用并缩短同步时间。
- 可选的兼容模式可复现旧版 zcashd RPC 接口。
- 实验性 P2P 传输功能默认关闭，目前尚未针对生产环境进行强化。

---

## 什么是 Zakura？

Zakura 是一款从零开始设计、旨在满足大规模生产环境需求的 Zcash 全节点。它与 Zebra 保持共识兼容——也就是说，它会验证并遵循相同的 Zcash 协议规则——同时 Zakura 还引入了重大的工程改进，旨在降低运行 Zcash 全节点的门槛。

该项目由 **Project Tachyon**（由 Sean Bowe 牵头，他是 Zcash 最初的密码学工程师之一）和 **Valar Group**（由 Dev Ojha 牵头）共同推进。双方致力于新一代 Zcash 协议改进，而 Zakura 则是这项工作的参考节点。

---

## 主要功能

### 链同步速度提升 5 倍

与 Zebra 相比，Zakura 的 blockchain 同步速度大约快 5 倍。这让需要快速启动节点或从停机状态恢复的运营者更容易实际部署。

### 快照引导

Zakura 发布预构建的链快照，以缩短初始同步时间。以下数据来自项目方：

| Bootstrap方式 | 耗时 |
|-----------------|------|
| 存档快照 | 约 37 分钟 |
| 修剪快照 | **不到 2 分钟** |
| Zebra（完整同步） | 约 20 小时 |

修剪快照大小约为 **11 GB**，与从创世区块开始同步相比，可将节点引导速度提高 **680 倍**。

### 原生区块修剪

Zakura 支持可配置的区块修剪，允许节点运营者设定要保留多少链历史数据。这使得在存储空间有限的硬件上运行全节点成为现实，对于不需要完整历史链数据的验证者、开发者和基础设施提供商而言尤其有用。

### zcashd RPC 兼容模式

Zakura 提供一种兼容模式，可复现旧版 `zcashd` JSON-RPC 接口。依赖 `zcashd` RPC 的现有钱包、交易所和集成服务可以切换到 Zakura，无需修改代码。

### 实验性 P2P 传输层

Zakura 附带新一代点对点传输层，**默认关闭**。启用后，该传输层的目标包括：

- 网络范围内最坏情况下的区块传播时间低于 500 毫秒
- 聚合内存池，以提高交易中继效率

README 警告称，该传输层存在已知的拒绝服务风险，目前尚未针对生产环境进行强化。在 1.7.0 版中，它改为使用由 Zakura 所有的 QUIC 传输层（`zakura-quic`）；更早版本只能通过旧版 Zcash 协议连接到该传输层。

该传输层展示了未来 Zcash 网络层改进的雏形，这些改进正由 Project Tachyon 开发。

### NU7和Ironwood

Zakura 与 Ironwood（NU6.3）兼容，该版本于 2026 年 7 月 28 日在主网上激活。1.7.0 版于 2026 年 10 月 22 日发布，并在区块高度 3,543,405 处于主网上激活 NU7。根据发布说明，旧版会在 NU7 之前主动停止，而旧版 zcashd 兼容旁路程序会在 NU7 激活时停止跟随链。上一发布系列在主网的支持终止区块高度为 3,640,098，预计于 2026 年 12 月 4 日（UTC）到达。

#### 升级到 1.7.0

发布说明列出了可能导致节点无法启动的变更。升级前请先检查：

- `[network.zakura]` 下的 `nat_traversal = true` 和 `qlog_dir` 现在会在启动时触发失败。请将 `nat_traversal` 设为 false，或将其移除。
- `tracing.endpoint_addr` 已移除。请改为在启动前设置 `tracing.filter`。
- 不再接受以周、月或年为单位的时长。请改用天或更小的单位。
- 不再接受用作配置节的 TOML 数组，例如 `rpc = []`。
- 日志目标从 `iroh` 改为 `zakura_quic`，因此请更新 tracing 过滤器。
- 修剪后的数据库不再保留透明地址和支出者索引。因此，地址余额、UTXO 和历史记录查询会返回明确的不可用错误。数据库会原地升级，旧版二进制文件无法打开升级后的状态。

来源：[Zakura v1.7.0 版发布说明](https://github.com/zakura-core/zakura/releases/tag/v1.7.0)。

---

## Zakura Common：更快的钱包密码学运算

2026 年 8 月，Zakura 团队发布了 Zakura Common，这是一组经过加速的密码学库分叉版本，Zcash 钱包和节点都依赖这些库。Zakura 在 1.3.0 版中切换到了这套新技术栈，而 Vizor Wallet 是最早集成它的钱包之一。

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

根据 Zakura 自行开展的基准测试：

| 操作 | 加速幅度 |
|--|--|
| 移动设备上的证明生成 | 超过 14 倍（桌面设备：超过 5 倍） |
| Sinsemilla 哈希 | 超过 21 倍 |
| zk-SNARK验证 | 4–8 倍 |
| 试解密 | 超过 1.5 倍 |

对用户来说，最明显的变化是等待时间。过去，钱包构建一笔私密交易需要 3 秒以上。使用 Zakura Common 后，在许多情况下只需不到 200 毫秒。这是设备准备交易所花费的时间，并非网络确认交易所需的时间。


---

## Zakura与其他Zcash节点的关系

下方比较依据 Zakura 项目对这些节点的描述。

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| 语言 | C++（从 Bitcoin 分叉） | Rust | Rust（从 Zebra 分叉） |
| 状态 | 已弃用 | 活跃 | 活跃（v1.0.0，2026 年 7 月；v1.8.8，2026 年 11 月） |
| 同步速度 | 基准 | 参考 | 快近 5 倍（项目方数据） |
| 区块修剪 | 否 | 否 | 是 |
| 快照引导 | 否 | 否 | 是（不到 2 分钟） |
| 实验性 P2P | 否 | 否 | 是（选择启用） |

---

## 开始使用

下载选项、快照和配置文档可在以下位置找到：

- **下载和设置指南：** [zakura.com/download](https://zakura.com/download/)
- **链快照：** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **源代码：** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **发布说明：** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### 为轻钱包提供服务

Zakura 不是轻钱包服务器。它没有实现 `CompactTxStreamer`，即轻钱包（如 Zodl，原名 Zashi）使用的 gRPC 协议，因此钱包无法直接连接到 `zakurad`。若要为轻钱包提供服务，请在它前面运行以下任一程序：

- [Zaino](/zcash-tech/zaino)（首选）
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer)，Zcash Labs 的索引器和轻钱包服务器。它从 Zakura 节点读取链数据，该节点可以嵌入其自身进程中，也可以是通过 JSON-RPC 连接的远程节点

Zakura 自带的索引器 gRPC（`[rpc]` 部分中的 `indexer_listen_addr`，默认关闭）是一个独立接口：它提供区块、内存池和链尖端数据流，供你自行运行的可信软件使用，而不是轻钱包协议。仅允许在回环地址上使用明文连接，任何其他地址均需要双向 TLS（[配置参考](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)）。

### 运行前须知

1.8 版发布说明中有几点容易被运营者忽略：

- **版本会过期。** 每个 Zakura 版本都有支持终止高度，运行该版本的主网节点会在到达该区块时停止。1.8.x 版本的支持说明为："主网支持持续至区块 3,643,309，约为 2026 年 12 月 3 日"，并会在大约 3 天前发出升级警告（[v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)）。请在该日期前检查最新版本；除非有升级计划，否则不要在脚本或部署模板中固定使用旧版本。
- **自 1.8.0 版起需要 x86-64 CPU。** 发布二进制文件和 Docker 镜像使用 BMI2/ADX 指令，因此需要 Intel Broadwell、AMD Zen 或更新的处理器。在较旧的 CPU 上，`zakurad` 会在启动时报错退出，并指出缺少哪些扩展指令集。若要在这些机器上运行，请使用 `--features portable` 从源代码构建（[v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)）。
- **旧版生成的配置与原生 P2P。** `zakurad generate` 过去会写入 `peer_memory_budget_bytes = 8589934592`（8 GiB）。自 1.8.3 版起，该值可支持的原生 P2P 连接数约减半，而 4 GiB 或更低的值会导致运行原生 P2P 的节点无法启动。请将 `[network.zakura] peer_memory_budget_bytes` 提高至至少 15 GiB，或删除该行以使用新的 15 GiB 默认值（[v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)）。
- **状态工具已移入 `zakurad`。** 自 1.8.3 版起，不再随附独立的 `zakura-prune-state` 和 `zakura-rollback-state` 二进制文件，包括在 Docker 中也不再提供。请改用 `zakurad prune-state` 和 `zakurad rollback-state`。它们使用相同的参数，但会加载 `zakura.toml`，因此请传入 `--cache-dir` 以指定特定的状态目录。

---

## 相关页面

- [Zebra 全节点](Zebra_Full_Node.md) —— Zcash 上游全节点，Zakura 从它分叉而来
- [Zaino 索引器](Zaino.md) —— 一款基于 Rust 的索引器，可从 Zebra 验证者读取链数据
- [全节点](/zcash-tech/full-nodes) —— Zcash 全节点选项概览
- [轻钱包节点](Lightwallet_Nodes.md) —— 轻量级客户端替代方案

## 资源

- [介绍 Zakura —— 公告](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakura网站](https://zakura.com/)
- [在 X/Twitter](https://x.com/ZakuraZcash) 上的 Zakura
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Common 公告](https://zakura.com/announcements/zakura-common/)
