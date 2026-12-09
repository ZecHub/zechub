<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling 于 2018 年 10 月 29 日 02:15 UTC 在 Zcash 主网上线，区块高度为 419,200。

> **历史记录。** 本页面描述了 Sapling 在 2018 年 10 月 29 日激活时的情况。后续网络升级可能会改变这些规则。有关当前状态，请参阅 [网络升级](/start-here/network-upgrades)。

Sapling 是 Zcash 网络的第二次重大网络升级，在 Zcash 成立两周年之际激活。这是一次共识硬分叉，重新设计了屏蔽（shielded）交易的构建方式。部署由 ZIP 205 定义，新的交易签名规则由 ZIP 243 定义，两者都基于网络升级机制 ZIP 200。完整详情见 Zcash 协议规范。Electric Coin Company 构建了这次升级，并于 2018 年 8 月发布了首个支持它的版本 zcashd 2.0.0。在链上，网络通过共识分支 ID 来识别 Sapling 规则。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块 419,200，2018 年 10 月 29 日 02:15 UTC |
| **别称** | 网络升级 2，Zcash 的第二次网络升级 |
| **部署方式** | [ZIP 205](https://zips.z.cash/zip-0205)，交易签名规则见 [ZIP 243](https://zips.z.cash/zip-0243)；随 zcashd 2.0.0 于 2018 年 8 月发布 |
| **共识分支 ID** | 76b809bb |
| **主要变更** | Spend 和 Output 电路、多样化地址、viewing key、证明与签名分离 |
| **每笔屏蔽交易的成本** | 几秒钟和约 40 MB 内存，据 Electric Coin Company 称 |
| **可信设置** | 两阶段多方仪式（Powers of Tau，随后是 Sapling MPC） |

## 为什么重要

在 Sapling 之前，要进行真正的隐私支付，就意味着要等待几分钟，同时电脑需要耗费数 GB 内存来生成证明。这对大多数人来说太慢、资源消耗也太大，因此许多用户、交易所和商家会跳过屏蔽交易，转而公开发送 ZEC。Sapling 将所需工作量减少到几秒钟和约 40 MB 内存。正是这一变化让屏蔽 ZEC 能够在日常生活中实际使用，无论是在普通手机上，还是在硬件钱包上。

## 形象类比

Sprout 就像一位私密信使，徒步亲自把每封信送到全国各地——隐私性极强，但速度慢又令人疲惫。Sapling 则让这位信使骑上自行车，背上轻便背包：仍然私密，但快到足以应付日常配送。新的 viewing key 则像是给审计人员一扇透明的窗口，让他们查看信使的日志，而无需交出货物的钥匙。


## 变更内容

Sapling 的核心，是一种更快的方式来生成零知识证明，从而确保屏蔽交易的隐私。原来的 Sprout 设计使用单个证明电路（JoinSplit 电路），速度慢且非常耗费内存。Sapling 用两个专门设计的电路取代了它：Spend 电路和 Output 电路，相关内容见 Zcash 协议规范。结果是成本大幅下降。根据 Electric Coin Company，生成一笔屏蔽交易只需几秒钟和约 40 MB 内存。Sapling 之前的 Sprout 基准开销要大得多，大约需要几分钟和数 GB 内存（Sprout 端的数据是近似值，本页面未提供其确切来源）。

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## 新密钥

Sapling 还引入了一套新的屏蔽地址和密钥。一个密钥可以派生出许多多样化地址，这些是彼此独立的支付地址，外部观察者无法将它们关联起来。Sapling 还添加了 viewing key：完整或接收 viewing key 让你可以分享查看钱包交易详情的权限，而无需交出花费其中资金的权限。这对于审计、记账，或仅仅是证明某笔支付已完成，都很有用。

另一项相关变更是，Sapling 将生成证明与签署交易的工作分离开来。构建零知识证明的设备不再需要同时是持有花费权限的设备。正是这种解耦，让硬件钱包可以将花费密钥隔离，同时由另一台设备处理更繁重的证明工作。

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## 可信设置

Sapling 的电路依赖一组必须谨慎生成的公开参数。如果由单一参与方独自生成参数，并保留剩余的秘密数据（即“有毒废料”），该参与方就可能伪造证明。为避免这种情况，这些参数通过一个分为两阶段的多方仪式生成。第一阶段称为 Powers of Tau，与电路无关，也就是说，它不绑定于 Sapling 的特定电路。第二阶段 Sapling MPC 则与电路相关。只要每个阶段至少有一名参与者诚实并销毁了自己的有毒废料，整个过程就能保持安全；因此，只有所有参与者都串通一气，仪式才会失效。

## 激活方式

Sapling 接续 Overwinter，后者是 2018 年 6 月进行的一次升级，为网络的升级机制做好了准备。Electric Coin Company 在 2018 年 8 月发布的 zcashd 2.0.0 中设定了主网激活高度。当区块 419,200 被挖出时，网络切换到了 Sapling 规则。在链上，这一时刻由 Sapling 共识分支 ID 标记。

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## 常见误解

- **以为屏蔽支付一直都能实际使用。** 在 Sapling 之前，生成证明需要几分钟和数 GB 内存，因此大多数用户、交易所和商家完全跳过了屏蔽交易。
- **把 Sapling 的地址与 Sprout 的地址混为一谈。** Sapling 引入了自己的地址和密钥类型（以及多样化地址和 viewing key）；Sprout 密钥无法与 Sapling 地址互通。
- **认为可信设置是“某一家公司的秘密”。** 这是一个多方仪式：只有所有参与者串通一气，才能伪造证明。
- **以为 Sapling 改变了发行量或余额。** 它改变的是屏蔽交易的构建方式——没有任何 ZEC 数量受到影响。
- **以为证明和签名必须在同一台设备上完成。** Sapling 的解耦机制正是让硬件钱包能够隔离花费密钥、同时由另一台设备生成证明的关键。


## 后续发展

之后的两次升级改变了 Sapling 周围的屏蔽池：

- **Canopy（2020 年 11 月 18 日）** 停止了新价值进入旧的 Sprout pool。参见 [Canopy](/zcash-tech/canopy)。
- **NU5（2022 年 5 月 31 日）** 添加了 Orchard pool，该 pool 无需可信设置；同时还加入了统一地址，可以将 Sapling 和 Orchard 接收者放在一起。参见 [NU5](/zcash-tech/nu5)。

[Halo](/zcash-tech/halo) 页面介绍了 Orchard 背后的证明系统。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 屏蔽交易 | 一种私密的 Zcash 交易，会隐藏发送方、接收方和金额。 |
| Sprout | Zcash 发布时采用的原始屏蔽协议，速度比 Sapling 慢，开销也更大。 |
| Spend 和 Output 电路 | 两个新的 Sapling 证明电路，取代了 Sprout 的单个 JoinSplit 电路。 |
| 多样化地址 | 可以从单个密钥派生出的众多不可关联支付地址之一。 |
| Viewing Key | 一种密钥，可以让他人查看钱包的交易，但不能从中花费资金。 |
| 共识分支 ID | 一段简短代码，用来告诉网络某笔交易遵循哪个升级的规则。 |

## 常见问题

<FaqItem q="Sapling 是否改变了我拥有的 ZEC 数量？">

没有。Sapling 改变的是屏蔽交易的构建方式，而不是任何人持有的 ZEC 数量或总供应量。你的余额没有受到影响。

</FaqItem>

<FaqItem q="Sapling 之后，我的 ZEC 仍然私密吗？">

是的，而且更易于使用。Sapling 保留了屏蔽交易的强隐私性，并让它们变得足够快速、低成本，从而真正能够投入使用。屏蔽资金仍以同样的方式保持隐藏。

</FaqItem>

<FaqItem q="我需要做些什么吗？">

你作为持有者无需采取任何行动。Sapling 是一次由钱包和节点软件采用的网络升级。现代钱包已经支持 Sapling 地址。

</FaqItem>

<FaqItem q="Sprout 和 Sapling 有什么区别？">

Sprout 是第一种屏蔽协议，使用一个速度慢且耗费内存的证明电路。Sapling 用更快的 Spend 和 Output 电路取代了它，添加了 viewing key 和多样化地址，并让屏蔽交易的开销低到足以在手机和硬件钱包上使用。

</FaqItem>

<FaqItem q="为什么有些来源说是 10 月 28 日，另一些则说是 10 月 29 日？">

激活高度提前设定，目标日期为 2018 年 10 月 28 日。实际触发变更的区块，即区块 419,200，是在 UTC 时间 10 月 29 日凌晨挖出的。在许多当地时区，这时仍是 10 月 28 日。无论怎么说，都是同一个区块、同一时刻。

</FaqItem>

<FaqItem q="什么是 viewing key？">

viewing key 可以让你分享对屏蔽钱包的只读访问权限。拥有完整或接收 viewing key 的人可以查看钱包的交易详情，但不能花费其中的资金。更多信息请参阅 [查看密钥](/zcash-tech/viewing-keys)。

</FaqItem>

## 检查理解情况

**在 Sprout 下，为什么那么多人会避开屏蔽交易？Sapling 又是如何解决这个问题的？**

在 Sprout 下，构建屏蔽交易需要几分钟并使用数 GB 内存，因此对大多数用户、交易所和商家来说都太慢、开销太大。Sapling 引入了更快的 Spend 和 Output 电路，将所需工作量降到几秒钟和约 40 MB 内存，让屏蔽交易能够在日常使用的手机和硬件钱包上实际应用。

## 资源

- - [ZIP 205：Sapling 网络升级](https://zips.z.cash/zip-0205) 的部署
- - [ZIP 243：Sapling](https://zips.z.cash/zip-0243) 的交易签名验证
- - [Zcash Sapling 升级页面](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company：Sapling 公告](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company：宣布 Sapling MPC](https://electriccoin.co/blog/sapling-mpc/)

## 另请参阅

- - [屏蔽池](/using-zcash/shielded-pools)
- - [查看密钥](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash 网络升级](/start-here/network-upgrades)
- - [钱包](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## 相关页面

- [查看密钥](./Viewing_Keys.md) — Sapling 引入的审计共享功能
- [Sprout](./Sprout.md) — Sapling 取代的原始屏蔽协议
- [Blossom](./Blossom.md) — 系列中的下一次升级（区块时间，而非密码学）
- [zk_SNARKS](./zk_SNARKS.md) — 电路背后的零知识技术

---

系列：[网络升级索引](/start-here/network-upgrades) · 上一篇：[Overwinter](/zcash-tech/overwinter) · 下一篇：[Blossom](/zcash-tech/blossom)
