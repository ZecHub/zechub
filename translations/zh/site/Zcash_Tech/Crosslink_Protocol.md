<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Crosslink协议

Crosslink是针对Zcash共识下一阶段提出的设计：工作量证明（Proof-of-Work，PoW）与权益证明（Proof-of-Stake，PoS）的混合机制。矿工继续生成区块，一组质押验证者则添加第二层，使区块最终确定。该设计由Shielded Labs开发。

> **状态：**Crosslink仍是一项提案。它尚未在Zcash主网上启用，必须先经过Zcash的标准治理流程。目前，它已在Shielded Labs的Feature Net公共测试网络上运行。

## 概览

| | |
|---|---|
| **定义** | 将 PoW 与拜占庭容错（Byzantine Fault Tolerance，BFT）协议结合的 PoW/PoS 混合设计 |
| **主要保障** | 只要 PoW 或 PoS 中有一方保持安全，就能确保最终性 |
| **两种账本** | 最终确定的账本（`LOG_fin`）和低延迟账本（`LOG_ba`） |
| **故障保护** | 如果最终性落后太多，安全模式会暂停经济活动 |
| **开发方** | Shielded Labs及其合作伙伴，例如ZODL |
| **运行位置** | CrosslinkFeature Net（测试网络） |

## 混合设计的缘由

- **减少对挖矿硬件的依赖。** 质押让更多持币者能够帮助保护网络，而不只是依靠专业 ASIC 运营者。
- **增强安全性。** 质押验证者能够抵御链重组和 51% 攻击。
- **降低能耗。** 部分安全保障从计算转移到了质押。
- **循序渐进。** 混合机制是迈向纯 PoS 的第一步。它让挖矿和质押共存，并在验证者质押规模和信心增长期间控制风险。Ethereum 已在生产环境中运行过类似方案。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 工作原理

Crosslink为Zcash提供同一条链的两种视图：

- **最终确定的账本（`LOG_fin`）。** 只要 BFT 协议或 PoW 链保持安全，区块一旦进入该账本，就不会回滚。即使网络发生分区，它仍会保持运行；对于相同数量的确认，其延迟略高于当前Zcash区块链的两倍。
- **低延迟账本（`LOG_ba`）。** 快速视图。它最多在最终确定的账本基础上延伸 *L* 个区块，其安全性和延迟不逊于当前的Zcash。在简化版Crosslink 2*设计中，它是一条 PoW 链。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**finalizer。** 被称为 finalizer 的验证者会根据质押的ZEC为区块签署确认。质押者将币委托给 finalizer，质押量最高的 finalizer 投票以最终确定区块。较早的文档称其为公证人。早期阶段使用固定名单，后续阶段则通过质押选出名单。

**Crosslink 2。** 这一简化设计将 BFT 提议者与矿工合并。这意味着结构改动更少，也能使用“虚拟”BFT 层，从而更容易进行原型开发和部署。

### 安全模式

如果最终确定的账本落后于低延迟账本超过 *L* 个区块，Crosslink就会进入**安全模式**。PoW 区块仍会继续生成，因此基本安全性得以维持，但经济活动会暂停，直到最终性赶上进度。这样可以防止快速账本远远领先于最终确定的账本，并支持网络从重大攻击等异常事件中恢复。

## 类比说明

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

一家包裹配送服务会为同一笔投递签发两份文件。**物流扫描记录**很快就会出现，但偶尔会被更正。**签收回执**会晚些时候送达，但一旦出具，就无人会质疑。低延迟账本就像扫描记录，最终确定的账本则像签收回执。如果签收回执停止送达，安全模式就像配送站拒绝仅凭扫描记录付款。

## Crosslink的现状

Crosslink仍是一项提案。Shielded Labs的[Crosslink常见问题](https://shieldedlabs.net/crosslink-faq/)指出，在主网上启用之前，“必须经过标准的Zcash治理流程”。

目前已有的是**Feature Net**：由Shielded Labs运行的测试网络，拥有自己的测试币 cTAZ，任何人都可以在其中挖矿、质押并运行 finalizer。它基于[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)构建，每隔几周就会发布新的编号版本。截至 2026 年 11 月 2 日，Version 16 是最新的稳定版本；截至 11 月 5 日，Version 17 处于预发布阶段，并计划进行Feature Net网络升级。

每个版本最初都采用纯工作量证明，然后分阶段启用Crosslink：先启用质押，再启用首批 finalizer 名单，最后启用 BFT 最终性。各版本的具体区块高度会有所不同，因此加入前请先阅读版本说明。

在主网上启用Crosslink还需要更改共识规则（定义质押分布并更新混合共识的网络规则）、调整奖励结构，并分阶段推出。较早的原型位于[zebra-crosslink 仓库](https://github.com/ShieldedLabs/zebra-crosslink)及[其手册](https://shieldedlabs.github.io/zebra-crosslink/)中。当前设计见[Crosslink手册](https://shieldedlabs.github.io/crosslink_book/)。

如需试用，请按照[CrosslinkFeature Net](/guides/crosslink-feature-net)指南操作。如需查看网络而不运行任何程序，请打开[ZecHub工具](https://zechub.wiki/tools?tool=crosslink)上的Crosslink选项卡。

## 对矿工的影响

随着时间推移，区块奖励中分配给质押者的比例会逐渐增加，因此 PoW 矿工的收入会减少。该设计会逐步引入这一变化，让矿工有时间适应，例如参与质押或承担其他网络角色。PoW 本身不会消失：即使处于安全模式，挖矿也会继续。

## 常见误解

- **误以为已经启用。** 这是一项配有测试网络的提案，并非主网规则。
- **误以为 PoS 会取代挖矿。** 这是一种混合机制。PoW 区块生成会与质押验证并行进行。
- **误以为最终性意味着确认更快。** 最终性增加的是防止回滚的保障，而非速度。低延迟账本才是快速视图。
- **混淆两种账本。** `LOG_ba`不是一条独立的链：它最多在最终确定的账本基础上延伸 *L* 个区块。

## 相关页面

- [CrosslinkFeature Net](/guides/crosslink-feature-net)：安装桌面应用，将币质押给 finalizer，并查看自己的持仓。
- [Zebra全节点](/zcash-tech/zebra-full-node)：计划将客户端Crosslink 2*集成到其中。
- [全节点](/zcash-tech/full-nodes)：了解节点目前如何验证共识规则。
- [网络升级](/start-here/network-upgrades)：了解共识规则变更如何应用到网络。
- [Zcash货币政策](/start-here/zcash-monetary-policy)：Crosslink将重新分配的区块奖励结构。

## 资源

- [Crosslink：激励机制Feature Net（Zcash社区论坛）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink：Shielded Labs](https://shieldedlabs.net/crosslink/)中的[Feature Net版本](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink手册](https://shieldedlabs.github.io/crosslink_book/)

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
