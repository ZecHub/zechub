<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Sprout

> Zcash于 2016 年 10 月 28 日上线，推出了Sprout屏蔽池 [shielded pool]。

> **警告：**NU7于 2026 年 11 月 6 日（UTC）在主网上的高度 3,543,405 处激活（参见[ZIP 259](https://zips.z.cash/zip-0259)）。自那以后，Sprout pool 中的ZEC一直无法花费，因为版本 4 交易不再有效（ZIP 2003）。有关资金恢复选项的背景信息，请阅读[恢复资金](/using-zcash/recovering-funds)。

## 简而言之

* Sprout随Zcash上线，自 2016 年 10 月 28 日创世区块起便已运行。
* 它推出了首批实用的zk-SNARK屏蔽交易：发送方、接收方和金额都保持隐藏，同时网络仍能验证交易。
* 它的公共参数来自 Ceremony，这是一个由 6 人参与的设置过程；只要其中任何 1 名参与者销毁自己的秘密片段，系统就仍然安全。
* Sprout是所有后续升级的基准。ZIP 200 将其规则标记为共识分支 ID 0。
* 自NU7以来，Sprout pool 中剩余的ZEC无法花费。这些币并未被销毁。参见[恢复资金](/using-zcash/recovering-funds)。

## 核心说明

你将了解到：Sprout是Zcash的起点，也是私人且可验证的货币首次在运行中的 blockchain 上实现的时刻。

Sprout是Zcash网络的最初发布，而不是后来的[网络升级](/start-here/network-upgrades)。它于 2016 年 10 月 28 日随创世区块上线。没有编号为ZIP的Sprout：ZIP流程是在之后才开始的，始于Overwinter，因此Sprout由最初的Zcash协议规范，以及它所基于的Zerocash构造来定义。[Electric Coin Company](/zcash-organizations/electric-coin-company)（当时名为 Zerocoin Electric Coin Company）由Zooko Wilcox领导，负责构建并发布了它。Sprout推出了首批实用的zk-SNARK屏蔽交易和最初的屏蔽池，让人们能够发送ZEC，同时隐藏发送方、接收方和金额，而网络仍可检查收支是否相符。这个名称寓意着一条年轻、初露锋芒的链，团队期待它不断成长。

这为何重要。Sprout 之前的每个公共 blockchain 都会把你的支付 [payments] 暴露在众目睽睽之下：任何人都能看到谁向谁支付了多少。Sprout 是首个上线运行、无需许可 [permissionless] 的网络，能够隐藏这些细节，同时证明 [prove] 没有人作弊。这对日常金融隐私 [privacy] 很重要，这种隐私正是你对现金或无人能读懂的银行对账单所期待的。它还证明，强大的链上隐私能够在实际中发挥作用，而不只是停留在纸面设计上。让这一切成为可能的可信设置仪式 [trusted setup Ceremony] 成为后来密码学工作的参考点，而 Sprout 随附的缓慢且占用大量内存的证明系统 [proving system]，正是促使团队在两年后构建 Sapling 的原因。

### 首个屏蔽池

Sprout创建了两种地址。透明地址（t-address）与 Bitcoin 类似，详细信息会显示在公共账本上。屏蔽地址（z-address）会将资金转入Sprout [屏蔽池](/using-zcash/shielded-pools)，在其中发送方、接收方和金额都保持隐藏。关键在于[zk-SNARKs](/zcash-tech/zk-snarks)，也就是零知识证明 [zero-knowledge proofs]：它们能让交易证明自身有效、没有双重花费且收支相符，同时不泄露任何细节。Sprout是这项技术首次在运行中的加密货币上投入实际应用。

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### Ceremony

zk-SNARKs在Sprout中需要一组公共参数，而要安全地生成这些参数，就需要一次性设置流程，称为 Ceremony。6 名身处不同遥远地点的参与者各自生成一段秘密片段，称为毒废料。如果有人日后重新拼凑出所有片段，就能凭空伪造ZEC。这套设计将这种风险转化为一条简单规则：只要至少有 1 名参与者销毁自己的片段，就永远无法重建完整秘密，因此伪造就不可能发生。公开姓名的参与者包括Zooko Wilcox、Andrew Miller、Peter Van Valkenburgh、Peter Todd，以及 NCC Group 的 Derek Hinch。另有 1 名参与者选择匿名。

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### 起源

Sprout是所有后续变更的基准。Overwinter引入网络升级机制时，它将原始规则标记为共识分支 ID 0，意思就是尚未应用任何升级。从那以后的一切（Overwinter、Sapling、Blossom、Heartwood、Canopy、NU5、NU6，以及之后的升级）都建立在Sprout开启的这条链上。发布计划于 2016 年 8 月公布，创世区块定于 10 月 28 日；Ceremony 在此前几周举行，创世区块中硬编码的时间戳为 2016 年 10 月 28 日 07:56 UTC。

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## 视觉类比

Sprout就像第一家四面都是玻璃墙的邮局。每个人都能看到信件寄入和寄出，也都能检查每张邮票是否已经付费。但没人能读到信封上的姓名，也看不到信封里装了什么。

Ceremony 就像一枚大师邮戳模具，被切成 6 块，分别交给身处不同城市的 6 个人。任务完成后，每个人都会熔掉自己的那一块。只要有一块消失，就没人能重新拼出模具并印制假邮票。

## 常见错误

- **把Sprout称为网络升级。**Sprout就是网络本身的发布。它从区块 0 起便一直运行，因此没有激活高度。
- **寻找Sprout ZIP。**ZIP流程是在之后才开始的，始于Overwinter。Sprout由Zcash协议规范和Zerocash构造来定义。
- **以为必须信任 Ceremony 的全部 6 名参与者。**只要有 1 名诚实参与者销毁了自己的片段，就足以排除伪造ZEC。
- **以为你的钱包现在仍使用Sprout池。**大多数钱包使用的是从Sapling开始推出的更新屏蔽池。
- **以为NU7之后还能从Sprout转出ZEC。**版本 4 交易不再有效，因此目前的网络上无法花费Sprout资金。

## 2026 年Sprout发生了什么

Sprout在[Canopy](/zcash-tech/canopy)于 2020 年激活后，便不再接受新资金。随后，NU7关闭了花费剩余资金的最后一种方式。

1. **2026 年 9 月：**在NU7持币者投票中，投票者支持禁用Sprout交易。参见[屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)。
2. **2026 年 11 月 6 日：**NU7在区块高度 3,543,405 处激活。它拒绝版本 4 交易，这是唯一能够花费Sprout资金的交易格式（[ZIP 2003](https://zips.z.cash/zip-2003)）。
3. **之后：**据[CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze)援引的ZecStats数据，pool 中还剩约 12,224 个ZEC。据[CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)数据，一周前约有 22,263 个ZEC。

按照当前规则，这些币无法花费，即使有人持有正确的密钥也不行。它们并未被销毁，仍计入已发行供应量。ZIP 2003 保留了通过未来升级恢复访问权限的可能性，但也警告称，花费功能可能永远不会重新启用。Sean Bowe提出了一种恢复系统，让所有者证明其所有权并将资金转入受支持的 pool；目前尚未批准任何恢复机制。Sprout地址以 "zc" 开头，这有助于核对旧钱包记录。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| zk-SNARK | 一种零知识证明，用来证明交易有效，同时不透露发送方、接收方或金额 |
| 屏蔽池 | Zcash中用于隐匿金额和交易双方的一侧。Sprout池是最早的屏蔽池 |
| z-address 和 t-address | z-address 是屏蔽地址，能够保护细节隐私。t-address 是透明地址，会在公共账本上显示详细信息 |
| Ceremony | 2016 年的多方设置流程，用来生成Sprout的公共参数，随后销毁毒废料 |
| 毒废料 | Ceremony 产生的秘密密钥片段，必须销毁，以免ZEC遭到伪造 |
| 共识分支 ID 0 | Sprout规则的标记，表示网络升级之前的基准状态 |

## 常见问题

Sprout会改变我现在的ZEC或隐私吗？只有当你仍在Sprout池中持有ZEC时才会。NU7于 2026 年 11 月 6 日使这些ZEC无法花费。较新 pool 中的ZEC不受影响；你在其中的隐私取决于你现在使用的钱包和 pool。

我还能恢复留在Sprout中的ZEC吗？目前还不行。目前尚未批准任何恢复机制。ZIP 2003 保留了通过未来升级恢复访问权限的可能性，但也警告称，这可能永远不会实现；Sean Bowe则提出了一种恢复系统。这些币并未被销毁。

为什么Sprout没有ZIP编号？ZIP流程是在之后才开始的，当时推出了Overwinter升级。Sprout是最初的发布，由Zcash协议规范和它所基于的Zerocash构造来定义。ZIP 200 只是在事后提到Sprout，将其标记为共识分支 ID 0，也就是任何升级之前的基准状态。

我需要信任 Ceremony 中的 6 个人吗？这套设置的设计目标是只需其中 1 人诚实即可。每个人都持有一个秘密片段；只要有 1 名参与者销毁自己的片段，就永远无法重建完整秘密，也就没人能伪造ZEC。其中 5 名参与者的姓名已公开，另 1 人选择匿名。

Sprout池是我的钱包现在使用的 pool 吗？很可能不是。Sprout是首个屏蔽池，但之后的升级（例如Sapling）引入了更快的屏蔽设计，现在大多数钱包都使用更新的 pool。Sprout仍然重要，因为它证明了私人且可验证的交易可以在实际运行的网络上实现。

Sprout与 Bitcoin 有什么不同？Bitcoin 会将每笔支付记录在公共账本上，金额和地址都一览无余。Sprout增加了屏蔽交易，能够隐藏发送方、接收方和金额，同时仍让网络确认交易有效。它也保留了透明地址，因此两种形式能够共存于同一条链上。

## 测试一下你的理解

Sprout常被称为具有激活高度的网络升级。为什么这种说法不完全准确？

<details>
<summary>答案</summary>

Sprout是Zcash最初的发布，而不是后续升级。它从 2016 年 10 月 28 日的创世区块（区块 0）起便一直运行，因此没有可供指出的激活高度。网络升级机制是在之后才出现的，并将Sprout的规则标记为共识分支 ID 0，也就是任何升级之前的基准状态。
</details>

### 资源

[ZIP 200：网络升级机制](https://zips.z.cash/zip-0200)

[Zcash网络升级](https://z.cash/upgrade/)

[Electric Coin Company：Zcash Sprout发布](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company：Ceremony 的设计](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk：Zcash即将冻结其最古老隐私 pool 中的 1,600 万美元](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### 另请参阅

[屏蔽池](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcash网络升级](/start-here/network-upgrades)

[什么是ZEC和Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## 相关页面

- [Overwinter](/zcash-tech/overwinter)：Sprout之后的首次网络升级。
- [Sapling](/zcash-tech/sapling)：继Sprout之后推出的更快屏蔽设计。
- [zk-SNARKs](/zcash-tech/zk-snarks)：使Sprout交易具备隐私性且可验证的证明。
- [屏蔽池](/using-zcash/shielded-pools)：Sprout池与当前使用的 pool 有何不同。
- [NU7](/zcash-tech/nu7)：终止从Sprout池中花费资金的升级。
- [恢复资金](/using-zcash/recovering-funds)：有关旧余额处理选项的背景信息。

---

系列：[网络升级索引](/start-here/network-upgrades) · 下一篇：[Overwinter](/zcash-tech/overwinter)
