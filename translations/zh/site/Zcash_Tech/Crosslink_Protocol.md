<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink 协议

Crosslink 是针对 Zcash 共识[consensus]下一阶段提出的一项设计：将工作量证明[Proof-of-Work，PoW]与权益证明[Proof-of-Stake，PoS]结合起来。矿工[Miners]继续生产区块[blocks]，而一组通过质押参与的验证者提供第二层保障，使区块获得最终确定性。该设计由 Shielded Labs 开发。

> **状态：**Crosslink 仍是一项提案。它尚未在 Zcash 主网上启用，必须先经过 Zcash 的标准治理[governance]流程。目前，它运行在 Shielded Labs 的 Feature Net 上，这是一个公开测试网络。

## 概览

| | |
|---|---|
| **它是什么** | 一种混合 PoW/PoS 设计，将 PoW 与拜占庭容错[Byzantine Fault Tolerance，BFT]协议相结合 |
| **核心保障** | 只要 PoW 或 PoS 有一方保持安全，就能确保最终确定性 |
| **两套账本** | 最终确定账本[finalized ledger]（`LOG_fin`）和低延迟账本[lower-latency ledger]（`LOG_ba`） |
| **故障保护** | 如果最终确定进度落后过多，安全模式[Safety Mode]会暂停经济活动 |
| **奖励分配（当前提案）** | 40% 给矿工 / 40% 给 PoS（36% 给质押者，4% 给 finalizer）/ 20% 给开发基金 |
| **开发方** | Shielded Labs，以及 ZODL 等合作伙伴 |
| **运行地点** | Crosslink Feature Net（测试网络） |

## 为什么采用混合设计

- **减少对挖矿[mining]硬件的依赖。** 质押[Staking]让更多持币者能够协助保障网络安全，而不再只有专业 ASIC 运营者可以参与。
- **增强安全性。** 通过质押参与的验证者提供额外保护，抵御链[chain]重组和 51% 攻击。
- **降低能源消耗。** 部分安全保障由计算转向质押。
- **循序渐进。** 混合设计是迈向纯 PoS 的第一步。它让挖矿与质押并存，并在验证者的质押规模和信心增长期间限制风险。Ethereum 已在生产环境中运行过类似方案。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 工作原理

Crosslink 为 Zcash 提供同一条链的两种视图：

- **最终确定账本（`LOG_fin`）。** 只要 BFT 协议或 PoW 链有一方保持安全，进入该账本的区块就不会回滚。即使发生网络分区，它也能继续运行；在同等确认次数下，其延迟略高于当前 Zcash blockchain 的 2 倍。
- **低延迟账本（`LOG_ba`）。** 这是快速视图。它最多比最终确定账本多延伸 *L* 个区块，其安全性和延迟不逊于当前的 Zcash。在简化版 Crosslink 2* 设计中，它是一条 PoW 链。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer。** 称为 finalizer 的验证者根据已质押的 ZEC 对区块签署确认。质押者将代币委托给 finalizer，质押量最高的 finalizer 投票使区块获得最终确定性。较早的文档称他们为公证人[notaries]。早期阶段使用固定名单，后续阶段则根据质押量选出他们。

**Crosslink 2。** 这一简化设计将 BFT 提议者与矿工合并。这意味着需要的结构性改动更少，也允许使用"模拟"[dummy] BFT 层，从而更容易制作原型和部署。

### 安全模式

如果最终确定账本比低延迟账本落后超过 *L* 个区块，Crosslink 就会进入**安全模式**。PoW 区块生产会继续，因此基本安全性仍有保障，但经济活动会暂停，直到最终确定进度赶上来。这可防止快速账本大幅领先于已最终确定的账本，也有助于从重大攻击等异常事件中恢复。

## 一个类比

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

一家包裹配送服务会为同一次配送出具两份记录。**物流扫描记录[tracking scan]**很快出现，但偶尔会被更正。**签收回执[signed delivery receipt]**来得较晚，但一经出具就不会再有争议。低延迟账本相当于扫描记录，最终确定账本相当于签收回执。安全模式则相当于：签收回执不再送达时，配送站拒绝仅凭扫描记录付款。

## Crosslink 的进展

Crosslink 仍是一项提案。Shielded Labs 的 [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)指出，它在主网上启用前"需要经过标准的 Zcash 治理流程"。

目前已有的是 **Feature Net**：一个由 Shielded Labs 运行的测试网络，使用自己的测试币 cTAZ；任何人都可以在其中挖矿、质押和运行 finalizer。[版本 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) 于 2026 年 10 月 1 日发布，最初以纯工作量证明方式运行，随后分阶段启用 Crosslink：从区块 20,736 开始质押，在区块 34,560 确定首批 finalizer 名单，并从区块 36,288 开始实现 BFT 最终确定性。后续版本在同一网络上升级：[版本 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) 于 PoW 高度 55,296 升级，[版本 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)（2026 年 11 月 5 日）于高度 165,000 升级，[版本 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)（2026 年 11 月 17 日）于区块 189,000 升级。随后，[版本 19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11 月 24 日）、[版本 20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12 月 2 日）、[版本 21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12 月 8 日）和 [版本 22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026 年 12 月 17 日）相继在同一网络上发布，没有新的升级高度；每个版本都能与前一版本的节点通信。版本 22 首次启动时会升级节点的数据库，因此更新前请先备份。该版本会在区块 342,376 停止运行，预计时间为 2027 年 1 月 7 日左右。从 [版本 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) 开始，每个版本都会在发布 2 周后停止运行，因此请始终使用[最新版本](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)。

本页写成后，有几点情况发生了变化：

- **此处称为公证人的角色，在 Shielded Labs 的软件和发布说明中称为 finalizer。** 质押者将代币委托给 finalizer，质押量最高的 finalizer 投票使区块获得最终确定性。
- **代码已迁移。** zebra-crosslink 仓库于 2026 年 11 月 12 日停止维护。Feature Net 的版本现从 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) 发布，设计则记录在 [Crosslink 一书](https://shieldedlabs.github.io/crosslink_book/)中。
- **质押使用 Ironwood pool。** [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)仍称持币者从 Orchard 进行质押，但自 [Ironwood](/zcash-tech/ironwood) 启用以来，Orchard 已只能用于支出；Shielded Labs 也已确认，现在的质押从 Ironwood 进行。质押者只披露自己的质押数量，并将其四舍五入到 10 的整数次幂。
- **当前提案中的奖励分配是固定的，**不会随时间分阶段调整：40% 给矿工，40% 用于权益证明奖励（质押者与 finalizer 按 90/10 分配，即分别获得 36% 和 4%），20% 给开发基金。不会增发代币。
- **最终确定的时间尚未决定。** 约 10 个区块是一个合理的示例，但 Shielded Labs 尚未承诺具体数字。Crosslink 首先是作为安全机制而构建的；更快实现最终确定性固然可取，但属于次要目标。
- **行为不当的 finalizer 由用户处置。** 该设计依赖用户发起的罚没[slashing]：用户可以协调一次硬分叉，销毁委托给行为不当的 finalizer 的全部质押资产，因此质押者要对自己选择的 finalizer 共同承担责任。Shielded Labs 已在其软件中拟定一项功能，以便更轻松地进行这种协调。

这些要点已于 2026 年 12 月与 Shielded Labs 核实，[一篇经 Shielded Labs 审阅的论坛解读](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)也涵盖了这些内容。

若想亲自试用，请按照 [Crosslink Feature Net](/guides/crosslink-feature-net) 指南操作。若想不运行任何程序就观察网络，请打开 [ZecHub 工具](https://zechub.wiki/tools?tool=crosslink)上的 Crosslink 标签页。

## 这对矿工意味着什么

根据当前提案，矿工将获得每个区块奖励的 40%，另有 40% 用于权益证明奖励（36% 给质押者，4% 给 finalizer），20% 给开发基金。这些奖励来自现有的发行量，因此 2100 万的总量上限不变。矿工仍将继续生产区块。任何人，包括矿工，也都可以质押 ZEC 或运行 finalizer。PoW 本身不会消失：即使进入安全模式，挖矿也会继续。

## 常见误解

- **以为它已经启用。** 它是一项拥有测试网络的提案，并非主网规则。
- **以为 PoS 会取代挖矿。** 这是混合设计。PoW 区块生产与基于质押的验证会同时进行。
- **把最终确定性理解为更快的确认。** 最终确定性增加的是防回滚保障，而不是速度。低延迟账本才是快速视图。
- **混淆两套账本。** `LOG_ba` 并非一条独立的链：它最多比最终确定账本多延伸 *L* 个区块。

## 相关页面

- [Crosslink Feature Net](/guides/crosslink-feature-net)：安装桌面应用，将代币质押给 finalizer，并查看自己的质押情况。
- [Zebra 全节点](/zcash-tech/zebra-full-node)：计划集成 Crosslink 2* 的客户端。
- [全节点](/zcash-tech/full-nodes)：了解节点目前如何验证共识规则。
- [网络升级](/start-here/network-upgrades)：了解共识规则的变更如何在网络中实施。
- [Zcash 货币政策](/start-here/zcash-monetary-policy)：了解 Crosslink 将重新分配的区块奖励结构。

## 资源

- [Crosslink：激励性 Feature Net（Zcash 社区论坛）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink，位于 Shielded Labs](https://shieldedlabs.net/crosslink/)；以及 [Feature Net 发布版本](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink 一书](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
