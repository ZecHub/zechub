<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/zk_SNARKS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# zk-SNARKs

zk-SNARK是一种简短的证明（proof），用于证明某个陈述为真。任何人都能快速验证它，而且它除了证明该陈述成立之外，不会泄露任何信息。Zcash使用这些证明，让网络能够验证一笔屏蔽（shielded）交易（transaction），而无需知道是谁发送、谁接收，或转移了多少金额。

## TL;DR

- **zk-SNARK** 是零知识简洁非交互式知识论证（Zero-Knowledge Succinct Non-Interactive Argument of Knowledge）的缩写。
- 它让你能够证明自己知道某些信息，而不泄露这些信息。"简洁"意味着证明体积小、验证速度快。
- 在Zcash中，证明表明一笔屏蔽交易有效（币确实存在、你有权花费它们，而且金额收支平衡），但不会展示具体细节。
- 每个Zcash pool 都有自己的证明系统。Sprout最初采用BCTV14，而Sapling使用 Groth16；两者都需要可信设置。Orchard使用Halo 2，则不需要可信设置。
- 证明系统仍可能存在漏洞。2026 年，在Orchard电路中发现了一项缺失的约束，之后已修复；自Ironwood（NU6.3）起，Orchard就只能用于花费。

---

## 直观解释 / 类比

### 已解出的数独

假设你声称自己解出了一道非常难的数独。你可以展示填好的格子，但这样检查者就会知道你的解法，并能照着抄。零知识证明就像递给检查者一张简短的收据，让他们相信确实存在一个有效解，同时把数独网格本身隐藏起来。

真实的证明是数学，而不是纸张，但原理相同。Zcash网络就是检查者，而"解答"就是你这笔交易的私有数据。

## Zcash交易中的证明内容

当你发送屏蔽ZEC时，钱包会在你的设备上生成证明，并将它附加到交易中。每个节点都会验证证明，由此确认：

- 你花费的币确实存在于 pool 中，
- 你有权花费这些币，
- 同一笔币没有被重复花费，
- 转入和转出的金额收支平衡。

节点不会获知任何底层细节。证明不是加密（encryption）：支付内容（包括备忘录（memo））会单独加密后发送给接收方。

## 各 pool 使用的证明系统

| Pool | 证明系统 | 可信设置 |
|--|--|--|
| Sprout | 发布时使用BCTV14，之后改用 Groth16 | 是，来自 2016 年的一场仪式 |
| Sapling | Groth16 | 是，来自一场多方仪式 |
| Orchard | Halo 2 | 否 |
| Ironwood | 使用Orchard协议（[ZIP 258](https://zips.z.cash/zip-0258)） | 参见[Ironwood](/zcash-tech/ironwood)页面 |

可信设置会生成必须销毁的秘密随机数。如果有人保留了这些随机数，就能伪造证明，也就是凭空创造币。这不会泄露任何人的私有数据。Halo 2 移除了这一依赖，这也是Orchard以它为基础构建的主要原因。Sprout是一个旧版 pool；有关较早的设计，请参见[Sprout](/zcash-tech/sprout)和[Sapling](/zcash-tech/sapling)。

### 2026 年发生了什么

没有可信设置（trusted setup）并不意味着没有漏洞。2026年5月，研究人员在Orchard电路中发现一项缺失的约束（CVE-2026-54496），理论上可能让不诚实的证明者伪造证明。[NU6.2](/zcash-tech/nu6-2)对此进行了修复，目前没有报告显示存在遭利用的证据。[Ironwood（NU6.3）](/zcash-tech/ironwood)随后将Orchard设为仅可支出。2026年7月，zkSecurity发布了一项[审计，审计对象是修复后的Orchard代码](https://reports.zksecurity.xyz/reports/zcash-orchard/)（orchard 0.14.0 和 halo2_gadgets 0.5.0）；该审计由Tachyon基金会委托进行。报告指出，其调查结果不会影响已部署的Orchard协议的安全性。[Halo](/zcash-tech/halo)页面提供了完整的时间线。

## 常见误解

| 常见说法 | 实际情况 |
|--|--|
| "zk-SNARK会让每笔Zcash交易都具有隐私性。" | 证明保护的是屏蔽交易。交易只要涉及透明地址，相关部分仍会被公开。 |
| "所有Zcash pool 都使用相同的证明。" | Sprout最初使用BCTV14，Sapling使用 Groth16，而Orchard使用Halo 2。 |
| "没有可信设置，系统就不会有漏洞。" | 它只消除了一种风险。2026 年Orchard电路漏洞表明，电路仍可能存在缺陷。 |
| "证明就是隐藏我支付内容的东西。" | 证明展示的是有效性。支付内容由加密和 note 设计隐藏。 |
| "可以逆向零知识证明来恢复数据。" | 零知识证明的设计目的就是不泄露陈述为真以外的任何信息。 |

---

## 深入了解：zk-SNARKs的工作原理

以下章节介绍这些证明背后的理论。使用Zcash并不需要了解这些内容。

### 可以快速验证的证明

证明是一个主张，以及一系列步骤，让任何人都能确认该主张为真。数学就是这样运作的：任何人都可以独立验证三角形内角和为 180 度，而这个人就扮演了验证者的角色。在密码学中，证明者和验证者都是算法。

计算机科学把能够高效验证的证明称为 **NP 证明**。其思路是，某个解确实存在，而证明者将解交给验证者，让对方在多项式时间内进行检查。这类证明系统有两个性质：

- **完备性：**真实的主张有证明，诚实的证明者能够让验证者接受它。
- **可靠性：**虚假的主张没有证明。任何作弊的证明者都无法让验证者相信虚假内容。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-np-proof.svg" alt="A prover sends a witness w for a claim x to a verifier, who runs a check and accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

### 交互与随机性

验证者不一定要查看单个证明，也可以与证明者进行多轮对话。验证者的问题是随机的，因此证明者必须能够正确回答任何可能的问题。结合交互与随机性后，只需进行概率多项式时间运算的验证者，就能验证仅靠单个 NP 证明无法高效证明的主张。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-interactive-proof.svg" alt="A prover and a verifier exchange several rounds of answers and questions, then the verifier accepts or rejects" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

| 陈述类型 | 含义 | 单个 NP 证明 | 交互式证明 |
|--|--|--|--|
| NP | 存在一个解 | 是 | 是 |
| co-NP | 不存在解 | 一般认为不可能 | 是 |
| #P | 计算解的数量 | 一般认为不可能 | 是 |
| PSPACE | 交替陈述 | 一般认为不可能 | 是 |

### 零知识的含义

如果验证者除了知道主张为真之外，无法从交互中获知任何信息，那么这个协议就是零知识。验证者之后能够计算出的内容，在交互之前就已经能够计算出来：这些消息轮次并没有增强他们的能力。

密码学家通过**模拟器**对这一点进行形式化描述。模拟器是一种不知道秘密、却仍能生成看起来像证明者与验证者真实对话记录的算法。如果没有高效算法能够在获得大量样本后以高于猜测的准确率区分真实视图和模拟视图，那么这两个视图就称为**计算不可区分**。换言之，猜中哪一个是真的，概率仍然是 1/2，再加上一个小到无关紧要的数值。

当只有一个验证者时，交互式协议最有用，例如在零知识纳税证明中，验证者就是税务审计员。

### 什么是 SNARK？

**SNARK** 是简洁非交互式知识论证（Succinct Non-Interactive Argument of Knowledge）的缩写：它是一种简短的证明，能证明陈述为真、验证速度快，而且证明者只需向验证者发送一条消息，之后由验证者接受或拒绝。**zk-SNARK**还具备零知识性质，因此证明不会泄露秘密数据。

例如，可以证明"我知道一个消息 m，使得 SHA256(m) 等于某个给定值"，而不泄露 m。

### 从计算到证明

SNARK 首先会将陈述转换成一个**多项式**问题。多项式是由常数、变量和变量指数构成的一系列项之和，例如 3x² + 8x + 17。计算本身会被表示为一个**算术电路**：一个有向无环图，其中每个节点执行加法或乘法，类似于布尔电路通过连线传递比特，不过这里使用的是数字。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/zk-arithmetic-circuit.svg" alt="An arithmetic circuit: inputs a and b feed an addition gate, whose output and input c feed a multiplication gate that outputs c times a plus b" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

在这个例子中，证明者想要让验证者相信，他们知道满足该电路的 a、b 和 c 的取值。

1. **Commitment。**证明者将电路中的所有数值（包括私有值和公开值）放入一个 commitment 中。Commitment 使用输出无法逆向还原的函数来隐藏输入。SHA-256 之类的哈希函数就是 commitment 方案可能使用的一种函数。证明者将 commitment 发送给验证者；验证者无法据此还原原始数值。之后，证明者会展示自己知道每个节点的数值。
2. **非交互性。**Fiat-Shamir变换消除了双方来回通信的过程。证明者运行一个密码学哈希函数，生成验证者原本会发送的随机挑战；该哈希函数充当随机预言机。随后，证明者可以发送一条消息，由验证者进行检查。
3. **通用电路的构件。**任何电路的 SNARK 都需要两个组成部分。*函数 commitment 方案*让证明者能够用一段简短的字符串对多项式进行 commitment，验证者则可以用它来确认该多项式声称的取值。*多项式交互式预言机*允许验证者要求证明者在自己选择的点上公开 commitment，并检查这些 commitment 之间的恒等关系是否成立。

### 设置

设置过程会对电路进行概括并生成公开参数，以帮助验证者。设置过程有 3 种：

| 设置方式 | 工作原理 | 示例 |
|--|--|--|
| 每个电路都进行可信设置 | 每个电路运行一次。秘密随机数（公共参考字符串）必须保密并销毁。如果有人保留了它，不诚实的证明者就能证明虚假陈述。 | [Groth16](https://eprint.iacr.org/2016/260) |
| 可信的通用设置 | 可信设置只需运行一次，之后就可用于预处理多个电路。 | [Sonic](https://www.youtube.com/watch?v=oTRAg6Km1os)、[Marlin](https://www.youtube.com/watch?v=bJDLf8KLdL0)、[PLONK](https://eprint.iacr.org/2019/953) |
| 透明设置（无需可信设置） | 预处理完全不使用秘密随机数。 | [DARK](https://eprint.iacr.org/2019/1229)、[Halo](https://eprint.iacr.org/archive/2019/1021/20200218:011907)、[STARK](https://www.youtube.com/watch?v=wFZ_YIetK1o) |

Groth16 的证明非常短，验证速度也很快，但需要可信设置。透明系统无需可信设置，代价是证明稍长，或证明者运行时间可能更长。

当许多验证者都需要检查同一个证明时，SNARK 就很有用，例如在Zcash这样的 blockchain 上：验证节点不必针对每个证明与证明者进行多轮交互。

## zk-SNARKs如何用于Zcash？

零知识证明能够在不泄露任何信息的情况下，确保协议中的各方诚实行事。Zcash是一个公开的 blockchain，因此每个节点都必须能够检查规则。证明让节点能够检查一笔私密交易是否符合共识规则，而无需获知其他信息。

[视频讲解](https://www.youtube.com/watch?v=Kx4cIkCY2EA)：在这场讲座中，Ariel Gabizon 介绍了Zcashnote commitment 树、盲多项式求值和同态隐藏挑战，以及它们如何在网络上实现。

如需了解更多信息，请阅读[Halo 2 书籍](https://zcash.github.io/halo2/index.html)。

---

## 延伸阅读

- [对Zcash的审计：Orchard（zkSecurity，2026 年 7 月）](https://reports.zksecurity.xyz/reports/zcash-orchard/)
- [零知识参考书目 - a16z Crypto](https://a16zcrypto.com/zero-knowledge-canon/)
- [与 Hanh Huynh Huu 一起了解 zkSNARKs](https://www.youtube.com/watch?v=zXF-BDohZjk)
- [Zcash：Halo 2 和无需可信设置的 SNARK - Dystopia labs 上的Sean Bowe](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [与 Avi Wigderson 探讨零知识证明 - Numberphile](https://youtu.be/5ovdoxnfFVc)
- [交互式零知识证明 - Chainlink 文章](https://blog.chain.link/interactive-zero-knowledge-proofs/)
- [第 1 讲：ZKP 入门与历史 - zklearning.org](https://www.youtube.com/watch?v=uchjTIlPzFo)
- [算术电路简明解释 - Medium](https://medium.com/web3studio/simple-explanations-of-arithmetic-circuits-and-zero-knowledge-proofs-806e59a79785)
- [扩容很无聊，隐私已死：ZK 证明有什么用？](https://www.youtube.com/watch?v=AX7eAzfSB6w)

---

## 相关页面

- [Halo](/zcash-tech/halo) - Orchard背后的证明系统，无需可信设置
- [屏蔽池](/using-zcash/shielded-pools) - 了解这些 pool 如何使用这些证明
- [Ironwood](/zcash-tech/ironwood) - 了解Orchard为何现在只能用于花费
- [Sapling](/zcash-tech/sapling) - Groth16 pool 及其设置仪式
- [Zcash中的后量子安全](/zcash-tech/post-quantum-security) - 了解未来的量子风险与Zcash密码学有何关联
- [Zcash屏蔽资产](/zcash-tech/zcash-shielded-assets) - 基于Orchard协议提出的资产
- [谁能看到你的Zcash Payment？](/start-here/who-can-see-your-zcash-payment) - 了解哪些内容仍然公开，以及屏蔽会隐藏哪些内容
