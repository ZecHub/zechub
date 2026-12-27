<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 区块浏览器 [block explorer] 能在 Zcash 上看到什么

> 区块浏览器显示链 [chain] 上的公开部分。在 Zcash 上，这指的是透明活动 [transparent activity] 和屏蔽池 [shielded pools] 的边界，而不是池内发生的事。

## TL;DR

- 在 Bitcoin 上，区块浏览器会显示所有信息：发送方、接收方和金额。
- 在 Zcash 上，只有透明活动会如此公开。
- 区块浏览器能看到价值进入和离开屏蔽池，但看不到池内发生的事。
- 完全屏蔽的交易 [shielded transaction] 不会透露发送方、接收方或金额。
- 任何公开的"屏蔽占比"数据都只是下限，因为外界看不到完全隐私的活动。

## 地址类型

Zcash 有透明地址和屏蔽地址，大多数钱包 [wallet] 现在都会提供一个同时支持两者的地址。

- **透明地址**以 `t` 开头，工作方式与 Bitcoin 地址相同。余额和支付 [payment] 都是公开的。
- **统一地址**以 `u1` ([ZIP 316](https://zips.z.cash/zip-0316)) 开头。一个统一地址可以包含多个接收端，包括屏蔽接收端，钱包会选择最合适的一个。ZIP 316 的修订草案会更改这些前缀，因此如果你要依赖这些前缀，请查看 ZIP。
- **旧版屏蔽地址**以 `zs` (Sapling) 或 `zc` (Sprout) 开头。网络可以确认屏蔽支付有效，而无需透露发送方、接收方或金额。

## 不同交易类型下区块浏览器能看到什么

| 交易 | 发送方 | 接收方 | 金额 |
|---|---|---|---|
| 透明地址转透明地址 | 可见 | 可见 | 可见 |
| 透明地址转屏蔽地址 (屏蔽) | 可见 | 隐藏 | 可见 |
| 屏蔽地址转透明地址 (解除屏蔽) | 隐藏 | 可见 | 可见 |
| 屏蔽地址转屏蔽地址 | 隐藏 | 隐藏 | 隐藏 |
| 两个屏蔽池之间 | 隐藏 | 隐藏 | 可见 |

所有类型的其他细节仍然公开：交易被挖出 [mining] 的时间、大小、手续费 [fee]，以及它包含多少个输入、输出或屏蔽操作。

每个屏蔽池中持有的 ZEC 总量也都是公开的，因此网络可以证明没有凭空创造出币。

## 多个池，一个边界

Zcash 有 4 个屏蔽池：Sprout、Sapling、Orchard 和 Ironwood。Ironwood 于 2026 年 7 月 28 日激活，从那时起 Orchard 只能用于支出，因此新的屏蔽资金会进入 Ironwood。Orchard 不再接收支付，现有资金会留在那里，直到你将其转出，没有截止期限。请参阅 [Ironwood](/zcash-tech/ironwood)。

将价值从一个池转移到另一个池时，会穿过 turnstile，穿过的金额是公开的。发送方、接收方和地址仍然隐藏。这就是为什么在迁移期间，区块浏览器会显示资金从 Orchard 转入 Ironwood。请参阅 [Turnstile](/zcash-tech/the-turnstile)。

## 区块浏览器看不到什么

- 完全屏蔽交易的发送方、接收方和金额。
- 单个屏蔽地址的余额。
- 资金进入 pool 后发生的事。

如果你查询原始数据，屏蔽交易中的发送方和接收方字段会显示为空。区块浏览器并非有意隐藏这些信息：它们从未以可读形式出现在链上。数据经过加密 [encryption]，只有拥有正确的 [viewing key](/zcash-tech/viewing-keys) 的人才能读取。

有一个例外值得了解。矿工 [miner] 可以将区块奖励发到屏蔽地址，但这些 coinbase 输出是公开的 ([ZIP 213](https://zips.z.cash/zip-0213))：它们使用一个固定密钥，会透露地址和金额。屏蔽地址并不会让挖矿奖励变得隐私。

## 为什么这很重要

**你的隐私来自密码学，而不是对某家公司的信任。** 即使数据提供商想要查看屏蔽交易的内容，它也做不到。

**公开的屏蔽占比数据低估了隐私保护程度。** 研究人员只能衡量穿过公开边界的数据，因此无法从外部统计完全屏蔽的活动。

**屏蔽池越大，对所有人的保护就越强。** 使用屏蔽地址的人越多，任何一笔私人支付就越能隐藏在人群之中。

## 实践指南

- 使用默认采用屏蔽地址的钱包，例如 [ZODL](https://zodl.com) 或 [Zingo!](https://www.zingolabs.org/)。如需了解当前支持情况，请参阅 [钱包](/using-zcash/wallets)。
- 当你在透明地址收到 ZEC 时，先将其转入屏蔽地址，再进行支出。
- 尽可能向屏蔽地址付款。每笔透明支付都是完全公开的，而屏蔽支付则不是。
- 请记住，屏蔽和解除屏蔽都会显示金额。

## 常见问题

<FaqItem q="区块浏览器能看到我的余额吗？">

只有透明地址的余额能被看到。对于屏蔽资金，区块浏览器能看到各个 pool 的总量，而看不到任何地址的余额。

</FaqItem>

<FaqItem q="如果我屏蔽 ZEC，别人能知道吗？">

能。屏蔽交易的透明一侧和金额都是公开的。之后在 pool 内发生的事则不公开。

</FaqItem>

<FaqItem q="别人能通过我的地址读取我的屏蔽交易吗？">

不能。地址只能让别人向你发送资金。要读取你的历史记录，需要 viewing key，而是否分享由你决定。

</FaqItem>

<FaqItem q="为什么屏蔽统计数据看起来很少？">

区块浏览器只能统计穿过公开边界的数据，因此会低估完全屏蔽的活动。

</FaqItem>

## 资源

- [Zcash：隐私和安全建议](https://z.cash/support/security/privacy-security-recommendations/)
- [屏蔽生态系统 (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcash 技术的工作原理](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## 相关页面

- [Zcash 基础](/start-here/what-is-zec-and-zcash)
- [屏蔽池](/using-zcash/shielded-pools)
- [Viewing Keys](/zcash-tech/viewing-keys)
- [Turnstile](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
