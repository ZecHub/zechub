<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 全节点 [Full Nodes]

全节点会保存一份完整的 Zcash blockchain 副本，并根据共识 [consensus] 规则检查每个新区块 [block] 和交易 [transaction]。运行自己的全节点意味着你可以自行验证链 [chain]，而不必信任他人的服务器。

## 一览

<FaqGlance items='[{"label":"Zebra · 推荐","text":"Zcash Foundation，以 Rust 编写。独立实现。钱包 [wallet] 单独运行（Zallet）。","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · 替代方案","text":"Valar Group 与 Project Tachyon 合作开发。与 Zebra 兼容共识的分叉，钱包单独运行。","href":"/zcash-tech/zakura-node"},{"label":"zcashd · 已退役","text":"Electric Coin Company。原始实现，内置钱包。已于 2026 年 7 月 18 日停止运行。","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **使用哪一个：** 今天安装 Zebra（`zebrad`）。zcashd 已停止运行：它已于 2026 年 7 月 18 日在区块高度 3417100 到达支持终止停机点，这些节点不再启动。现在节点和钱包是独立的程序，而 Zallet 连接到节点并保管密钥。

## 同步与要求

| | Zebra | Zakura |
|---|---|---|
| **最新版本** | 7.0.0（2026 年 10 月 30 日） | 1.8.3（2026 年 11 月 5 日） |
| **初始同步** | 从创世区块开始，据 Zakura 自行比较，约需 20 小时 | 据 Zakura，速度约快 5 倍 |
| **快速启动** | 无 | 链快照：归档快照约 37 分钟，裁剪快照不到 2 分钟 |
| **磁盘空间（主网）** | 约 300 GB，且持续增长 | 使用裁剪快照约 11 GB |
| **硬件** | 建议使用 4 核、16 GB RAM（最低 2 核、4 GB） | 参阅[下载指南](https://zakura.com/download/) |
| **端口** | 主网 8233，测试网 18233 | 相同的协议端口 |
| **更多信息** | [Zebra全节点](/zcash-tech/zebra-full-node) | [Zakura节点](/zcash-tech/zakura-node) |

Zakura 的同步速度和快照时间是项目自行提供的数据，并非独立测试结果。

> **NU7升级：** NU7 于 2026 年 11 月 6 日在区块高度 3,543,405 于主网上激活，且 Zebra 7.0.0 支持该升级。主网节点必须运行支持 NU7 的版本，才能跟随共识链。Zebra 7 首次启动时还会将数据库从 v28 格式迁移至 v29，无需重新同步；但 Zebra 6.x 无法读取 v29，因此降级意味着必须完整重新同步。升级前请备份 `state/v28` 目录。请查看 [Zebra版本发布](https://github.com/ZcashFoundation/zebra/releases)，了解当前版本。

## 全节点的作用

全节点运行一份完整的 blockchain 副本，让你能够使用协议的各项功能。它保存了自创世区块以来每笔交易的完整记录，因此能够验证新交易和区块在加入时是否有效。

## 各种实现

### Zebra

Zebra 是由 Zcash Foundation 创建、以 Rust 编写的独立生产级全节点。它会验证区块和交易、参与点对点网络，并为应用提供 RPC 接口。

钱包是一个独立组件：[Zallet](https://github.com/zcash/zallet) 连接到 Zebra 节点，负责处理密钥和余额。这取代了 zcashd，后者将节点和钱包打包在同一个进程中。

为了向屏蔽轻钱包提供服务，节点会与索引器一同运行：成熟的 [lightwalletd](https://github.com/zcash/lightwalletd)，或较新的 [Zaino](/zcash-tech/zaino)。

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- [Zebra 手册](https://zebra.zfnd.org)，提供设置说明
- [Zebra全节点](/zcash-tech/zebra-full-node)：安装步骤、配置和硬件要求

### Zakura

Zakura 是第二种兼容共识的全节点，分叉自 Zebra，由 Valar Group 与 Project Tachyon 共同开发。它遵循相同的协议规则，并提供更快的同步、区块裁剪和 zcashd RPC 兼容层。参阅 [Zakura节点](/zcash-tech/zakura-node)。

### zcashd（已退役）

> **zcashd 已退役。** Electric Coin Company [宣布弃用](https://z.cash/support/zcashd-deprecation/)。自动支持终止停机点已于 2026 年 7 月 18 日在区块高度 3417100 到达：所有未经修改的 zcashd 6.20.0 节点都在该高度关闭，且拒绝重新启动；该软件也不支持 NU6.3。请使用 Zebra。如果你持有 zcashd `wallet.dat`，请遵循[迁移指南：zcashd 至 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)。

zcashd 是 Zcash 最初的全节点，由 Electric Coin Company 开发和维护，并通过 RPC 接口向应用开放其功能。[lightwalletd](https://github.com/zcash/lightwalletd) 是一个基于全节点构建的应用示例，让开发者 [developer] 能够提供适合移动设备的屏蔽轻钱包，而无需直接与节点通信。参考：[zcashd 手册](https://zcash.github.io/zcash/)。

## 为什么要运行自己的节点

- **网络健康。** 每个节点都有助于去中心化 [decentralized]，帮助防止对抗性控制，并让网络能够抵御某些形式的干扰。DNS 引导节点会公布可靠节点列表，以便交易在网络中传播。
- **独立验证。** 你可以自行检查每笔交易和每个区块，从而避免使用第三方服务代为验证所带来的一些隐私 [privacy] 风险。
- **私密连接。** 你自己的节点可以通过 [Tor](https://zcash.github.io/zcash/user/tor.html) 连接网络，其他用户随后也可以通过它的 .onion 地址 [address] 私密地访问你的节点。
- **挖矿 [mining]。** 矿工 [miner] 需要全节点来使用挖矿 RPC，例如 `getblocktemplate` 和 `getmininginfo`。参阅[挖矿指南](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)，或查看社区论坛上的 [Zcash矿工](https://forum.zcashcommunity.com/c/mining/13) 页面。
- **网络数据。** 示例平台：[Zcash区块浏览器](https://mainnet.zcashexplorer.app) 和 [Coin Metrics](https://docs.coinmetrics.io/info/assets/zec)。你也可以通过运行测试、提出改进建议和提供指标来提供帮助。

## 常见错误

- 构建或安装 zcashd，并以为这样就能获得可用的节点。zcashd 已在弃用高度停止运行，不会重新启动。
- 运行节点后就以为自己的移动钱包会自动使用它。在你将轻钱包指向自己的节点之前，它会继续连接其配置的服务器。参阅[轻钱包节点](/zcash-tech/lightwallet-nodes)。
- 只运行 `zebrad`，并期待轻钱包连接。节点旁边还需要运行索引器，可以是 lightwalletd，也可以是 [Zaino](/zcash-tech/zaino)。
- 在节点上查找钱包 RPC。密钥和余额现由 Zallet 管理。

## 相关页面

- [Zebra全节点](/zcash-tech/zebra-full-node) - 安装、配置并运行推荐的节点
- [Zakura节点](/zcash-tech/zakura-node) - 第二种节点实现，分叉自 Zebra
- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 轻钱包查询的服务器
- [Zaino](/zcash-tech/zaino) - 为轻钱包提供服务的 Rust 索引器
- [Zinder](/zcash-tech/zinder) - Zcash Foundation 为 Zebra 和 Zakura 提供的 alpha 索引器
- [在 NixOS 上运行 Zcash 服务](/guides/zcash-nixos) - 使用 zcash.nix 将 Zebra、Zakura 和索引器作为沙盒化的 NixOS 服务运行
- [Zcash钱包同步](/zcash-tech/zcash-wallet-syncing) - 了解同步机制及其原因

## 延伸阅读

- [支持文档](https://zcash.readthedocs.io/en/latest/)
- [Discord服务器](https://discord.gg/zcash)，或通过 [X](https://X.com/ZecHub) 联系我们
