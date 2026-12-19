<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# NU6

NU6 于 2024 年 11 月 23 日（UTC）在 Zcash 主网上线，区块高度为 2,726,400。

> **历史记录。** 本页面介绍 NU6 在 2024 年 11 月 23 日激活时的情况。后续网络升级可能已更改这些规则。有关当前状态，请参阅 [网络升级](/start-here/network-upgrades)。

NU6 是一次 Zcash [网络升级](../start-here/network-upgrades)，由 [ZIP 253](https://zips.z.cash/zip-0253) 部署，于 2024 年 11 月在主网激活，区块高度为 2,726,400。这是一次货币政策和[开发资金](../start-here/development-fund)升级：它让区块补贴的一部分在 2024 年 11 月减半后继续用于开发，设立了一个由协议内置的储备金，供社区未来决定如何使用，并收紧了对新ZEC的计算方式。NU6 同时得到了 Electric Coin Company 和 Zcash Foundation 的支持。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块高度 2,726,400，2024 年 11 月 23 日（UTC） |
| **部署方** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **共识分支 ID** | c8e71055 |
| **开发资金** | 区块补贴的 20%，其中 8% 分配给 Zcash Community Grants，12% 分配给延迟开发基金锁箱（[ZIP 1015](https://zips.z.cash/zip-1015)、[ZIP 2001](https://zips.z.cash/zip-2001)） |
| **供应量核算** | Coinbase 必须精确平衡，因此不能因少领取而销毁任何 ZEC（[ZIP 236](https://zips.z.cash/zip-0236)） |
| **支持方** | Electric Coin Company 和 Zcash Foundation |
| **后续取代方案** | NU6.1 模型（ZIP 1016），于 2025 年 11 月 24 日实施 |

## 重要意义

Zcash 的[开发基金](../zcash-tech/canopy)原定于 2024 年 11 月减半前后结束，这是其历史上的第二次减半。NU6 延续了这项资金安排，但没有将所有币都交给固定的接收方，而是把其中一部分保留在协议内，以便社区日后决定如何使用。它还填补了一个不易察觉的核算漏洞，因此现在可以精确预测最终会存在多少 ZEC。

## 形象类比

可以把 NU6 想象成一个家庭：它一直定期向建筑工人支付固定津贴，而且知道发薪日即将结束。NU6 没有停止支付，而是把这笔津贴分成两部分：一部分继续交给社区拨款委员会，另一部分存入一个家庭保险箱，但目前尚未公布由谁组成的委员会可以打开它。保险箱会把这笔钱留存起来，直到家庭之后商定开启规则——这项约定就是 NU6.1。


## NU6 的改动

NU6 让区块补贴的 20% 在 2024 年 11 月减半后继续用于开发资金安排，这项规则由 [ZIP 1015](https://zips.z.cash/zip-1015) 定义。这 20% 被分为两部分。

1. 区块补贴的 8% 分配给 Zcash Community Grants（ZCG），用于资助由社区开展、服务于社区的工作。
2. 12% 存入一个新设立的协议内锁箱，留待社区未来决定如何使用。

区块补贴的其余部分，加上交易手续费，将分配给维护网络安全的矿工。NU6 还更新了现有的资金流和开发基金规则（ZIP 207 和 ZIP 214），使其符合这一新结构。

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## 延迟锁箱

12% 的份额是 NU6 的新做法。它不会支付到某个接收方地址，而是直接存入协议内一个名为“延迟开发基金锁箱”的 pool，该 pool 由 [ZIP 2001](https://zips.z.cash/zip-2001) 定义。

1. 锁箱是一种新的资金流类型（DEFERRED_POOL），区块奖励价值会进入协议本身，而非支付给个人或组织。
2. 网络会将其作为独立的链上价值 pool 余额进行跟踪，方式与跟踪屏蔽池余额相同。
3. NU6 有意创建了锁箱，但留下了一个棘手的问题：这些资金由谁控制，又该如何释放？

之后，[NU6.1](../zcash-tech/nu6-1) 回答了这个问题并制定了治理规则：区块补贴的 8% 继续流向 Zcash Community Grants，12% 则流入一个由币持有者控制、以锁箱资金为初始资金的基金。

## 平衡账目

NU6 还填补了新 ZEC 创建方式中的一个核算漏洞，该方式由 [ZIP 236](https://zips.z.cash/zip-0236) 定义。Coinbase 交易是一种特殊交易，用于支付每个区块产生的新 ZEC 和手续费。

1. 在 NU6 之前，coinbase 交易只需确保领取的金额不超过应得金额。矿工可以少领区块补贴，这会悄悄销毁这部分 ZEC。
2. 在 NU6 之后，coinbase 交易必须精确平衡：总输出价值必须恰好等于矿工补贴加手续费，不能多也不能少。
3. 由于矿工不再能少领并意外销毁 ZEC，现在可以精确预测最终会存在多少 ZEC。

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## 资金安排的演变

NU6 是 Zcash 如何为自身提供资金这一漫长历程中的一章。

1. Canopy（2020 年）结束了最初的创始人奖励，并设立了[开发基金](../start-here/development-fund)。
2. NU6（2024 年 11 月）在第二次减半后重组了这项资金安排，并设立延迟开发基金锁箱，将一部分发行量留作社区未来决定用途的拨款。
3. NU6.1（2025 年）回答了 NU6 留下的问题：谁来控制预留资金？它将区块补贴的 8% 继续分配给 Zcash Community Grants，并将 12% 投入一个由币持有者控制、以锁箱资金为初始资金的基金。

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## 常见误解

- **认为 NU6 改变了货币政策。** 发行计划和减半时间均未改变；NU6 改变的是补贴的一部分由谁接收，而不是新发行多少 ZEC。
- **把锁箱误认为基金会钱包。** 延迟开发基金锁箱是一个由共识规则跟踪的链上价值 pool，并非任何人都能从中支出的地址。
- **认为 NU6.1 和 NU6 是同一次升级。** NU6 创建了储备金；NU6.1 决定了由谁控制储备金——8% 分配给 ZCG，12% 分配给一个由币持有者控制的基金。
- **认为精确平衡规则（ZIP 236）会改变用户的币。** 该规则限制的是 coinbase 交易——每个区块的发行支付——而非现有余额或普通交易。
- **把开发资金的 20% 份额视为新增安排。** 自 Canopy 起就存在 20% 的开发资金；NU6 让这项安排在减半后继续，并将其分为 8% ZCG / 12% 锁箱。


## 当前资金安排

NU6 的分配方案已被 [NU6.1](/zcash-tech/nu6-1) 模型取代（[ZIP 1016](https://zips.z.cash/zip-1016)）：区块补贴的 8% 分配给 Zcash Community Grants，12% 分配给一个由币持有者控制、以锁箱资金为初始资金的基金。根据 NU6.1 页面，这些规则将持续实施，直至第三次 Zcash 减半。

这一模型仍在讨论中。2026 年 10 月，一份提案草案 ZIP 提议将 8% 的 Zcash Community Grants 资金流转向网络可持续性机制（ZIP 237）。截至 2026 年 10 月 27 日，该提案仍在讨论中，尚未作出决定（[Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)）。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 区块补贴 | 挖出每个区块时创建的新 ZEC |
| Coinbase 交易 | 用于支付区块补贴和手续费的特殊交易 |
| 延迟开发基金锁箱 | 协议内的储备金，用于留存一部分发行量，供社区未来决定如何使用 |
| Zcash Community Grants（ZCG） | 一个为 Zcash 社区开展、服务于社区的工作提供资金的委员会 |
| 共识分支 ID | 节点用于识别区块遵循哪次升级规则的标识符 |
| 网络升级（NU） | 对 Zcash 共识规则进行的协调变更，并在指定区块高度激活 |

## 常见问题

<FaqItem q="NU6 会改变我的 ZEC 或隐私吗？">

不会。NU6 涉及的是开发资金的来源和发行量的计算方式，而非你的交易或隐私。你的资金和屏蔽交易不会受到影响。

</FaqItem>

<FaqItem q="资金来自哪里？">

来自区块补贴，也就是挖出区块时发行的新 ZEC。其中 20% 会用于开发，而不是全部分配给矿工。

</FaqItem>

<FaqItem q="锁箱有什么用途？">

它会在协议内留存一部分发行量，以便社区之后决定如何使用。NU6 设立了这笔储备金，而 NU6.1 制定了由谁控制它的规则。

</FaqItem>

<FaqItem q="精确平衡规则会改变我的币吗？">

不会。该规则只要求每个区块的 coinbase 交易精确支付其应付金额。它影响的是新发行量的核算，而非现有余额。

</FaqItem>

<FaqItem q="NU6 在技术上是如何定义的？">

NU6 由 ZIP 253 部署，该提案规定了它在主网的激活区块高度 2,726,400 以及共识分支 ID。共识规则本身的变更来自 ZIP 236、ZIP 1015 和 ZIP 2001，并更新了 ZIP 207 和 ZIP 214 以适配这些变更。

</FaqItem>

<FaqItem q="NU6 与 NU6.1 有什么区别？">

NU6 重组了资金安排并创建了锁箱。NU6.1 决定了由谁控制锁箱资金，以及如何分配预留份额。

</FaqItem>

## 检查你的理解

**NU6 设立了延迟开发基金锁箱，却没有说明由谁控制它。为什么一次升级会创建储备金，却有意将其治理问题留待以后解决？**

创建储备金可以确保一部分发行量留在协议内，而不是支付给固定接收方。决定由谁控制这些资金以及如何释放这些资金，是一个更棘手的治理问题。NU6 有意将这个问题留待以后解决，而 NU6.1 给出了答案：区块补贴的 8% 继续分配给 Zcash Community Grants，12% 则分配给一个由币持有者控制、以锁箱资金为初始资金的基金。

## 资源

- [ZIP 253：部署 NU6 网络升级](https://zips.z.cash/zip-0253)
- [ZIP 236：区块应当精确平衡](https://zips.z.cash/zip-0236)
- [ZIP 1015：非直接开发资金的区块补贴分配](https://zips.z.cash/zip-1015)
- [ZIP 2001：锁箱资金流](https://zips.z.cash/zip-2001)
- [网络升级 6（NU6）](https://z.cash/upgrade/nu6/)

## 另请参阅

- [Zcash 网络升级](../start-here/network-upgrades)
- [开发基金](../start-here/development-fund)
- [Zcash 货币政策](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash)

## 相关页面

| 页面 | 相关原因 |
|---|---|
| [Canopy](./Canopy.md) | 创建了开发基金，之后由 NU6 对其进行重组 |
| [NU6.1](./NU6_1.md) | 决定了由谁控制锁箱资金 |
| [NU6.2](./NU6_2.md) | 同一系列中的 Orchard 紧急修复升级 |
| [开发基金](../start-here/development-fund) | 20% 份额背后的资金安排历史 |

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[NU5](../zcash-tech/nu5) · 下一篇：[NU6.1](../zcash-tech/nu6-1)
