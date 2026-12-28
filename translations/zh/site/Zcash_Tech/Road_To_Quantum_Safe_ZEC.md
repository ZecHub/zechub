<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 通往量子安全私有ZEC之路，简明解读

*从新锁到新房子*

> **截至12月20日：** NU8已于2026年12月17日在主网启动（区块3,685,000）。Ironwood自2026年7月起已上线。Tachyon仍是一项提案。后量子解决方案的工作仍在进行中。

## 简要说明

- 量子计算机有朝一日可能破解保护我们数字资产的加密技术。Zcash已经在关注这个问题。
- **已完成：** NU8已为透明ZEC引入**Bonsai**（一种抗量子签名方案）。Sapling现在仅可退出。Ironwood（新的私有pool）可在量子破解发生时帮助恢复资金。
- **接下来：** 为屏蔽支付加入后量子隐私，并推出新的后量子屏蔽pool。ZODL的路线图涵盖这两个步骤，而[ZIP219](https://zips.z.cash/zip-0219)指的是新的pool。
- **Tachyon**旨在让Zcash更具扩容能力，并提供完整的后量子隐私。

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## 适用对象

本指南面向听说过Ironwood、Tachyon、Bonsai和后量子更新，但不太确定它们之间如何关联的ZEC持有者。

<br/>

## 一图看懂问题

举例来说，可以把你的币想象成锁在房子里的贵重物品（椭圆曲线加密技术）。足够强大的量子计算机可能破解这些锁，因此我们需要升级。

主要问题包括盗窃、伪造和私人支付信息暴露。每个问题都需要单独处理，并需要进行多项更新。

<br/>

## 当前进展

### 透明ZEC：Bonsai（已上线）

NU8引入了一种新型透明地址。发送到这些地址的币由**Bonsai**（[ZIP274](https://zips.z.cash/zip-0274)）保护，这是一种基于哈希的签名方案。是否使用Bonsai由你决定。旧地址仍然可用；只要将币转移到Bonsai地址，且你的钱包支持该功能，就能获得额外保护。更多信息请参阅[Zcash Foundation公告](https://forum.zcashcommunity.com/t/60258)。

### Sapling：仅可退出（已上线）

NU8之后，你不能再向Saplingpool添加新币，但仍可花费和提取现有的Sapling币（[ZIP219](https://zips.z.cash/zip-0219)）。

### Ironwood：可恢复的pool（已上线）

Ironwood是Zcash的第4个屏蔽pool，可通过恢复协议在发生量子破解时恢复资金（[ZIP2005](https://zips.z.cash/zip-2005)）。它本质上是一份安全备份。

ZIP2005中有两点说明：
- Ironwood本身并不能让协议具备量子安全性。它只是朝这个方向迈出的一步。
- 规范仍然非常宽泛，许多设计决策尚未最终确定。

无法通过这种方法取回Sprout、Sapling或Orchard中的资金。计划是将它们转移到Ironwood。

<br/>

## 接下来会怎样

### 三个阶段

ZODL将过渡过程概述为一系列网络升级（[Zcash的《迈向后量子安全的过渡》](https://forum.zcashcommunity.com/t/59915)）：

1. **加固。** 为透明交易添加后量子签名，逐步停用旧屏蔽pool，并为后续升级做好准备。NU8是其中一部分（[ZIP280](https://zips.z.cash/zip-0280)）。
2. **隐私。** 为新的屏蔽交易提供后量子加密。
3. **后量子屏蔽协议。** 推出新的屏蔽pool，将安全与隐私置于核心。[ZIP219](https://zips.z.cash/zip-0219)提到了Ironwood，随后是Tachyon，作为朝这个方向迈进的步骤。

具体细节和时间表仍待制定，因此目前还没有可公布的日期。

### Tachyon的定位

Tachyon（Sean Bowe的团队）旨在让Zcash更具扩容能力。它将交易大小缩小100倍，并避免验证者处理不断增长的状态。完整的后量子隐私也是一项额外优势（[Project Tachyon](https://tachyon.z.cash/)）。它还为钱包提供了一种与blockchain同步的新方式（隐匿同步；参见[Sean Bowe的文章](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)）。有关扩容方面的更多信息，请访问[Project Tachyon页面](/zcash-tech/project-tachyon)。

<br/>

## 你需要做什么

1. 如果你的币在Saplingpool中，请使用钱包迁移工具将它们转移到Ironwood。最好随着时间推移分小批转移，因为一次性全部转移可能会暴露更多信息。
2. 等待你的钱包支持透明币所需的功能。进行任何更改前，请务必确认你的钱包兼容。

<br/>

## 常见误区

- **"NU8已经让所有私有ZEC都具备量子安全性。"** NU8只涵盖透明部分。屏蔽部分将在之后处理。
- **"Ironwood和Tachyon是一回事。"** Ironwood自2026年7月起一直在运行。Tachyon是一项独立的扩容提案。
- **"可恢复就意味着量子安全。"** 这只表示你可以恢复资金。ZIP2005明确指出，单靠Ironwood并不足够。
- **"我必须现在就转移所有资金。"** 你不必着急，也不需要一次性转移所有资金。你可以继续花费旧币，并在方便时使用钱包工具转移它们。

<br/>

## 术语表

| 术语 | 通俗解释 |
|---|---|
| Post-quantum | 即使面对量子计算机也能保持安全而设计 |
| Bonsai | 保护新透明地址的基于哈希的签名（ZIP274） |
| Ironwood | 最新的屏蔽pool，其中的note在量子破解后可以恢复（ZIP2005） |
| Sapling | 较早的屏蔽pool，现在仅可退出 |
| Tachyon | 为Zcash提出的扩容设计，并附带后量子隐私这一额外效果 |
| Oblivious synchronization | 钱包与链同步的一种新方式，Tachyon使用了这种方式 |
| Recovery protocol | 一种未来协议，可在量子破解后取回Ironwood中的资金 |

<br/>

## 资源

- [ZIP2005：Ironwood量子可恢复性](https://zips.z.cash/zip-2005)
- [ZIP219：禁止向Sapling链价值pool添加新价值](https://zips.z.cash/zip-0219)
- [ZIP280：部署NU8网络升级](https://zips.z.cash/zip-0280)
- [ZIP274：Bonsai，一种后量子透明签名方案](https://zips.z.cash/zip-0274)
- [Zcash社区论坛：Zcash迈向后量子安全的过渡（ZODL，2026年12月4日）](https://forum.zcashcommunity.com/t/59915)
- [Zcash社区论坛：NU8已上线（Zcash Foundation，2026年12月17日）](https://forum.zcashcommunity.com/t/60258)
- [Zcash社区论坛：Ironwood背后的工程实践及未来展望（2026年12月17日）](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe：Tachyon，通过隐匿同步扩容Zcash（2025年4月2日）](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## 相关页面

- [NU8，简单解读](/zcash-tech/nu8)
- [Bonsai，简单解读](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [项目 Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Zcash是后量子安全吗？](/zcash-tech/is-zcash-post-quantum)
- [后量子安全](/zcash-tech/post-quantum-security)

_由[Olly Okeev](https://x.com/OllyOkeev)为ZecHub撰写。_
