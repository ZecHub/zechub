<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Crosslink 协议

Crosslink 是针对 Zcash 共识下一阶段提出的设计：工作量证明（Proof-of-Work，PoW）与权益证明（Proof-of-Stake，PoS）的混合机制。矿工继续生成区块，一组质押验证者则增加第二层，让区块获得最终性。该设计由 Shielded Labs 开发。

> **状态：**Crosslink 仍是一项提案。它尚未在 Zcash 主网上启用，必须先经过 Zcash 的标准治理流程。目前，它运行在 Shielded Labs 的 Feature Net 上，这是一个公开的测试网络。

## 概览

| | |
|---|---|
| **定义** | 将 PoW 与拜占庭容错（Byzantine Fault Tolerance，BFT）协议结合的 PoW/PoS 混合设计 |
| **主要保障** | 只要 PoW 或 PoS 中有一方保持安全，就能确保最终性 |
| **两种账本** | 最终确定的账本（`LOG_fin`）和低延迟账本（`LOG_ba`） |
| **故障保护** | 如果最终性落后太多，安全模式会暂停经济活动 |
| **奖励分配（当前提案）** | 矿工 40% / PoS 奖励 40%（质押者 36%，finalizer 4%）/ 开发基金 20% |
| **开发方** | Shielded Labs 及其合作伙伴，例如 ZODL |
| **运行位置** | Crosslink Feature Net（测试网络） |

## 混合设计的缘由

- **减少对挖矿硬件的依赖。** 质押让更多持币者能够帮助保护网络，而不只是依靠专业的 ASIC 运营者。
- **增强安全性。** 质押验证者能加强对链重组和 51% 攻击的防护。
- **降低能耗。** 部分安全保障从算力转移到了质押上。
- **循序渐进。** 混合机制是迈向纯 PoS 的第一步。它让挖矿和质押共存，并在验证者的质押规模和信心增长之前控制风险。Ethereum 已经在生产环境中验证过类似的思路。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 工作原理

Crosslink 为 Zcash 提供同一条链的两种视图：

- **最终确定的账本（`LOG_fin`）。** 只要 BFT 协议或 PoW 链中有一方保持安全，区块一旦进入这个账本就不会被回滚。即使网络发生分区，它也仍会继续运行；在相同确认数下，它的延迟略高于当前 Zcash 区块链的两倍。
- **低延迟账本（`LOG_ba`）。** 这是快速视图。它最多比最终确定的账本多延伸 *L* 个区块，安全性和延迟都不逊于当前的 Zcash。在简化的 Crosslink 2* 设计中，它就是一条 PoW 链。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**finalizer。** 被称为 finalizer 的验证者根据质押的 ZEC 为区块签名确认。质押者把币委托给 finalizer，质押量最多的那些 finalizer 投票来最终确定区块。较早的文档把它们称为公证人（notary）。早期阶段使用固定名单，之后的阶段则按质押量选出名单。

**Crosslink 2。** 这个简化设计把 BFT 提议者和矿工合二为一。这样结构性改动更少，还可以使用一个“虚拟”的 BFT 层，从而更容易做原型和部署。

### 安全模式

如果最终确定的账本落后低延迟账本超过 *L* 个区块，Crosslink 就会进入**安全模式**。PoW 区块仍会继续生成，所以基本安全性得以保留，但经济活动会暂停，直到最终性跟上进度。这样可以防止快速账本远远跑在已最终确定的部分前面，也有助于网络从重大攻击之类的异常事件中恢复。

## 类比说明

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

一家包裹配送服务会为同一次配送出具两份文件。**物流扫描记录**很快就会出现，但偶尔会被更正。**签收回执**晚一些才到，可一旦出具，就没有人会质疑。低延迟账本就像扫描记录，最终确定的账本则像签收回执。如果签收回执不再送达，安全模式就好比配送站拒绝只凭扫描记录付款。

## Crosslink 的现状

Crosslink 仍是一项提案。Shielded Labs 的 [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)指出，它要在主网上启用，“需要先经过标准的 Zcash 治理流程”。

目前已经存在的是 **Feature Net**：由 Shielded Labs 运行的测试网络，有自己的测试币 cTAZ，任何人都可以在上面挖矿、质押和运行 finalizer。[版本 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14) 于 2026 年 10 月 1 日发布，最初是纯工作量证明，之后分阶段开启 Crosslink：从区块 20,736 开始质押，在区块 34,560 确定第一批 finalizer 名单，并从区块 36,288 开始实现 BFT 最终性（[来源](https://github.com/ShieldedLabs/crosslink_monolith/blob/v14/librustzcash/zcash_primitives/src/bft.rs#L546-L555)）。之后的版本升级的是同一个网络：[版本 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15) 在 PoW 高度 55,296，[版本 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)（2026 年 11 月 5 日）在高度 165,000，[版本 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)（2026 年 11 月 17 日）在区块 189,000。随后，版本 [19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11 月 24 日）、[20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12 月 2 日）、[21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12 月 8 日）和 [22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026 年 12 月 17 日）也在同一网络上发布，没有设置新的升级高度，而且每个版本都能与上一个版本的节点通信。版本 22 会在节点首次启动时升级数据库，所以更新前请先备份。它会在区块 342,376 停止运行，大约是 2027 年 1 月 7 日。从[版本 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16) 开始，每个版本在发布两周后就会停止运行，所以请始终使用[最新版本](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)。

自本页写成以来，有几点已经发生了变化：

- **这里称为公证人（notary）的角色，在 Shielded Labs 的软件和发布说明中叫作 finalizer。**质押者把币委托给 finalizer，质押量最多的那些 finalizer 投票来最终确定区块。
- **代码已经迁移。**早期的 zebra-crosslink 仓库已于 2026 年 11 月 12 日停止维护，其 README 现在指向 [Shielded Labs 的 Crosslink 页面](https://shieldedlabs.net/crosslink)。早期原型及其文档见 [GitHub 上的 zebra-crosslink 仓库](https://github.com/ShieldedLabs/zebra-crosslink)和 [zebra-crosslink 手册](https://shieldedlabs.github.io/zebra-crosslink/)。Feature Net 的版本发布在 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)，设计说明见 [Crosslink 手册](https://shieldedlabs.github.io/crosslink_book/)。
- **质押使用 Ironwood pool。**[Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)仍说持币者从 Orchard 质押，但自 [Ironwood](/zcash-tech/ironwood) 激活后，Orchard 只能用于花费，Shielded Labs 也已确认现在的质押来自 Ironwood。质押者只公开自己的质押规模，而且会取整到 10 的幂。
- **当前提案中的奖励分配是固定的，**并不是随时间逐步调整：矿工 40%，权益证明奖励 40%（质押者和 finalizer 按 90/10 分配，即 36% 和 4%），开发基金 20%。不会因此产生新币。
- **最终性需要多长时间尚未确定。**大约 10 个区块是一个合理的例子，但 Shielded Labs 还没有承诺具体数字。Crosslink 首先是作为一种安全机制来设计的；更快的最终性固然好，但属于次要目标。
- **行为不当的 finalizer 由用户来处理。**这一设计依靠用户发起的罚没（slashing）：用户可以协调一次硬分叉，销毁委托给行为不当 finalizer 的全部质押，因此质押者也要为自己选择的 finalizer 分担责任。Shielded Labs 已经在其软件中起草了一项功能，让这种协调更容易进行。

以上几点已于 2026 年 12 月与 Shielded Labs 核对过，[一篇经 Shielded Labs 审阅的论坛解读](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)也介绍了这些内容。

如需试用，请按照 [Crosslink Feature Net](/guides/crosslink-feature-net) 指南操作。如果只想观察网络而不运行任何程序，可以打开 [ZecHub 工具](https://zechub.wiki/tools?tool=crosslink)中的 Crosslink 选项卡。

## 对矿工的影响

Crosslink 保留了 PoW 矿工，同时改变了区块奖励的分配方式：

- 根据当前提案，矿工将获得每个区块奖励的 40%，另外 40% 作为权益证明奖励（质押者 36%，finalizer 4%），20% 归开发基金。奖励来自现有的发行量，因此 2100 万枚的上限不变。
- 矿工继续生成区块。任何人，包括矿工，也可以质押 ZEC 或运行 finalizer。
- PoS 质押池的设计目标是防止权力集中，让小参与者也能平等参与。这种包容的方式有助于缓解目前 ASIC 挖矿中存在的集中化现象。
- PoW 矿工分到的区块奖励比例会变小，因为其中一部分被重新分配给了质押者和 finalizer。这样可以在共同维护网络安全的两类参与者之间平衡激励。
- PoW 本身不会消失：即使进入安全模式，挖矿也会继续。

## 常见误解

- **以为它已经启用。**它是一项配有测试网络的提案，不是主网规则。
- **以为 PoS 会取代挖矿。**这是一种混合机制。PoW 生成区块与质押验证会同时进行。
- **以为最终性意味着确认更快。**最终性增加的是防止回滚的保障，而不是速度。低延迟账本才是快速视图。
- **混淆两种账本。**`LOG_ba` 不是一条独立的链：它最多比最终确定的账本多延伸 *L* 个区块。

## 相关页面

- [Crosslink Feature Net](/guides/crosslink-feature-net)：安装桌面应用，把币质押给 finalizer，并查看自己的持仓。
- [Zebra 全节点](/zcash-tech/zebra-full-node)：计划集成 Crosslink 2* 的客户端。
- [全节点](/zcash-tech/full-nodes)：了解节点目前如何验证共识规则。
- [网络升级](/start-here/network-upgrades)：了解共识规则的变更如何应用到网络。
- [Zcash 货币政策](/start-here/zcash-monetary-policy)：Crosslink 将重新分配的区块奖励结构。

## 资源

- [Crosslink：激励型 Feature Net（Zcash 社区论坛）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Shielded Labs 的 Crosslink 页面](https://shieldedlabs.net/crosslink/)和 [Feature Net 版本发布](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink 手册](https://shieldedlabs.github.io/crosslink_book/)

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
