<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Crosslink 协议

Crosslink 是为 Zcash 共识(consensus) 下一阶段提出的设计：工作量证明(Proof-of-Work，PoW)与权益证明(Proof-of-Stake，PoS)的混合模式。矿工(miners)持续产出区块(blocks)，一组已质押的验证者增加了使区块最终确定的第二层。它由 Shielded Labs 开发。

> **状态：** Crosslink 是一项提案。它尚未在 Zcash 主网上启用，并且必须先通过 Zcash 的标准治理(governance)流程。目前它运行于 Shielded Labs 的 Feature Net，这是一个公开测试网络。

## 一览

| | |
|---|---|
| **它是什么** | 一种将 PoW 与拜占庭容错(Byzantine Fault Tolerance，BFT)协议相结合的混合 PoW/PoS 设计 |
| **主要保障** | 只要 PoW 或 PoS 中任一方仍然安全，即可确保最终性 |
| **两个账本** | 最终确定账本(`LOG_fin`)和低延迟账本(`LOG_ba`) |
| **故障保护** | 如果最终性落后过多，安全模式会暂停经济活动 |
| **奖励分配（当前提案）** | 40% 给矿工 / 40% 给 PoS（36% 给质押者，4% 给 finalizer）/ 20% 给开发基金 |
| **谁在开发** | Shielded Labs，合作伙伴包括 ZODL |
| **运行地点** | Crosslink Feature Net（测试网络） |

## 为什么采用混合设计

- **减少对挖矿硬件的依赖。** 质押(staking)让更多持币者能够帮助保护网络，而非仅依赖专业 ASIC 运营者。
- **更强的安全性。** 已质押的验证者可增加针对链重组和 51% 攻击的保护。
- **降低能源使用。** 部分安全性从计算转移至质押。
- **渐进式路径。** 混合模式是迈向纯 PoS 的第一步。它让挖矿与质押能够共存，并在验证者质押量和信心增长期间限制风险。Ethereum 已在生产环境中采用类似方法。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 运作方式

Crosslink 为 Zcash 提供同一条链的两种视图：

- **最终确定账本(`LOG_fin`)。** 只要 BFT 协议或 PoW 链中任一方保持安全，区块一旦进入该账本，就不会回滚。即使在网络分区期间，它仍可保持运行；在获得等效确认的情况下，其延迟略高于当前 Zcash blockchain 的两倍。
- **低延迟账本(`LOG_ba`)。** 这是快速视图。它最多在最终确定账本之后延伸 *L* 个区块，其安全性和延迟不差于当前的 Zcash。在简化的 Crosslink 2* 设计中，它是一条 PoW 链。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizer。** 被称为 finalizer 的验证者根据已质押的 ZEC 对区块进行签署确认。质押者将代币委托给 finalizer，而拥有最多质押额的 finalizer 会投票最终确定区块。较早的文档将它们称为 notary。早期阶段使用固定集合，后期阶段则按质押额选举它们。

**Crosslink 2。** 该简化设计将 BFT 提议者与矿工统一起来。这意味着结构性变更更少，并允许使用"虚拟" BFT 层，从而更容易进行原型开发和部署。

### 安全模式

如果最终确定账本比低延迟账本落后超过 *L* 个区块，Crosslink 将进入**安全模式**。PoW 区块生产将继续，因此基础安全性得以维持，但经济活动会暂停，直至最终性赶上。这可防止快速账本远远领先于已最终确定的内容，并支持从重大攻击等特殊事件中恢复。

## 一个类比

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

一家包裹服务会为同一次配送出具两份文件。**追踪扫描记录**很快出现，且偶尔会被更正。**签收回执**会晚些抵达，但一旦存在，便无人会对此提出异议。低延迟账本是扫描记录，最终确定账本则是回执。安全模式如同签收回执停止送达时，配送站拒绝仅凭扫描记录付款。

## Crosslink 的现状

Crosslink 仍是一项提案。Shielded Labs 的 [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)指出，在它可于主网上启用前，"需要通过标准的 Zcash 治理流程"。

目前实际存在的是 **Feature Net**：这是由 Shielded Labs 运行的测试网络，拥有自己的测试币 cTAZ，任何人都可以在其中挖矿、质押并运行 finalizer。[版本 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)于 2026 年 10 月 1 日发布，最初为纯工作量证明，随后分阶段启用 Crosslink：从区块 20,736 开始质押，在区块 34,560 确定第一批 finalizer 名单，并从区块 36,288 开始实现 BFT 最终性。后续版本升级同一网络：[版本 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)在 PoW 高度 55,296，[版本 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)（2026 年 11 月 5 日）在高度 165,000，以及 [版本 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)（2026 年 11 月 17 日）在区块 189,000。版本 [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11 月 24 日）、[20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12 月 2 日）、[21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12 月 8 日）和 [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026 年 12 月 17 日）随后在同一网络上发布，未设置新的升级高度，并且每个版本均可与前一版本的节点通信。版本 22 会在节点首次启动时升级其数据库，因此更新前请备份。它将在区块 342,376 停止运行，大约为 2027 年 1 月 7 日。自 [版本 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) 起，每个版本会在发布两周后停止运行，因此请始终运行 [最新版本](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)。

自本页编写以来，以下几点已有变化：

- **这里称为 notary 的角色现称为 finalizer，**见 Shielded Labs 的软件和发行说明。质押者将代币委托给 finalizer，拥有最多质押额的 finalizer 会投票最终确定区块。
- **代码已迁移。** zebra-crosslink 仓库已于 2026 年 11 月 12 日退役。Feature Net 的发行版本来自 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)，其设计记录在 [Crosslink 一书](https://shieldedlabs.github.io/crosslink_book/)中。
- **质押使用 Ironwood pool。** [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)仍称持有者从 Orchard 进行质押，但 Orchard 自 [Ironwood](/zcash-tech/ironwood) 启用后仅可用于支出，而且 Shielded Labs 已确认质押现从 Ironwood 进行。质押者仅披露其质押规模，并将其四舍五入为 10 的幂。
- **奖励分配在当前提案中是固定的，**而不是随时间逐步引入：40% 给矿工，40% 给权益证明奖励（质押者与 finalizer 按 90/10 分配，即 36% 和 4%），20% 给开发基金。不会创建新币。
- **最终性时间尚未确定。** 类似 10 个区块的设置是合理示例，但 Shielded Labs 尚未承诺具体数值。Crosslink 首先被构建为一种安全机制；更快的最终性固然受欢迎，但属于次要目标。
- **行为不当的 finalizer 由用户处理。** 该设计依赖用户激活的惩罚机制：用户可以协调一次硬分叉，销毁所有委托给行为不当 finalizer 的质押额，因此质押者需共同为其选择的 finalizer 承担责任。Shielded Labs 已在其软件中起草了一项功能，以便轻松完成该协调。

这些要点已于 2026 年 12 月与 Shielded Labs 核对，也涵盖于 [经 Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102) 审阅的论坛说明中。

如需试用，请遵循 [Crosslink Feature Net](/guides/crosslink-feature-net) 指南。如需在不运行任何内容的情况下观察网络，请在 [ZecHub 工具](https://zechub.wiki/tools?tool=crosslink)中打开 Crosslink 选项卡。

## 对矿工意味着什么

根据当前提案，矿工将获得每个区块奖励的 40%，另有 40% 用于权益证明奖励（36% 给质押者，4% 给 finalizer），20% 用于开发基金。奖励来自现有发行量，因此 2,100 万的上限保持不变。矿工继续产出区块。任何人，包括矿工，也可以质押 ZEC 或运行 finalizer。PoW 本身不会消失：即使在安全模式下，挖矿仍将继续。

## 常见错误

- **将其视为已启用。** 它是一项带有测试网络的提案，而非主网规则。
- **认为 PoS 会取代挖矿。** 它是混合模式。PoW 区块生产会与已质押验证并行进行。
- **将最终性理解为更快确认。** 最终性增加回滚安全性，而非速度。低延迟账本才是快速视图。
- **混淆两个账本。** `LOG_ba` 不是独立的链：它最多在最终确定账本之后延伸 *L* 个区块。

## 相关页面

- [Crosslink Feature Net](/guides/crosslink-feature-net)：安装桌面应用、向 finalizer 质押并查看你的持仓。
- [Zebra 全节点](/zcash-tech/zebra-full-node)：计划整合客户端 Crosslink 2* 的目标。
- [全节点](/zcash-tech/full-nodes)：了解节点如今如何验证共识规则。
- [网络升级](/start-here/network-upgrades)：了解共识规则变更如何进入网络。
- [Zcash 货币政策](/start-here/zcash-monetary-policy)：Crosslink 将重新分配的区块奖励结构。

## 资源

- [Crosslink：激励型 Feature Net（Zcash 社区论坛）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink，位于 Shielded Labs](https://shieldedlabs.net/crosslink/)，以及 [Feature Net 发行版本](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
