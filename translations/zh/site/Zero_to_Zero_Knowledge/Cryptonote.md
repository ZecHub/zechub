# Zero to Zero Knowledge：CryptoNote 协议

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

CryptoNote 是一种用于私密数字现金的协议。它会隐藏付款[payment]的发送者和接收者，并在后续版本中隐藏发送的金额。它是 Monero 及其他几种隐私币背后的设计，与 Zcash 实现隐私的方式有所不同。本页介绍其主要理念，并比较它们之间的差异。

## 背景

CryptoNote 白皮书于 2013 年以化名 "Nicolas van Saberhagen" 发布。Bytecoin 是第一个基于该协议推出的加密货币。Monero（XMR）是基于该协议构建的最知名项目；Aeon 等项目也曾使用该协议。

## CryptoNote 提供了什么

| 特性 | 功能 |
|---|---|
| 不可追踪、不可关联的交易[transaction] | 环签名[ring signature]隐藏发送者；一次性隐匿地址隐藏接收者 |
| 公平的工作量证明[proof of work] | 一种内存密集型挖矿[mining]算法，旨在让 CPU 和 GPU 能与 ASIC 竞争 |
| 动态发行 | 区块奖励逐渐减少，而不是分阶段减半[halving] |

## 隐藏发送者：环签名

环签名可以证明一笔交易由一组密钥中的某个成员签署，但不会透露具体是哪一个。你进行支出时，真实输出会与从 blockchain 中取出的多个诱饵输出混合。观察者可以看到整个环，但无法判断哪个成员是真实的。

有两个细节很重要：

- **密钥图像。** 每个已花费输出都会生成唯一的密钥图像。网络会拒绝重复的密钥图像，从而在不识别支出者的情况下防止双重支付。
- **环大小。** 诱饵的数量是一个协议参数。环越大，可能的发送者范围就越大，但每笔交易也会更大。Monero 使用固定大小为 16 的环：真实输出和 15 个诱饵。

## 隐藏金额：Ring CT

原始协议隐藏了发送者，却将金额公开，因此诱饵必须具有相同的金额。环形机密交易（Ring CT）弥补了这一缺陷：

- 金额会被替换为 **Pedersen commitment**。commitment 会隐藏数值，但可以进行加法和比较，因此网络能够检查输入是否等于输出。
- **范围证明**可以证明每个已 commitment 的金额都处于有效范围内，因此没人能通过 commitment 一个负数来创造价值。Monero 使用 Bulletproofs+ 范围证明。
- **隐匿地址**会为接收者的每笔支付生成一个全新的一次性地址，因此输出无法与公开地址关联。

## 公平的工作量证明

CryptoNote 最初的挖矿算法 CryptoNight 是一种内存密集型算法：它会用伪随机数据填满一块大型暂存区，对其执行大量读写操作，然后对结果进行哈希。其目标是缩小专用 ASIC 硬件的优势。实际上，CryptoNight 的 ASIC 后来问世，而 Monero 此后已改用另一种算法 RandomX（2019 年）。

## 动态发行

Bitcoin 会在固定间隔将区块奖励减半。CryptoNote 则会平缓地降低奖励，从而形成连续的发行曲线，而不是阶梯式变化。Monero 后来增加了**尾部发行**，即每个区块都发放少量固定奖励，并且永久持续，使矿工[miner]始终能获得报酬。Zcash 采用不同的安排：供应量上限固定为 2100 万个 ZEC，并通过减半逐步发行。

## Monero 的发展方向：FCMP++

环签名有一个已知的局限：隐藏集合仅限于环本身，而且取决于诱饵的选择方式。Monero 的路线图将 **FCMP++**（全链成员证明）列为正在进行的工作。它将用零知识证明替代环签名，证明某个已花费输出是链上所有输出之一，从而使 Monero 的设计更接近 Zcash 已采用的屏蔽池模型。请关注 [Monero 路线图](https://www.getmonero.org/resources/roadmap/) 了解进展；目前已有测试网络，但在其于主网上激活之前，它还不属于上述协议的一部分。

## 与 Zcash 的比较

| | CryptoNote（Monero） | Zcash 屏蔽池 |
|---|---|---|
| 发送者隐私 | 对一组诱饵使用环签名 | 零知识证明；不使用诱饵 |
| 隐藏集合的大小 | 每笔交易选定一个固定大小的环（16） | 屏蔽池中的每个 note |
| 金额 | 使用 Pedersen commitments 和范围证明隐藏 | 隐藏在屏蔽 note 中 |
| 密码学基础 | 环签名、commitments | zk-SNARKs（Orchard 使用 Halo 2，无需可信设置[trusted setup]） |
| 隐私方式 | 每笔交易默认启用 | 可选：透明[transparent]交易和屏蔽交易并存 |

主要区别在于隐藏集合。在基于环的设计中，隐私取决于诱饵的选择方式和环的大小。在零知识设计中，一笔屏蔽支出在 pool 中的所有 note 之间都无法区分。另一方面，这种设计的取舍在于 zk-SNARKs 是较新且更复杂的密码学技术栈，并且 Zcash 用户必须选择使用屏蔽地址。

## 延伸阅读

- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
- [屏蔽池](/using-zcash/shielded-pools)：了解 Zcash 的 pool 如何运作
- [Monero 技术规格](https://docs.getmonero.org/technical-specs/)：本次比较中 Monero 一方的内容

*根据 ZecHub 在 X 上发布的 Zero to Zero Knowledge 讨论串整理：https://x.com/ZecHub/status/1636473585781948416**
