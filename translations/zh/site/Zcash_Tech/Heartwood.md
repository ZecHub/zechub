<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Heartwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Heartwood

Heartwood于Zcash主网上线，激活高度为区块（block）903,000（2020年7月16日 UTC）。

> **历史记录。** 本页面描述的是Heartwood于2020年7月16日激活时的情况。后续网络升级（network upgrade）可能已经改变了这些规则。有关当前状态，请参阅[网络升级](/start-here/network-upgrades)。

Heartwood是一项Zcash[网络升级](../start-here/network-upgrades)，也是一次共识（consensus）规则硬分叉，其部署由[ZIP 250](https://zips.z.cash/zip-0250)定义。它包含了两项功能变更：[ZIP 213](https://zips.z.cash/zip-0213)（屏蔽（shielded）Coinbase）和[ZIP 221](https://zips.z.cash/zip-0221)（FlyClient）。Heartwood是Zcash的第4次重大网络升级，由[Electric Coin Company](../zcash-organizations/electric-coin-company)和[Zcash Foundation](../zcash-organizations/zcash-foundation)共同支持。与每次Zcash升级一样，它设置了新的共识分支 ID，这个标记提供双向重放保护，使得按照新规则构建的交易（transaction）无法在旧链（chain）上重放，反之亦然。

Heartwood在预设的区块高度（903,000）激活，而不是在某个固定时刻激活。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块 903,000，2020年7月16日（UTC） |
| **部署依据** | [ZIP 250](https://zips.z.cash/zip-0250) |
| **共识分支 ID** | f5b9230b |
| **屏蔽 coinbase** | [ZIP 213](https://zips.z.cash/zip-0213)：矿工（miner）可以将奖励支付到Sapling输出。地址（address）和金额公开。 |
| **FlyClient** | [ZIP 221](https://zips.z.cash/zip-0221)：区块头通过 commitment 提交至Merkle Mountain Range，以提供更小的轻客户端证明 |
| **支持方** | Electric Coin Company和Zcash Foundation |
| **透明 coinbase** | 仍然允许，因此屏蔽支付是可选的 |

## 为什么重要

矿工每挖出（mining）一个区块，都会获得新铸造的ZEC。在Heartwood之前，这笔收入必须进入透明（transparent）地址，而该地址是公开的。任何人都可以查看矿工赚了多少，以及这些币之后去了哪里。Heartwood允许将这笔奖励存入屏蔽Sapling地址。奖励本身并不隐藏：ZIP 213要求地址和金额公开。屏蔽所改变的是，之后花费这笔奖励时，不会暴露它何时转移。Heartwood还更改了区块头，以支持FlyClient，让轻客户端能够用小得多的证明验证工作量证明。

## 屏蔽 coinbase

coinbase 交易是用于支付区块奖励的特殊交易。在Heartwood之前，它的输出必须是透明的，因此矿工新铸造的ZEC一开始总是进入公开地址。Heartwood更改了共识规则，正如ZIP 213所述，coinbase 交易可以包含Sapling输出。简单来说，矿工现在可以直接在屏蔽Sapling地址中接收奖励。透明 coinbase 输出仍受支持，因此这是一项新选项，而非强制变更。不过，这些新输出并非隐藏：ZIP 213要求它们能够通过固定的出站 viewing key 恢复，因此目标地址和金额都是公开的，矿工也可以在备忘录字段中写入可识别的文本。只有之后花费奖励的行为不会被关联起来。NU5之后，Orchard地址也可用于 coinbase。

![Before Heartwood a miner's block reward had to go to a transparent public address. After Heartwood coinbase transactions may contain Sapling outputs, so the reward can go straight to a shielded address](/content-images/heartwood-shielded-coinbase-3bf38ae60d.webp)

## 为什么先支持Sapling

屏蔽 coinbase 专门针对Sapling输出，这是有原因的。ZIP 213解释说，Sapling升级带来的架构变更和性能改进，使得直接在 coinbase 交易中屏蔽资金成为可行方案。此前，屏蔽 coinbase 之所以受阻，部分原因是为了让实现保持简单，也因为屏蔽交易会消耗大量资源。Sapling的性能改进使其成为可行方案。Sapling本身扩展了原先禁止屏蔽 coinbase 输出的规则，将Sapling输出也纳入其中；而Heartwood放宽了这项规则，允许这些输出。这很好地说明了Zcash升级如何相互依托：一项升级搭建的基础设施，成为下一项升级的基石。

## FlyClient

Heartwood还改变了区块头 commitment 的内容。原名为 hashFinalSaplingRoot 的区块头字段被重新赋予用途，并更名为 hashLightClientRoot。现在，该字段 commitment 到Merkle Mountain Range（MMR）的根。MMR 是一种持续更新的数据结构，基于上次网络升级激活以来各区块的区块头数据和元数据构建，例如时间戳、难度目标、Sapling根、累计工作量和交易数量。ZIP 221指出，这使轻客户端所需的区块头数量从线性增长降为相对于链长度的对数增长，同时仍能以高概率正确验证。该提案还指出，较小的证明可能使其他链上的Zcash SPV 证明成为可能。之后，NU5再次更改了该字段的名称，改为 hashBlockCommitments（ZIP 244）。

![FlyClient flow: each block's header data is committed into a Merkle Mountain Range root (hashLightClientRoot), which lets a light client verify proof-of-work with a small logarithmic-size proof](/content-images/heartwood-flyclient-0c6b5bda0d.webp)

## Heartwood的定位

Heartwood是Zcash一系列升级中的一步，每项升级都会加入下一项升级所依赖的一部分功能。Overwinter和Sapling于2018年推出，Blossom于2019年推出，Heartwood则于2020年在区块高度 903,000 激活。Canopy随后于2020年晚些时候在区块高度 1,046,400 激活。对于Heartwood来说，Sapling是这条升级链上的关键一环：ZIP 213正是以它的性能改进作为屏蔽 coinbase 可行的依据。

![Timeline of Zcash upgrades: Overwinter and Sapling in 2018, Blossom in 2019, and Heartwood in 2020](/content-images/heartwood-timeline-99bc79b6e9.webp)

## 核心说明

在Heartwood之前，矿工新铸造的ZEC必须先进入透明地址，因此任何人都可以查看矿工的收入，并追踪资金的去向。ZIP 213放宽了共识规则，允许 coinbase 交易支付Sapling输出，使矿工的收入从产生之初就保持隐私（privacy）。它专门针对Sapling，因为Sapling高效的证明机制让在 coinbase 交易中进行屏蔽变得切实可行；Sprout繁重的证明则不适用于此处。

ZIP 221将区块头字段 hashFinalSaplingRoot 改作 hashLightClientRoot。现在，该字段 commitment 到Merkle Mountain Range，该结构基于之前区块的区块头数据构建——包括时间戳、难度目标、Sapling根、累计工作量和交易数量。这样，轻客户端或其他链就可以通过一个小型证明验证Zcash的工作量证明，而不必下载每个区块。

## 形象类比

之前：每位矿工的薪酬都张贴在公共告示板上——金额和资金流向都能被任何人看到。之后：薪酬可以装在密封信封中送达。而每个新区块现在都带有一枚简洁的蜡封，用来概括它之前的所有区块，因此陌生人只需一眼就能确认整条工作量链，而不必逐页阅读。

## 深入探究

这项规则变更有其历史背景：Sapling扩展了最初对屏蔽 coinbase 的禁令，将Sapling输出也纳入其中；Heartwood则取消了这一限制，允许这些输出——这清楚地展示了一项升级搭建的基础设施如何成为下一项升级的基石。MMR commitment 有利于轻量级钱包和跨链整合；此前，要验证Zcash的工作量，需要下载完整链。激活时新增的共识分支 ID 提供双向重放保护：按照新规则构建的交易无法在旧链上重放，反之亦然。

## 常见误区

- **以为屏蔽 coinbase 已成为强制要求。** 透明 coinbase 输出仍然有效；矿工可以自行选择。
- **以为Sprout可以接收屏蔽 coinbase。** 只允许Sapling输出——Sprout的证明机制消耗资源过多。
- **认为FlyClient消除了对全节点的需求。** 它服务于轻客户端和跨链验证者；全节点仍然是网络的基础。
- **寻找固定的激活时刻。** 激活条件定义为区块高度 903,000，因此对应的实际时间会有所不同。
- **混淆 hashLightClientRoot 和旧字段 hashFinalSaplingRoot。** 两者指的是同一个经过重新赋予用途并更名的字段。


## 术语表

| 术语 | 通俗解释 |
|---|---|
| 网络升级（NU） | 对Zcash共识规则进行协调变更，并在预设区块高度激活 |
| Coinbase交易 | 每个区块中的特殊交易，用于支付区块奖励 |
| 屏蔽Sapling地址 | 由Sapling升级引入的一种隐私型Zcash地址 |
| 屏蔽 coinbase | Heartwood变更，允许将区块奖励支付到屏蔽Sapling地址 |
| FlyClient | 一种让轻客户端通过小型证明验证工作量证明的方法 |
| Merkle Mountain Range（MMR） | 对过去区块的持续汇总，并由区块头 commitment |
| 共识分支 ID | 用于标识交易遵循哪次升级的规则的标记，可用于重放保护 |

## 常见问题

<FaqItem q="Heartwood会改变我的ZEC或隐私吗？">

不会。Heartwood没有触及你现有的资金。它新增了让矿工在屏蔽地址中接收奖励的选项，并改进了对轻客户端的支持。你的余额和屏蔽交易不会受到影响。

</FaqItem>

<FaqItem q="什么是屏蔽 coinbase？">

coinbase 是支付区块奖励的交易。Heartwood允许将奖励存入屏蔽Sapling地址，而不是透明地址。输出的地址和金额是公开的。

</FaqItem>

<FaqItem q="矿工现在必须在屏蔽地址中接收奖励吗？">

不必。屏蔽 coinbase 是可选的。透明 coinbase 输出仍受支持，因此矿工可以自行选择。

</FaqItem>

<FaqItem q="为什么屏蔽 coinbase 使用Sapling，而不使用较早的Sprout pool？">

因为Sapling的性能改进使其成为可行方案。为了让上一项升级保持简单，早先针对屏蔽 coinbase 的禁令也扩展到了Sapling输出，而Heartwood取消了这项禁令。

</FaqItem>

<FaqItem q="轻客户端有哪些变化？">

区块头现在通过 hashLightClientRoot 字段 commitment 到涵盖过去区块的Merkle Mountain Range。这样，轻客户端和其他链就可以通过对数大小的证明验证Zcash的工作量证明，而不必检查每个区块头。

</FaqItem>

## 检查理解情况

**在Heartwood之前，为什么支付给矿工的区块奖励会公开显示？Heartwood又做了哪些改变？**

Coinbase输出必须是透明的，因此矿工新铸造的奖励总是会进入公开的透明地址，任何人都可以查看。Heartwood更改了共识规则（ZIP 213），允许 coinbase 交易包含Sapling输出，让矿工可以直接在屏蔽地址中接收奖励。

## 资源

- [ZIP 250：Heartwood网络升级](https://zips.z.cash/zip-0250)的部署
- [ZIP 213：屏蔽Coinbase](https://zips.z.cash/zip-0213)
- [ZIP 221：FlyClient - 共识层变更](https://zips.z.cash/zip-0221)
- [Heartwood网络升级](https://z.cash/upgrade/heartwood/)

## 另请参阅

- [Zcash网络升级](../start-here/network-upgrades)
- [屏蔽池](../using-zcash/shielded-pools)
- [钱包](../using-zcash/wallets)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Electric Coin Company](../zcash-organizations/electric-coin-company)
- [Zcash Foundation](../zcash-organizations/zcash-foundation)

## 相关页面

- [Sapling](./Sapling.md) — 让屏蔽 coinbase 成为可行方案的高效机制
- [Canopy](./Canopy.md) — 系列中的下一次升级
- [全节点](./Full_Nodes.md) — 完整验证仍能提供什么
- [区块浏览器能看到什么](./What_a_Block_Explorer_Can_See.md) — 透明与屏蔽 coinbase 分别会透露什么

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[Blossom](../zcash-tech/blossom) · 下一篇：[Canopy](../zcash-tech/canopy)
