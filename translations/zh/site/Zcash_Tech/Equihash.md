<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Equihash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Equihash

> Equihash 是 Zcash 矿工为生成区块而解答的工作量证明谜题。自 2016 年 10 月链启动以来，Zcash 一直使用该谜题，参数为 n = 200 和 k = 9。

你将了解：Equihash 矿工实际解答的是什么谜题，为什么解题需要大量内存而验证几乎不需要内存，解答在区块中的位置，难度如何让区块每 25 秒产生一次，以及 2018 年关于挖矿硬件的争论如何落幕。

Equihash 是一种内存困难型工作量证明，由卢森堡大学的 Alex Biryukov 和 Dmitry Khovratovich 设计，并于 2016 年 2 月在 NDSS 研讨会上发表。它基于广义生日问题：从一长串伪随机字符串中，找出一小组字符串，使它们的异或结果为零。Zcash 的开发者于 2016 年 4 月将其加入测试网 alpha，取代了 Bitcoin 使用的 SHA-256d 工作量证明。[协议规范](https://zips.z.cash/protocol/protocol.pdf)概括了其设计意图：Zcash"尝试通过使用 Equihash 内存困难型工作量证明算法来解决挖矿中心化问题。"

为何这很重要。工作量证明使篡改 Zcash 的历史代价高昂。每个区块都必须包含有效的 Equihash 解答，节点会跟随累计工作量最多的有效链。谜题的选择也决定了哪些硬件可以挖矿，这正是 Equihash 成为社区最大争论之一焦点的原因。

## TL;DR

- **它是什么：**一种基于广义生日问题的内存困难型工作量证明（[Biryukov 和 Khovratovich，2016](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)）。
- **Zcash 的版本：**Mainnet 和 Testnet 上的参数均为 n = 200 和 k = 9。解答是在包含 2,097,152 个字符串的列表中选出的 512 个位置，每个字符串长 200 位；这些字符串由区块头经 BLAKE2b 生成。
- **设计上不对称：**Zcash 2016 年矿工挑战中的求解器至少需要 144 MiB RAM 才能找到几乎所有解答，每次运行平均找到约 1.88 个解答。节点只需重新计算 512 个字符串即可验证解答。
- **区块验证：**1,344 字节的解答写入区块头，整个区块头的 SHA-256d 哈希必须小于或等于 `nBits` 中编码的目标值。
- **难度：**每个区块产生后都会重新计算。自 [NU7](./NU7.md) 起，目标是每 25 秒产生一个区块，并对最近 102 个区块取平均。
- **ASIC：**Equihash 挖矿硬件于 2018 年问世。随后由 Zcash Foundation 举办的社区小组投票反对将抗 ASIC 作为优先事项，Zcash 也从未更改其工作量证明。
- **展望未来：**[Crosslink](./Crosslink_Protocol.md) 是 Shielded Labs 提出的一项提案，将增加权益证明最终性，同时保留工作量证明挖矿。它尚未在 Mainnet 上启用。

## 直观类比

想象你拿到约 200 万张卡片，每张卡片上都印有一个随机的 200 符号图案，图案取决于你想挖出的区块。你的任务是找出 512 张卡片，把它们叠放在一起时，图案能完全抵消。实际做法是分轮进行：先将前 20 个符号相同的卡片配对，再按接下来的 20 个符号将这些卡片对配对，如此进行，总共 9 轮。你需要一张非常大的桌子来摊开这些卡片，这张桌子就相当于内存。验证答案的人完全不需要桌子：你把 512 个卡片编号交给他们，他们只需重新打印这些卡片，并检查图案是否抵消、卡片对是否按正确顺序组成。

## 矿工如何找到解答

规则见 [协议规范](https://zips.z.cash/protocol/protocol.pdf)第 7.7.1 和 5.4.1.11 节。

1. **取得不含解答的区块头。**输入包括区块版本、前一个区块的哈希、Merkle 根、区块 commitment 哈希、时间、`nBits` 和一个 32 字节随机数。
2. **生成列表。**将使用 `ZcashPoW` 和 n、k 值个性化的 BLAKE2b 应用于该输入以及一个计数器。每次调用生成 50 字节，即 2 个 200 位字符串，因此需要调用 1,048,576 次才能生成完整的 2,097,152 个字符串列表。
3. **搜索列表。**找出列表中 512 个不同的位置，使对应字符串的异或结果为零。Equihash 增加了称为算法绑定的规则：解答中每组对齐的 2、4、8 个字符串，以此类推直到 256 个字符串，都必须已经异或出以 20、40、60 位，以此类推直到 160 个零开头的值；每组的两半还必须按固定顺序排列。设计者添加这些规则，是为了防止其他方法从同一个列表中廉价生成大量额外解答，也防止同一组位置以不同顺序重复提交。
4. **打包。**每个位置写成一个 21 位数字。512 乘以 21 位等于 1,344 字节。
5. **尝试满足难度目标。**将解答放入区块头，并使用 SHA-256d 对整个区块头进行哈希。如果结果小于或等于目标值，区块就通过工作量证明验证。如果不是，就更改随机数并重新开始。每次运行平均找到约 1.88 个有效解答（[Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis)），每个解答都会各自尝试是否满足目标值。

## 解答在区块中的位置

Zcash 区块头沿用 Bitcoin 的布局，并增加一个 commitment 字段、一个更大的随机数以及 Equihash 解答（协议规范第 7.6 节）。

| 字段 | 字节数 | 内容 |
|---|---|---|
| `nVersion` | 4 | 区块版本，目前为 4 |
| `hashPrevBlock` | 32 | 上一个区块头的 SHA-256d 哈希 |
| `hashMerkleRoot` | 32 | 区块交易的 Merkle 根 |
| `hashBlockCommitments` | 32 | 自 NU5 起，存放链历史根和交易授权数据根的哈希（[ZIP 244](https://zips.z.cash/zip-0244)）；更早的升级将此字段用于其他根 |
| `nTime` | 4 | 时间戳，使用 Unix 时间 |
| `nBits` | 4 | 紧凑格式的目标值，与 Bitcoin 使用相同格式 |
| `nNonce` | 32 | 矿工在每次尝试之间更改的自由字段（Bitcoin 中为 4 字节） |
| `solutionSize` | 3 | 始终为 1,344 |
| `solution` | 1,344 | Equihash 解答 |

每个区块头共 1,487 字节。大小字段必须使用最短可能编码。规范解释了原因：否则矿工可以针对同一个解答尝试多种编码来测试目标值，而不是只尝试一种。

## 为什么解题需要内存，而验证不需要

- **解题。**逐轮进行的方法（Wagner 算法）需要将整个列表及其构建出的组合保存在内存中，并在每一轮排序。[Openwall](https://www.openwall.com/articles/Zcash-Equihash-Analysis) 于 2016 年 11 月发布的一项分析由 Zcash 公司资助，发现提交给 Zcash 的 [开源矿工挑战](https://zodl.com/open-source-miner-winners/)的求解器至少需要 144 MiB 才能高效找到几乎所有解答，而限制为 128 MiB 的版本仍能找到其中 97%。
- **验证。**节点只需重新计算解答中列出的 512 个字符串，并检查异或结果和排序规则。Equihash论文称验证是"即时"的，因为每个解答中的字符串只需进行一次哈希：Zcash 共 512 次。
- **更多内存不等于更快。**超过最低需求后，额外内存带来的帮助很有限，主要是让机器能够同时运行多个求解器实例（Openwall）。
- **这是一种启发式方法，而非证明。**Equihash 的设计者认为，使用更少内存需要付出高得多的计算代价。Leo Alcock 和 Ling Ren 在一篇 [2017 年的说明](https://doi.org/10.1145/3140649.3140652)中指出，这种权衡尚无已知上界，研究结果没有揭示直接威胁，并总结说，Equihash应被视为一种启发式方案，其安全性尚未得到形式化证明。

## 难度与区块时间

与 Bitcoin 不同，Zcash 每个区块产生后都会重新计算目标值，也就是难度。该规则基于 DigiShield v3/v4，并做了简化（协议规范第 7.7.3 节）：

1. 取最近 102 个区块的平均目标值（NU7 之前为 17 个）。
2. 通过窗口两端各 11 个区块的中位时间戳，而非单个时间戳，测量这些区块所用的时间。
3. 缓和与预期时间之间的差异：只计入差异的四分之一。
4. 将结果限制在预期时间的 84% 到 132% 之间。因此，新目标值最多可比平均目标值低 16%，或高 32%。
5. 按实测时间与预期时间之比缩放平均目标值，且不能超过规则允许的最容易目标值。

区块之间的预期时间曾两次改变：

| 起始时间 | 目标间隔 | 平均窗口 |
|---|---|---|
| 启动，2016 年 10 月 | 150 秒 | 17 个区块（2,550 秒） |
| [Blossom](./Blossom.md)，区块 653,600，2019 年 12 月（[ZIP 208](https://zips.z.cash/zip-0208)） | 75 秒 | 17 个区块（1,275 秒） |
| [NU7](./NU7.md)，区块 3,543,405，2026 年 11 月（[ZIP 218](https://zips.z.cash/zip-0218)） | 25 秒 | 102 个区块（2,550 秒） |

[ZIP 218](https://zips.z.cash/zip-0218) 将窗口提高到 102 个区块，使难度再次在实际时间 2,550 秒内平滑调整，就像启动时一样。该提案给出了两个理由：避免难度操纵攻击变得更容易，并减少区块时间的短期波动。

其他与矿工相关的规则：

- **时间戳：**区块时间必须晚于前 11 个区块的中位时间，且不能晚于该时间 90 分钟以上。节点也会拒绝时间比自身时钟快 2 小时以上的区块。
- **仅限 Testnet：**如果 Testnet 区块的时间比前一个区块晚 450 秒以上，则可以按最低难度挖出。Mainnet 没有此规则。
- **最优链：**每个区块计入的工作量与其目标值成反比，节点会跟随总工作量最多的有效链。

## 实际挖矿

- **Pool** 通过 Stratum 协议的 Zcash 版本与矿工通信，[ZIP 301](https://zips.z.cash/zip-0301)。Pool 会为每个连接固定 32 字节随机数的前半部分，避免矿工重复彼此的工作；矿工则更改剩余部分。Pool 使用 `mining.set_target` 发送一个目标值，矿工使用 `mining.submit` 提交所有满足目标值的解答。这些提交就是 pool 统计并据此向矿工支付报酬的份额。
- **算力**以每秒解答数（Sol/s）及其倍数（如 kSol/s）计量。它不能与 SHA-256 币种使用的每秒哈希数相比。
- **硬件：**GPU 和 CPU 仍可运行 Equihash 求解器，但要在同一网络上与 Equihash ASIC 竞争。[Zcash挖矿指南](/using-zcash/zcash-mining-guide)介绍硬件、pool 和盈利能力。

## ASIC 与 2018 年的争论

- **2016 年 4 月：**Zcash Company 的文章[为什么是 Equihash？](https://zodl.com/why-equihash/)称，该公司认为在"可预见的未来"不太可能出现具成本效益的 ASIC；如果发现 Equihash 存在缺陷，也可能再次更改工作量证明。
- **2016 年 11 月：**[Openwall 分析](https://www.openwall.com/articles/Zcash-Equihash-Analysis)指出，Equihash具有内存困难特性，但不具有顺序内存困难特性，并预计定制挖矿硬件会在"被认为有足够激励时／一旦出现足够激励时"问世。
- **2018 年 5 月：**Bitmain [宣布](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)推出用于 Equihash 的 ASIC 蚂蚁矿机 Z9 mini，计划于 6 月发货。[Zcash Foundation](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)表示将研究抗 ASIC 能力，并在认为有必要时准备一项 ZIP。Zcash Company [表示](https://zodl.com/zcash-company-statement-on-asics/)，在发货 Overwinter 和 Sapling 期间不会采取技术立场，但会考虑通过 ZIP 流程的升级。
- **2018 年 6 月：**在蒙特利尔举行的 Zcon0 上，由 Zcash Foundation 主办的社区治理小组以 45 票对 19 票反对优先考虑抗 ASIC，并以 38 票对 26 票支持研究长期方案（[CoinDesk](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)）。
- **结果：**没有变化。当前协议规范仍规定 n = 200 和 k = 9。其他复用了 Zcash 参数的币种做出了自己的选择：例如 Bitcoin Gold[于 2018 年 6 月宣布](https://www.bitcoingold.org/equihash-btg-our-new-pow-algorithm/)将改用 Equihash，参数为 n = 144 和 k = 5。

## Equihash 与 Zcash 的未来

- **NU7 没有改动谜题。**对于矿工而言，它改变了区块间隔、平均窗口、区块补贴以及手续费分配方式。Equihash 参数保持不变。
- **Crosslink 仍会挖矿。**Shielded Labs 的 [Crosslink 常见问题](https://shieldedlabs.net/crosslink-faq/)称，按照其设计，Zcash"仍然是一个工作量证明 blockchain"：矿工仍然产出区块，由质押的 ZEC 支持的 finalizer 则在旁边增加一层最终性。Crosslink 仍是一项提案。它需要一项 ZIP，并获得社区和币持有者的强力支持，才能成为网络升级的一部分。

## 常见误区

- **"Equihash 是哈希函数。"**它是一种工作量证明谜题。它使用 BLAKE2b 构建列表，最终的难度检查则使用 SHA-256d。
- **"Equihash 不能用 ASIC 挖矿。"**可以。自 2018 年以来，Equihash ASIC 一直有售。
- **"RAM 越多，算力越高。"**只有在达到求解器所需的内存量之前才是如此。超过后，额外内存主要让你能够运行更多求解器实例。
- **"Sol/s 和 H/s 一样。"**不是。Sol/s 统计的是 Equihash 解答，每次求解器运行能找到约 2 个。
- **"NU7 更改了挖矿算法。"**没有。难度调整降低了每个区块所需的工作量，以实现 25 秒的区块间隔，但矿工解答的仍是同一个谜题。
- **"Crosslink 将取代矿工。"**其设计者并不这么认为。它是在工作量证明之上增加最终性。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| Proof of work (PoW) | 一种解答成本高、验证成本低的谜题，用于决定谁来添加下一个区块 |
| Equihash | Zcash 使用的内存困难型工作量证明，参数为 n = 200 和 k = 9 |
| Generalized birthday problem | 找出列表中的若干字符串，使它们的异或结果为零；Equihash 即基于这一数学问题构建 |
| Wagner's algorithm | 逐轮解答广义生日问题的方法 |
| Algorithm binding | 额外的 Equihash 规则，只接受符合逐轮方法输出形式的解答 |
| Nonce | 矿工在每次尝试之间更改的 32 字节区块头字段 |
| Target | 区块头哈希不得超过的数值；目标值越低，难度越高 |
| `nBits` | 存储在每个区块头中的目标值紧凑编码 |
| Block target spacing | 难度所设定的区块平均间隔：自 NU7 起为 25 秒 |
| Sol/s | 每秒解答数，是 Equihash 算力的计量单位 |
| Stratum | Pool 和矿工用于共享工作的协议（[ZIP 301](https://zips.z.cash/zip-0301)） |
| ASIC | 为单一任务设计的芯片，在此用于解答 Equihash |

## 常见问题

**Zcash 曾更改过工作量证明吗？**没有。自启动以来，参数一直是 n = 200 和 k = 9。Blossom 和 NU7 改变了区块的生成频率，没有改变谜题。

**为什么 Zcash 区块头比 Bitcoin 的大得多？**主要是因为 1,344 字节的 Equihash 解答，以及使用了 32 字节而非 4 字节的随机数。

**为什么有时几乎没有工作量就能找到 Testnet 区块？**如果 Testnet 区块时间比前一个区块晚 450 秒以上，网络就接受最低难度区块。Mainnet 则不会。

**我能用显卡挖 Zcash 吗？**你可以运行 GPU 求解器，但要在同一网络上与 ASIC 竞争。请阅读 [Zcash挖矿指南](/using-zcash/zcash-mining-guide)，并先检查盈利能力。

**Equihash 会影响我的隐私吗？**不会。工作量证明保障区块生成的安全。交易会透露什么信息，取决于它使用的屏蔽池和地址类型；请参阅[谁能看到你的 Zcash 支付](/start-here/who-can-see-your-zcash-payment)。 (Zcash payment)

## 检验理解

1. Zcash Equihash 解答包含多少个列表位置？为什么需要 1,344 字节？
2. 区块的工作量证明必须通过哪两项检查？
3. 为什么 NU7 将平均窗口从 17 个区块提高到 102 个区块？
4. 2018 年 6 月的社区小组对抗 ASIC 做出了什么决定？

答案：(1) 512 个位置，每个位置 21 位；512 × 21 位 = 1,344 字节；(2) 解答必须是有效的 Equihash 解答，且整个区块头的 SHA-256d 哈希必须小于或等于目标值；(3) 为了在 25 秒区块间隔下，将难度平滑调整到实际时间 2,550 秒的范围内，从而避免难度操纵变得更容易，并减少区块时间波动；(4) 小组以 45 票对 19 票反对优先考虑抗 ASIC，Zcash 保留了 Equihash。

### 资源

[Equihash：基于广义生日问题的非对称工作量证明（NDSS 2016）](https://www.ndss-symposium.org/wp-content/uploads/2017/09/equihash-asymmetric-proof-of-work-based-generalized-birthday-problem.pdf)，完整版本见 [密码学电子印刷档案](https://eprint.iacr.org/2015/946)

[Zcash 协议规范，第 7.6 和 7.7 节](https://zips.z.cash/protocol/protocol.pdf)

[ZIP 301：Zcash Stratum 协议](https://zips.z.cash/zip-0301)

[ZIP 208：缩短区块目标间隔](https://zips.z.cash/zip-0208)

[ZIP 218：25 秒区块目标间隔](https://zips.z.cash/zip-0218)

[新 Alpha 版本：Equihash 与创始人奖励（2016 年 4 月）](https://zodl.com/new-alpha-release-equihash-and-founders-reward/)

[为什么是 Equihash？（2016 年 4 月）](https://zodl.com/why-equihash/)

[Zcash 使用 Equihash 工作量证明方案的分析（Openwall，2016 年 11 月）](https://www.openwall.com/articles/Zcash-Equihash-Analysis)

[开源矿工挑战获胜者公布（2016 年 12 月）](https://zodl.com/open-source-miner-winners/)

[关于 Equihash 安全性的一点说明（2017 年）](https://doi.org/10.1145/3140649.3140652)

[Bitmain 最新的加密货币 ASIC 可挖 Zcash（CoinDesk，2018 年 5 月）](https://www.coindesk.com/markets/2018/05/03/bitmains-latest-crypto-asic-can-mine-zcash)

[Zcash Foundation 在 Zcash 抗 ASIC 争论中的作用（2018 年 5 月，存档）](https://web.archive.org/web/20180624193812/https://z.cash.foundation/blog/statement-on-asics/)

[Zcash 公司关于 ASIC 的声明（2018 年 5 月）](https://zodl.com/zcash-company-statement-on-asics/)

[Zcash 投票反对抗 ASIC 对大型矿工有利（CoinDesk，2018 年 6 月）](https://www.coindesk.com/tech/2018/06/28/zcash-votes-against-asic-resistance-in-boon-for-big-miners/)

[Crosslink 常见问题（Shielded Labs）](https://shieldedlabs.net/crosslink-faq/)

## 相关页面

| 页面 | 相关原因 |
|---|---|
| [Zcash挖矿指南](/using-zcash/zcash-mining-guide) | 如何将挖矿硬件连接到 pool |
| [Zcash挖矿 Pool](/using-zcash/zcash-mining-pools) | 接受 Equihash 矿工的 pool |
| [NU7](./NU7.md) | 将区块间隔调整到 25 秒的升级 |
| [Blossom](./Blossom.md) | 将区块间隔从 150 秒调整到 75 秒的升级 |
| [25 秒区块实际带来的变化](/research/what-25-second-blocks-actually-change) | NU7 之后的难度窗口和过时区块 |
| [Crosslink协议](./Crosslink_Protocol.md) | 将与工作量证明并行运行的拟议最终性层 |
| [哈希函数](/zero-to-zero-knowledge/hash-functions) | 支撑 Zcash 的 BLAKE2b、SHA-256 和其他哈希函数 |

---
