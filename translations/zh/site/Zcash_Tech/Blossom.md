<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Blossom

Blossom使Zcash区块[block]的生成速度提高了约一倍，但没有改变网络随着时间推移所创造的ZEC数量。它于2019年12月11日（UTC）在主网上线，激活高度为653,600。

> **历史记录。** 本页面介绍Blossom于2019年12月11日激活时的情况。后续网络升级[network upgrade]可能改变了这些规则。有关当前状态，请参阅[网络升级](/start-here/network-upgrades)。

## 概览

| | Blossom之前 | Blossom之后 |
|---|---|---|
| **区块目标间隔** | 150秒 | 75秒 |
| **区块奖励** | 全额奖励 | 减半 |
| **减半间隔** | 840,000个区块 | 1,680,000个区块 |
| **每单位时间创造的ZEC数量** | 不变 | 不变 |

Blossom是一次Zcash[网络升级](../start-here/network-upgrades)，通过[ZIP 206](https://zips.z.cash/zip-0206)部署。其主要共识[consensus]变更在[ZIP 208](https://zips.z.cash/zip-0208)中定义。Electric Coin Company负责主导并宣布了这次升级。

## 重要意义

发送ZEC后，你需要等待一个区块来确认它。Blossom将首次确认的预期等待时间缩短了一半，并让链[chain]在同一段时间内承载更多交易[transaction]。这一升级没有增加ZEC的创造量，也没有改变未来减半[halving]的时间。

## 更快的区块

区块目标间隔是网络希望相邻两个区块之间达到的时间。Blossom将其从150秒缩短至75秒（[ZIP 208](https://zips.z.cash/zip-0208)）。区块通过工作量证明[proof of work]产生，因此实际间隔会有所波动，但现在的目标是大约每75秒产生一个区块。

这带来两项变化：

1. **容量更大。** 区块的产生频率提高了约一倍，因此链每单位时间大约可以承载两倍的交易。
2. **首次确认更快。** 你等待下一个区块的时间缩短了。

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## 保持发行量稳定

区块生成速度加快后就会产生一个问题：如果Zcash生成区块的速度加快一倍，而每个区块的奖励仍然相同，网络创造ZEC的速度就会加快一倍。Blossom通过两项调整避免了这种情况：

1. **将每个区块的奖励减半。**
2. **将减半间隔加倍**，从840,000个区块增至1,680,000个区块（[ZIP 208](https://zips.z.cash/zip-0208)）。

区块数量增加一倍，而每个区块的奖励减半，最终每单位时间创造的ZEC数量仍然相同。供应计划以及未来减半按实际时间计算的时间安排都没有改变。

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## 强制升级

Blossom是一次双边共识变更，因此每个节点[node]都必须升级，才能继续跟随这条链（[ZIP 206](https://zips.z.cash/zip-0206)）。它在区块高度653,600激活，并拥有自己的共识分支ID——一种标记，让节点和交易能够确认自己遵循的是Blossom规则。它使用了Zcash的标准网络升级机制（[ZIP 200](https://zips.z.cash/zip-0200)）。

## Blossom的定位

Blossom是Zcash的第三次网络升级，前面是Overwinter和Sapling，后面则是Heartwood和Canopy。Sapling重新设计了屏蔽[shielded]加密技术。Blossom关注的是扩容[scaling]和速度，没有添加任何新的隐私[privacy]功能。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 区块目标间隔 | 网络希望相邻两个区块之间达到的时间 |
| 区块奖励 | 每挖出一个区块时新创造并发放的ZEC |
| 减半间隔 | 区块奖励每次减半之间经过的区块数量 |
| 共识分支ID | 用于标记节点或交易所遵循的网络规则集的标识 |
| 双边共识变更 | 每个节点都必须采用、才能继续留在网络中的规则变更 |
| 网络升级（NU） | 对Zcash的共识规则进行协调变更，并在指定区块高度激活 |

## 常见问题

<FaqItem q="Blossom会改变ZEC的现有数量或减半时间吗？">

不会。每个区块的奖励减半的同时，减半间隔也加倍了，因此每单位时间创造的ZEC数量以及未来减半的时间安排都保持不变。

</FaqItem>

<FaqItem q="Blossom会改变我的ZEC或隐私吗？">

不会。Blossom改变了区块时间安排和奖励计算方式，但没有影响你的余额或屏蔽交易。

</FaqItem>

<FaqItem q="75秒实际上意味着什么？">

这是一个目标，并非保证。区块通过工作量证明产生，因此区块之间的实际间隔会有所波动。网络的目标是大约每75秒产生一个区块，而不是每150秒。

</FaqItem>

<FaqItem q="Blossom激活时，我需要做些什么吗？">

如果你运行的是全节点[full node]，就需要升级它，因为Blossom是强制升级。如果你使用的是钱包[wallet]，就需要使用支持新规则的版本。

</FaqItem>

<FaqItem q="为什么要将区块奖励减半？">

因为现在区块的产生速度加快了一倍。将每个区块的奖励减半，可以防止网络以两倍的速度创造ZEC。

</FaqItem>

## 检查你的理解

**Blossom让Zcash区块的生成频率提高了约一倍。为什么这没有让新ZEC的创造速度也加倍？**

因为Blossom也将每个区块的奖励减半，并将减半间隔加倍。区块数量增加一倍，而每个区块的奖励减半，最终每单位时间创造的ZEC数量仍然相同。

## 资源

- [ZIP 208：缩短区块目标间隔](https://zips.z.cash/zip-0208)
- [ZIP 206：Blossom网络升级的部署](https://zips.z.cash/zip-0206)
- [Blossom网络升级](https://z.cash/upgrade/blossom/)
- [Blossom升级提升速度、扩容能力与容量（Electric Coin Company）](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## 另请参阅

- [Zcash网络升级](../start-here/network-upgrades)
- [Zcash货币政策](../start-here/zcash-monetary-policy)
- [什么是ZEC和Zcash](../start-here/what-is-zec-and-zcash)
- [全节点](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[Sapling](../zcash-tech/sapling) · 下一篇：[Heartwood](../zcash-tech/heartwood)
