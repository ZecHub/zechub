<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink 协议

Crosslink 是 Zcash 共识下一阶段的一项拟议设计：工作量证明（Proof-of-Work，PoW）与权益证明（Proof-of-Stake，PoS）的混合方案。矿工继续生产区块，而一组质押的验证者增加了一个第二层，使区块具备终局性。它由 Shielded Labs 开发。

> **状态：** Crosslink 是一项提案。它尚未在 Zcash 主网上激活，必须先经过 Zcash 的标准治理流程。它目前运行在 Shielded Labs 的 Feature Net 上，这是一个公共测试网络。

## 概览

| | |
|---|---|
| **它是什么** | 一种混合 PoW/PoS 设计，将 PoW 与拜占庭容错（Byzantine Fault Tolerance，BFT）协议相结合 |
| **主要保证** | 只要 PoW 或 PoS 中任一者保持安全，就能确保终局性 |
| **两个账本** | 一个最终确定的账本（`LOG_fin`）和一个更低延迟的账本（`LOG_ba`） |
| **故障安全机制** | 如果终局性落后太多，安全模式会暂停经济活动 |
| **由谁构建** | Shielded Labs，以及诸如 ZODL 等合作伙伴 |
| **在哪里运行** | Crosslink Feature Net（测试网络） |

## 为什么采用混合设计

- **对挖矿硬件的依赖更少。** 质押让更多持币者能够帮助保护网络，而不再仅限于专业的 ASIC 运营商。
- **更强的安全性。** 质押的验证者增加了对链重组和 51% 攻击的防护。
- **更低的能耗。** 部分安全性从计算转移到质押。
- **一条渐进的路径。** 混合方案是迈向纯 PoS 的第一步。它让挖矿与质押共存，并在验证者质押量和信心增长的同时限制风险。Ethereum 已在生产环境中运行过类似的方法。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 工作原理

Crosslink 为 Zcash 提供了同一条链的两种视图：

- **最终确定的账本（`LOG_fin`）。** 一旦某个区块进入其中，只要 BFT 协议或 PoW 链中任一者保持安全，它就不会回滚。即使在网络分区的情况下它也能保持运行，对于同等的确认数，其延迟略高于当前 Zcash blockchain 的两倍。
- **更低延迟的账本（`LOG_ba`）。** 这是快速视图。它最多将最终确定的账本延伸 *L* 个区块，其安全性和延迟不差于今天的 Zcash。在简化的 Crosslink 2* 设计中，它是一条 PoW 链。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**Finalizers。** 被称为 finalizer 的验证者基于质押的 ZEC 对区块进行签署确认。质押者将代币委托给某个 finalizer，而质押量最多的 finalizer 投票使区块最终确定。较早的文档称它们为 notaries。早期阶段使用一个固定的集合，后期阶段则按质押量选举它们。

**Crosslink 2。** 这种简化设计将 BFT 提案者与矿工统一起来。这意味着更少的结构性变革，并且它允许一个"虚拟"（dummy）BFT 层，从而更容易进行原型设计和部署。

### 安全模式

如果最终确定的账本比更低延迟的账本落后超过 *L* 个区块，Crosslink 就会进入**安全模式**。PoW 区块生产继续进行，因此基本安全性得以维持，但经济活动会暂停，直到终局性追赶上来。这可以防止快速账本远远领先于最终确定的部分，并支持从诸如重大攻击之类的异常事件中恢复。

## 一个类比

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

一家包裹服务公司为一次投递签发两份文件。**跟踪扫描记录**很快出现，并且偶尔会被更正。**签收的投递回执**稍后才会到达，但一旦它存在，就无人质疑。更低延迟的账本就是扫描记录，而最终确定的账本就是回执。安全模式就是仓库在签收回执停止送达时拒绝仅凭扫描记录付款。

## Crosslink 的现状

Crosslink 仍是一项提案。Shielded Labs 的 [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/) 表示，它"必须先经过标准 Zcash 治理流程"才能在主网上激活。

今天存在的是 **Feature Net**：一个由 Shielded Labs 运行的测试网络，拥有自己的测试币 cTAZ，任何人都可以在其中挖矿、质押并运行一个 finalizer。它由 [crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases) 构建而成，每隔几周就会有新的带编号版本发布。Version 16 是 2026 年 11 月 2 日的最新稳定版本，而 Version 17 在 11 月 5 日处于预发布状态，并计划进行 Feature Net 网络升级。

每个版本都以纯粹的工作量证明开始，并分阶段启用 Crosslink：首先是质押，然后是第一批 finalizer 名单，接着是 BFT 终局性。具体的区块高度因版本而异，因此在加入之前请阅读发行说明。

在主网上激活 Crosslink 还需要共识变更（定义质押分布并更新混合共识的网络规则）、重新设计的奖励结构，以及分阶段的推出。早期的原型位于 [zebra-crosslink 仓库](https://github.com/ShieldedLabs/zebra-crosslink) 和 [其手册](https://shieldedlabs.github.io/zebra-crosslink/) 中。当前设计位于 [Crosslink 手册](https://shieldedlabs.github.io/crosslink_book/) 中。

要试用它，请遵循 [Crosslink Feature Net](/guides/crosslink-feature-net) 指南。要在不运行任何东西的情况下观察网络，请在 [ZecHub 工具](https://zechub.wiki/tools?tool=crosslink) 上打开 Crosslink 标签页。

## 这对矿工意味着什么

随着时间推移，区块奖励中越来越大的份额将分配给质押者，因此 PoW 矿工的收益会减少。该设计会逐步引入这一点，使矿工有时间适应，例如通过质押或承担其他网络角色。PoW 本身不会消失：即使在安全模式下，挖矿也会继续。

## 常见误区

- **把它当作已激活。** 它是一项附带测试网络的提案，而不是主网规则。
- **假设 PoS 会取代挖矿。** 它是一个混合方案。PoW 区块生产与质押验证并行继续。
- **把终局性理解为更快的确认。** 终局性增加的是回滚安全性，而不是速度。更低延迟的账本才是快速视图。
- **混淆两个账本。** `LOG_ba` 不是一条独立的链：它最多将最终确定的账本延伸 *L* 个区块。

## 相关页面

- [Crosslink Feature Net](/guides/crosslink-feature-net)：安装桌面应用，向某个 finalizer 质押并查看你的持仓。
- [Zebra 全节点](/zcash-tech/zebra-full-node)：计划将 Crosslink 2* 集成进去的客户端。
- [全节点](/zcash-tech/full-nodes)：如今节点如何验证共识规则。
- [网络升级](/start-here/network-upgrades)：共识规则变更如何到达网络。
- [Zcash 货币政策](/start-here/zcash-monetary-policy)：Crosslink 将重新分配的区块奖励结构。

## 资源

- [Crosslink：激励性 Feature Net（Zcash 社区论坛）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink，位于 Shielded Labs](https://shieldedlabs.net/crosslink/) 以及 [Feature Net 版本](https://github.com/ShieldedLabs/crosslink_monolith/releases)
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
