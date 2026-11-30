<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcash 于 2016 年 10 月 28 日推出，并启用了 Sprout 屏蔽池 [shielded pool]。

> **警告：** NU7 已于 2026 年 11 月 6 日（UTC）在主网的高度 3,543,405 激活（参见 [ZIP 259](https://zips.z.cash/zip-0259)）。此后，Sprout pool 中的 ZEC 仍然无法花费，因为版本 4 的交易不再有效（ZIP 2003）。有关恢复选项的背景信息，请阅读 [恢复资金](../using-zcash/recovering-funds)。

## 长话短说 [TL;DR]

* Sprout 推出了 Zcash，自 2016 年 10 月 28 日创世区块起上线。
* 它发布了首批实用的 zk-SNARK 屏蔽交易 [shielded transactions]：发送方、接收方和金额保持隐藏，网络能够验证该交易。
* 它的公共参数 [public parameters] 来自仪式 [Ceremony]，这是一项由 6 人参与的设置 [setup]，只要任意一名参与者销毁其秘密份额，它就仍然安全。
* Sprout 是此后每次网络升级 [network upgrade] 的基线。ZIP 200 将其规则标记为共识分支 ID 0。
* 自 NU7 起，留在 Sprout pool 中的 ZEC 无法使用。这些币没有被销毁。请参阅 [恢复资金](/using-zcash/recovering-funds)。

## 核心说明

您将了解：Sprout 是 Zcash 的起点，也是私密、可验证的货币首次运行于活跃 blockchain 上的地方。

Sprout 是 Zcash 网络的最初发布，而不是后来的 [网络升级 network upgrade](../start-here/network-upgrades)。它于 2016 年 10 月 28 日在创世区块 [block] 时上线。没有编号的 ZIP 定义 Sprout：ZIP 流程在 Overwinter 之后才开始，因此 Sprout 由最初的 Zcash 协议规范及其所基于的 Zerocash 构造描述。由 Zooko Wilcox 领导的 [Electric Coin Company](../zcash-organizations/electric-coin-company)（当时是 Zerocoin Electric Coin Company）构建并发布了它。Sprout 引入了首批实用的 zk-SNARK 屏蔽交易 [transaction] 以及最初的屏蔽池，因此人们能够发送 ZEC，而发送方、接收方和金额均保持隐藏，同时网络仍会检查余额是否相加一致。这个名称象征着一条年轻、萌芽中的链 [chain]，团队预计它会不断成长。

这为何重要。在 Sprout 之前，每条公开 blockchain 都会展示您的支付 [payment]：任何人都能看到谁向谁支付了多少。Sprout 是首个活跃的、无需许可 [permissionless] 的网络，能够隐藏这些细节，同时仍能证明无人作弊。这对于普通的金融隐私 [privacy] 至关重要，也就是您期待从现金或他人无法读取的银行对账单中获得的那种隐私。它还证明了强大的链上 [on-chain] 隐私能够在实践中发挥作用，而不只是纸面设计。使之成为可能的可信设置 [trusted setup] Ceremony 成为了后续密码学工作的参考点，而 Sprout 所采用的缓慢、内存密集型证明 [proof] 系统，正是促使团队在两年后构建 Sapling 的原因。

### 首个屏蔽 [shielded] pool

Sprout 创建了两类地址 [address]。透明 [transparent] 地址（t-address）与 Bitcoin 类似，其细节在公开账本上可见。屏蔽地址（z-address）将资金发送至 Sprout [屏蔽池](../using-zcash/shielded-pools)，其中发送方、接收方和金额均保持隐藏。关键在于 [zk-SNARKs](../zcash-tech/zk-snarks)，即零知识 [zero-knowledge] 证明：它们使一笔交易能够证明自身有效、没有双重花费且余额相加一致，而无需披露任何细节。Sprout 是这项技术首次在活跃加密货币的生产环境中运行。

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### 仪式 [Ceremony]

zk-SNARKs 中的 Sprout 需要一组公开参数，而安全生成这些参数需要一次名为 Ceremony 的一次性设置。位于不同遥远地点的 6 名参与者各自生成了一份秘密材料，称为 toxic waste。如果有人重新组装了所有材料，他们就能凭空伪造 ZEC。该设计将这一风险转化为一条简单规则：只要至少有一名参与者销毁了自己的材料，完整秘密就永远无法重建，因此伪造便不可能发生。公开具名的参与者包括 Zooko Wilcox、Andrew Miller、Peter Van Valkenburgh、Peter Todd 以及 NCC Group 的 Derek Hinch。一名参与者选择保持匿名。

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### 起源 [The origin]

Sprout 是所有后续变更所依托的基准 [baseline]。当 Overwinter 引入网络升级 [network upgrade] 机制时，原始规则被标记为共识 [consensus] 分支 ID 0，这仅表示尚未应用任何升级。此后的一切（Overwinter、Sapling、Blossom、Heartwood、Canopy、NU5、NU6 等等）都建立在 Sprout 开启的链 [chain] 之上。该项目于 2016 年 8 月宣布，将于 10 月 28 日创世；Ceremony 在此前数周进行，而创世区块的硬编码时间戳显示为 2016 年 10 月 28 日 07:56 UTC。

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## 可视化 [Visual] / 类比 [Analogy]

Sprout 就像一间四壁透明的邮局。每个人都能看到信件被寄入和寄出，也都能核查每枚邮票的邮资是否已付。没有人能读到信封上的姓名，也看不到里面装了什么。

Ceremony（仪式）的运作方式就像一个被切成 6 块并交给不同城市中 6 个人的主邮票模具。工作完成后，每个人都会熔化自己的那一块。只要有 1 块消失，就没有人能够重建该模具并印制假邮票。

## 常见错误 [Common Mistakes]

- **将 Sprout 称为网络升级。** Sprout 本身就是启动。它自区块 0 起便已生效，因此没有激活高度。
- **寻找 Sprout ZIP。** ZIP 流程随后随着 Overwinter 启动。Sprout 由 Zcash 协议规范和 Zerocash 构造描述。
- **认为必须信任所有 6 名 Ceremony 参与者。** 只要有 1 名诚实参与者销毁了其部分，就足以排除伪造的 ZEC。
- **假设你的钱包如今使用 Sprout pool。** 大多数钱包从 Sapling 开始使用较新的屏蔽池。
- **预期在 NU7 之后将 ZEC 从 Sprout 转出。** 版本 4 交易已不再有效，因此 Sprout 资金无法在当前网络上花费。

## 术语表

| 术语 | 通俗含义 |
|---|---|
| zk-SNARK | 一种零知识证明，可证明交易有效，而无需披露发送方、接收方或金额 |
| Shielded pool | Zcash 中隐藏金额和参与方的私密部分。Sprout pool 是第一个 |
| z-address and t-address | z-address 是屏蔽的，并保持细节私密。t-address 是透明的，并在公开账本上显示细节 |
| The Ceremony | 2016 年的多方设置，生成了 Sprout 的公开参数，随后丢弃 toxic waste |
| Toxic waste | Ceremony 中的秘密密钥材料，必须销毁，以防 ZEC 被伪造 |
| Consensus branch id 0 | Sprout 规则的标签，表示任何网络升级之前的基准 |

## 常见问题

Sprout 会改变我如今的 ZEC 或隐私吗？不会。Sprout 是历史，是开启您的 ZEC 所在链的发布。您如今的币和隐私取决于您现在使用的钱包 [wallet] 和屏蔽池，而不是您需要针对 Sprout 采取的任何行动。

为什么 Sprout 没有 ZIP 编号？ZIP 流程始于更晚的时候，随着 Overwinter 网络升级 [network upgrade] 而开始。Sprout 是最初的发布，由 Zcash 协议规范及其所基于的 Zerocash 构造描述。ZIP 200 只是在事后将 Sprout 称为共识分支 ID 0，即任何升级之前的基线。

我需要信任仪式 [Ceremony] 中的6个人吗？该设置 [setup] 的设计使得你只需其中1人诚实 [honest] 即可。每人都持有一份秘密份额 [secret piece]，只要有1名参与者销毁自己的份额，完整秘密 [full secret] 就永远无法被重建，且任何人都无法伪造 ZEC。5名参与者已被公开点名，另1人保持匿名。

Sprout pool 是我的钱包现在使用的那个吗？可能不是。Sprout 是第一个屏蔽池，但后续升级如 Sapling 引入了更快的屏蔽设计，而大多数钱包如今使用较新的池。Sprout 仍然重要，因为它证明了私密、可验证的交易能够在活跃网络上运行。

Sprout 与 Bitcoin 有何不同？Bitcoin 将每笔支付置于公开账本上，金额和地址均可见。Sprout 增加了屏蔽交易，在仍让网络确认交易有效的同时隐藏发送方、接收方和金额。它也保留了透明地址，因此两种模式都存在于同一条链上。

## 测试您的理解

Sprout 常被称为具有激活高度的网络升级。为什么这并不完全正确？

<details>
<summary>答案</summary>

Sprout 是 Zcash 的原始启动，而非后续的网络升级。它自 2016 年 10 月 28 日创世区块（区块 0）起便已启用，因此没有可指向的激活高度。网络升级机制后来将 Sprout 的规则标记为共识分支 ID 0，即任何升级之前的基线。
</details>

### 资源

[ZIP 200：网络升级机制](https://zips.z.cash/zip-0200)

[Zcash 网络升级](https://z.cash/upgrade/)

[Electric Coin Company：Zcash Sprout 发布](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company：Ceremony 的设计](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### 另请参阅

[屏蔽池](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash 网络升级](../start-here/network-upgrades)

[什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## 相关页面

- [Overwinter](/zcash-tech/overwinter)：Sprout之后的首次网络升级 [network upgrade]。
- [Sapling](/zcash-tech/sapling)：Sprout之后推出的更快屏蔽 [shielded] 设计。
- [zk-SNARKs](/zcash-tech/zk-snarks)：使Sprout交易兼具隐私 [privacy] 性和可验证性的证明 [proof]。
- [屏蔽池](/using-zcash/shielded-pools) [Shielded Pools]：Sprout pool 与当前使用的 pool 相比如何。
- [NU7](/zcash-tech/nu7)：终止从Sprout pool 支出的网络升级。
- [找回资金](/using-zcash/recovering-funds) [Recovering Funds]：关于旧余额可选方案的背景介绍。

---

系列：[网络升级索引](../start-here/network-upgrades) · 下一篇：[Overwinter](../zcash-tech/overwinter)
