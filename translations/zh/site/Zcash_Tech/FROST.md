<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST

FROST 让一组人共享对一个密钥的控制权。每个人持有一部分，达到设定数量的人（例如 5 人中的任意 3 人）必须合作才能签名。结果是一个单一的普通签名（signature），因此观察网络的人无法分辨是否有多人参与。

## 概览

| | |
|---|---|
| **全称** | 灵活轮次优化的 Schnorr 阈值签名 |
| **创建者** | Chelsea Komlo（滑铁卢大学，Zcash Foundation）和 Ian Goldberg（滑铁卢大学） |
| **它是什么** | 一种阈值签名和分布式密钥生成（DKG）协议 |
| **轮次** | 两轮签名，或带预处理阶段的单轮签名 |
| **输出** | 一个 Schnorr 签名，因此一笔交易（transaction）看起来与普通交易无异 |
| **标准** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)，2024 年 6 月 |
| **在 Zcash 中** | 共享屏蔽（shielded）ZEC 的花费权限，用于托管（custody）、第三方保管（escrow）、非托管服务以及 Zcash 屏蔽资产（ZSA） |

## 背景：Schnorr 签名

Schnorr 数字签名是一组三个算法：`KeyGen`、`Sign` 和 `Verify`。在这里，它们的关键优势在于：当多个密钥对同一消息签名时，这些签名可以合并为一个。这可以大幅缩小多重签名支付（payment）和其他多方交易。

## FROST 增加了什么

FROST 是 Schnorr 方案的阈值版本。在阈值设定下，达到设定数量的签名者（每人持有共同私钥的一个份额）必须合作才能签名。合作会消耗网络轮次，当份额存放在性能有限的设备上或网络不可靠时，这会造成问题。FROST 降低了这一成本：

- **轮次少。** 它以 2 轮协议运行，或在预处理阶段之后以单轮签名运行。
- **并行签名。** 由于采用了一种同时可抵御伪造攻击的技术，无限数量的签名操作可以安全地同时进行。
- **不当行为处理。** 当参与者行为不当时，协议可以中止，该参与者会被识别出来并被排除在未来的操作之外。
- **经验证的安全性。** [该论文](https://eprint.iacr.org/2020/852.pdf#page=16) 证明了其在选择消息攻击下的安全性，前提是离散对数问题难以求解，且对手控制的参与者数量少于阈值。

视频：[什么是阈值签名？Chelsea Komlo 在 Zcon3](https://youtu.be/cAfTTfblzoU?t=110)。

## 工作原理

1. **密钥生成。** *n* 个参与者运行分布式密钥生成（DKG）协议，创建一个共同的验证密钥。每个参与者最终获得一份私密密钥份额和一份公开验证密钥份额。
2. **签名。** *n* 个参与者中的任意 *t* 个随后运行阈值签名协议，共同生成一个有效的 Schnorr 签名。

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## 一个类比

FROST 就像保险箱，只有足够数量的授权钥匙持有者一起转动钥匙时才能打开。并不需要每一位钥匙持有者，只需达到设定数量，例如 5 人中的任意 3 人。一旦打开，外部观察者无法分辨哪些钥匙持有者到场，也无法分辨是否有多人参与。同样地，一个群体可以共同授权一笔 Zcash 交易，而网络只看到一个看似普通的签名。

## 深入探讨

### 密钥生成（DKG）

此阶段创建长期使用的密钥份额和一个联合验证密钥，由 *n* 个参与者运行。

- FROST 建立在 Pedersen 的 DKG（GJKR03）之上，后者使用 Shamir 的秘密共享和 Feldman 可验证秘密共享作为子程序。
- 每个参与者还会发送关于自己秘密的零知识（zero-knowledge）证明（proof），这本身就是一个 Schnorr 签名。当 *t* ≥ *n*/2 时，这可防止流氓密钥攻击。
- 最终会生成一个联合验证密钥 `vk`。每个参与者 Pᵢ 持有一个长期使用的秘密份额 `(i, skᵢ)` 和一个验证密钥份额 `vkᵢ = skᵢ·G`。其他人使用 `vkᵢ` 来检查 Pᵢ 的签名份额，外部各方使用 `vk` 来验证来自该群体的签名。

### 阈值签名

此阶段使用加法秘密共享和份额转换，在无需额外交互的情况下生成每个签名的 nonce。它还使用绑定技术来阻止已知的伪造攻击，同时不限制并发性。

**预处理（一次，可在多个签名中重复使用）。** 每个参与者准备固定数量的椭圆曲线（EC）点对以供后续使用。

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**签名第 1 轮。** 每个参与者 Pᵢ 生成一个私密 nonce 对 `(dᵢ, eᵢ)` 以及匹配的 EC 点 `(Dᵢ, Eᵢ)`，然后将这些点广播给所有人，并存储它收到的对。

**签名第 2 轮。** 这是 *n* 个参与者中的 *t* 个合作创建签名的操作。其核心技术是 *t*-out-of-*t* 加法秘密共享，这可以防止伪造，因为攻击者无法跨不同的签名操作合并签名份额，也无法重新排列签名者或已发布的点。

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

在计算出挑战值 `c` 后，每个参与者根据其一次性 nonce 和长期份额（群体密钥的一个 *t*−1 次 Shamir 份额）计算出响应 `zᵢ`，并广播 `zᵢ`。

阅读 [完整论文](https://eprint.iacr.org/2020/852.pdf)。

## FROST 在更广泛的生态系统中

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** 为其阈值签名系统构建了自己的版本。它去掉了签名聚合者的角色，因此每个参与者都会验证其他人的工作，并用第三个签名轮次取代一次性预处理阶段。
- **[ROAST](https://eprint.iacr.org/2022/550.pdf)（Blockstream）** 是 FROST 等阈值方案的封装，为 [Liquid 侧链](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/) 提出。它保证诚实的签名者法定人数始终能够获得有效的签名，即使存在破坏性签名者和极高的网络延迟。
- **IETF。** 两轮变体于 2024 年 6 月作为 [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) 发布，此前经过了 IRTF Crypto Forum Research Group 的审查。这使它成为一个可供软件、硬件设备和服务实现的标准化方案。

## 这对 Zcash 意味着什么

FROST 使身处不同地点的多方能够共同控制屏蔽 ZEC 的花费权限。没有任何单一个人持有完整密钥，交易看起来与任何其他屏蔽交易无异。这保持了对支付追踪的强大抵御能力，并限制了可用于分析的 blockchain 数据。

它支持第三方保管服务提供商、DAO 和团队金库（treasury）、托管方以及其他非托管服务。它也非常适合管理与 Zcash 屏蔽资产（ZSA）相关的花费和发行权限。

关于何时使用它、其中的权衡以及哪些工具（tools）支持它，请阅读 [FROST 与阈值托管](/zcash-tech/frost-threshold-custody)。如需实操演练，请参阅 [Zkool 多重签名](/guides/zkool-multisig) 和 [YWallet FROST 演示](/guides/ywallet-frost-demo) 指南。

## 常见错误

- **将 FROST 与传统链上（on-chain）多重签名混淆**。传统多重签名可能会在链上暴露多个签名者或多重签名。FROST 生成单个聚合的 Schnorr 签名，因此交易与单签名交易无法区分。
- **假定少于阈值的人数也能签名**。只有达到阈值数量（t-out-of-n）的参与者共同行动才能生成有效签名；任何更小的群体都不行。
- **假定 FROST 能隐藏链下的一切**。FROST 保护链上签名，但签名者之间的协调仍在链下进行，并且需要自己的隐私（privacy）和安全控制。

## 相关页面

- [FROST 与阈值托管](/zcash-tech/frost-threshold-custody)：何时使用它以及哪些工具支持它。
- [Halo](/zcash-tech/halo)：用于 Zcash 的 Orchard pool 的无信任递归证明系统。
- [Viewing Keys](/zcash-tech/viewing-keys)：屏蔽交易的选择性披露（selective disclosure）。
- [Zcash 屏蔽资产](/zcash-tech/zcash-shielded-assets)：FROST 在其中帮助管理花费和发行权限。
- [Zcash 钱包（wallet）同步](/zcash-tech/zcash-wallet-syncing)：Zcash 隐私基础设施的另一个核心部分。

## 延伸学习

- [Coinbase：阈值签名](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir 秘密共享：讲解与示例](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [关于 Schnorr 数字签名的短视频](https://youtu.be/r9hJiDrtukI?t=19)
