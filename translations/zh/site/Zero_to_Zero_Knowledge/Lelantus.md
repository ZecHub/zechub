# Zero to Zero Knowledge：Lelantus 协议

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Lelantus 是一种于 2019 年推出的隐私[privacy]协议。它以 Zerocoin 为基础，曾由 Firo（原名 Zcoin）用于私密的链上[on-chain]交易[transaction]。Firo后来退役了 Lelantus V1.0，转而采用其继任者 Spark。本页将介绍 Lelantus 背后的理念、Firo为何将其取代，以及二者与 Zcash的比较。

## 状态

| 协议 | Firo公布的状态 |
|---|---|
| Lelantus V1.0 | 已退役。无法再铸造新币。对于 2024 年 1 月 18 日之前持有的币，赎回期限已于区块[block] 1,223,500 关闭，时间约为 2025 年 12 月 20 日。 |
| Spark | 自 2024 年 1 月 18 日起在主网上运行。如今，它是 Firo的私密交易协议。 |

详情和日期见 Firo发布的公告：[Spark 已上线](https://firo.org/2024/01/18/spark-is-live.html)和[Lelantus V1.0 赎回期即将结束](https://firo.org/2025/11/28/lelantus-v1-closing.html)。

## 起源

Zcash和 Firo起步于不同的基础。Zcash以 **Zerocash** 协议和 zk-SNARKs为基础。Firo以 **Zerocoin** 为基础，其隐私协议经历了以下演进：

1. **Zerocoin**：最初的设计；其可靠性后来被攻破。
2. **Sigma**：移除了可信设置[trusted setup]，但只允许铸造固定面额的币。
3. **Lelantus**：取消了固定面额。
4. **Spark**：Lelantus 的继任者，拥有自己的地址[address]，并采用模块化的证明[proof]设计。

## Sigma 的问题

Sigma 用户只能铸造固定面额的币。这按面额划分了匿名集，使每个集合都变小了。它还带来了铸造与后续赎回之间的时间分析风险，以及"受污染找零"问题：一次支出产生的找零可能被关联回输入。

## Lelantus 如何提升隐私

Lelantus 允许用户将任意金额的币铸造到同一个更大的集合中，从而：

- 消除按面额划分的匿名集，
- 减少铸造和赎回之间的时间分析攻击，
- 消除受污染找零问题，因为部分赎回会保留剩余金额，并隐藏金额信息。

## 核心理念

- **币 commitment。** 币 commitment 是对币的序列号和价值进行双重盲化的 commitment。它的作用类似于 Zcash中的 note。创建币时，它会被发布到账本上。
- **基础币到 zerocoin。** 用户可以在透明[transparent]的"基础币"与私密币之间转换。与 Zcash一样，透明交易是用户明确选择的。
- **多选一证明。** 这类证明让支出者能够证明大型集合中的某个 commitment 属于自己，并找回检查余额所需的数值，同时不泄露具体是哪一个 commitment，也不需要可信设置。一种相关技术出现在 Monero的研究中（参见 [CryptoNote](/zero-to-zero-knowledge/cryptonote)）。
- **Dandelion++。** Firo会隐藏广播交易的节点[node]的 IP 地址。在茎阶段，交易会发送给一个随机对等节点；在绒球阶段，它会切换到常规 gossip 传播，因此很难追踪源头。

## Spark：继任者

Spark 旨在隐藏发送者、接收者和金额。根据 Firo的说法，它使用一组模块化的零知识[zero-knowledge]证明，每个证明都针对特定属性，而不是使用单个复杂电路，并且不需要可信设置。Spark 使用自己的地址格式，与透明的 Firo地址分开。

2026 年 8 月，Firo披露了一个影响 Spark 多输入支出的漏洞，并公布了缓解措施。详情和后续进展请参阅 [Firo的报告](https://firo.org/2026/08/13/spark-vulnerability-mitigated.html)。报告发布时，该问题仍在解决中。

## 与 Zcash的比较

| | Firo（Lelantus，现在是 Spark） | Zcash屏蔽池[shielded pools] |
|---|---|---|
| 基础 | Zerocoin 系列 | Zerocash系列 |
| 证明系统 | 多选一证明及其他零知识证明；无需可信设置 | zk-SNARKs（Orchard使用 Halo 2，无需可信设置） |
| 隐藏集合 | 大型币集合 | 屏蔽池中的每个 note |
| 透明交易 | 可选，由用户明确选择 | 可选，由用户明确选择 |

## 延伸阅读

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
- [屏蔽池](/using-zcash/shielded-pools)：了解 Zcash的 pool 如何运作
- [Firo技术](https://firo.org/about/tech/)：Firo对其协议的介绍
