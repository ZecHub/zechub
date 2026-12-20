<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 全节点

## 简介

- 全节点会保存一份完整的 Zcash blockchain 副本，并根据共识规则检查每个新区块和交易。
- Zebra (`zebrad`) 是目前应安装的节点。Zakura 是第二种实现，分叉自 Zebra。
- zcashd 已停止维护。其支持终止停机时间已于 2026 年 7 月 18 日、区块高度 3417100 时到达，这些节点不再启动。
- 节点和钱包现在是独立的程序。[Zallet](https://github.com/zcash/zallet) 运行于节点之上并保管密钥。
- 运行自己的节点可以独立验证数据，无需信任他人的服务器。


## 版本和网络升级

始终从项目的 GitHub 发布页面安装**最新版本**。Zebra 和 Zakura 版本在达到内置的支持终止区块高度后，将停止在主网上运行（通常在发布后仅几周），因此从指南中抄来的版本号很快就会过时。

- [Zebra 版本](https://github.com/ZcashFoundation/zebra/releases)
- [Zakura 版本](https://github.com/zakura-core/zakura/releases)

> **NU8 升级**  
> NU8 将于区块 **3,685,000** 激活主网（约为 2026 年 12 月 17 日 03:22 UTC）。  
> - Zebra 8.0.0 及更高版本支持该升级。主网节点必须运行支持 NU8 的版本，才能在该高度之后跟随共识链。  
> - Zakura 1.10.0 及更高版本支持该升级。  
>  
> NU8 新增了 V7 交易和后量子透明支付（Bonsai 签名）。已存入 Sapling 的资金仍可转出，但不能再有新价值进入 Sapling pool。  
>  
> **数据库（Zebra）：** Zebra 8.0.0 首次启动时会将状态数据库从格式 v29 迁移到 v30（无需重新同步）。此迁移不可逆：较早版本无法读取 v30。升级前请备份 `state/v29`（放在缓存目录之外）。如果直接从 Zebra 6.x 升级，则需要完整重新同步。  
>  
> 请查看上方的发布页面，了解当前版本及后续任何支持终止截止时间。

## 核心说明

全节点是一种运行完整加密货币 blockchain 副本的软件，让你能够使用协议的各项功能。

它保存自创世以来发生的每笔交易的完整记录，因此能够验证添加到 blockchain 中的新交易和区块是否有效。

## 节点实现

### Zebra

Zebra 是由 Zcash Foundation 创建、以 Rust 编写的独立且可用于生产环境的 Zcash 协议全节点实现。由于 zcashd 已停止维护，Zebra (`zebrad`) 是新部署推荐使用的全节点。

Zebra 可验证区块和交易、参与点对点网络，并为应用提供 RPC 接口。钱包是一个独立组件：[Zallet](https://github.com/zcash/zallet) 运行于 Zebra 节点之上，负责处理密钥和余额。这取代了 zcashd，后者将节点和钱包打包在同一个进程中。

要为屏蔽轻钱包提供服务，节点会与索引器配合运行，可使用成熟的 [lightwalletd](https://github.com/zcash/lightwalletd)，也可使用较新的 [Zaino](/zcash-tech/zaino)。

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[The Zebra 手册](https://zebra.zfnd.org)  
[Zebra 全节点](/zcash-tech/zebra-full-node) — 安装步骤、配置和硬件要求

### Zakura

Zakura 是第二种兼容共识的全节点，分叉自 Zebra，由 Valar Group 与 Project Tachyon 共同开发。它遵循相同的协议规则，并增加了更快的同步、区块修剪和 zcashd RPC 兼容层。请参阅 [Zakura 节点](/zcash-tech/zakura-node)。

### zcashd（已停止维护）

> **注意：** zcashd 已停止维护。Electric Coin Company [宣布弃用](https://z.cash/support/zcashd-deprecation/)，自动支持终止停机时间已于 2026 年 7 月 18 日、区块高度 3417100 时到达。所有未修改的 zcashd 6.20.0 节点都在该高度关机，并拒绝重新启动。该软件不支持 NU6.3。请使用 Zebra。如果你持有 zcashd `wallet.dat`，请按照 [迁移指南：zcashd 至 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)。

zcashd 是 Zcash 最初的全节点实现，由 Electric Coin Company 开发和维护。它已无法在主网上使用。

[The zcashd 手册](https://zcash.github.io/zcash/)（历史资料）  
[RPC 文档](https://zcash.github.io/rpc/)（历史资料）

## 实际影响

### 网络

运行全节点有助于支持 Zcash 网络的去中心化，从而增强网络。这有助于防止恶意控制，并让网络能够抵御某些形式的干扰。

DNS 种子服务器会提供其他可靠节点的列表。Zcash Foundation 的种子服务器运行 [Zeeder](https://github.com/ZcashFoundation/zeeder)，这是一个用 Rust 编写的 DNS 种子服务器，取代了基于 CoreDNS 的 dnsseeder。其镜像以 `zfnd/zeeder` 的形式发布；较早的 `zfnd/dnsseeder` 名称正在弃用。

### 网络统计数据

以下平台可以查看 Zcash 网络数据：

- [ZecHub 仪表板](https://zechub.wiki/dashboard)
- [ZecHub 链统计](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metrics 网络数据](https://docs.coinmetrics.io/network-data/network-data-overview)

你也可以通过运行测试、提出改进建议或提供指标来贡献力量。

### 挖矿

矿工需要全节点才能访问挖矿相关的 RPC，例如 `getblocktemplate` 和 `getmininginfo`。

请阅读[挖矿指南](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)，或加入 [Zcash 矿工](https://forum.zcashcommunity.com/c/mining/13)论坛板块。

### 隐私

运行全节点可以让你独立验证 Zcash 网络上的所有交易和区块，并避免与第三方服务相关的一些隐私风险。

你还可以通过 [Tor](https://zcash.github.io/zcash/user/tor.html) 接入网络，让其他用户通过你的 `.onion` 地址访问你的节点。

## 常见错误

- 按照旧说明构建 zcashd，并期待节点能正常运行。这些二进制文件会在弃用高度停机。
- 运行节点后，就以为手机钱包会使用它。轻钱包会继续连接其配置的服务器，除非你将其指向自己的服务器。请参阅[轻钱包节点](/zcash-tech/lightwallet-nodes)。
- 只运行 `zebrad`，却期待轻钱包连接。节点旁边还需要运行索引器，可使用 lightwalletd 或 [Zaino](/zcash-tech/zaino)。
- 在节点上查找钱包 RPC。密钥和余额已转移到 Zallet。

## 相关指南

**设置和变体**
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 安装、配置并运行推荐的节点
- [在 Raspberry Pi 4 上运行全节点（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [加固的 Zebra 全节点](/guides/hardened-zebrad) — systemd 沙箱
- [Z3 Stack](/zcash-tech/z3-stack) — 打包的 Zebra + Zallet（+ 可选的 Zaino）
- [在 NixOS 上运行 Zcash 服务](/guides/zcash-nixos)
- [Zakura 节点](/zcash-tech/zakura-node)

**迁移和运维**
- [迁移指南：zcashd 至 zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [实用指南：Zcash 节点 RPC 和 blockchain 索引](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Compose 部署

**相关组件**
- [轻钱包节点](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing)
- [Zcash 挖矿指南](/using-zcash/zcash-mining-guide)

## 深入学习

- [支持文档](https://zcash.readthedocs.io/en/latest/)
- [Discord 服务器](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
