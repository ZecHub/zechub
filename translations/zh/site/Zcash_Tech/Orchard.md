<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Orchard.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Orchard

> Orchard 是 NU5 在区块 1,687,104（2022 年 5 月 31 日 UTC）引入的屏蔽支付协议。Orchard pool 是 Zcash 的主要屏蔽池，直到 NU6.3（Ironwood）于 2026 年 7 月 28 日将其改为仅可花费。

你将了解：Orchard交易如何构成、与 Sapling 相比有哪些变化，以及为什么“Orchard”现在既指仍在使用的协议，也指资金只能转出的 pool。

Orchard是Zcash的第 3 个屏蔽协议，继[Sprout](../zcash-tech/sprout)和[Sapling](../zcash-tech/sapling)之后。它定义于[ZIP 224](https://zips.z.cash/zip-0224)中，并在[Zcash协议规范](https://zips.z.cash/protocol/protocol.pdf)中作了完整说明。它随[NU5](../zcash-tech/nu5)一同激活，同时启用了第 5 版交易格式（[ZIP 225](https://zips.z.cash/zip-0225)）和统一地址（[ZIP 316](https://zips.z.cash/zip-0316)）。ZIP 224 将其原始作者归功于 Ying Tong Lai，并列 Daira-Emma Hopwood、Jack Grigg、Sean Bowe和 Kris Nuttycombe 为其维护者。其参考实现是[`orchard`](https://github.com/zcash/orchard) Rust crate，其证明使用[Halo](../zcash-tech/halo) 2 生成。

为什么这很重要。ZIP 224 给出了 Zcash 需要新屏蔽协议的两个原因。Sprout 和 Sapling 证明依赖可信设置仪式生成的参数，任何知晓这些参数背后秘密的人都能伪造证明和 ZEC。这两种协议也都无法使用已知的高效递归证明构造方法，而 Zcash 希望在之后用这种方法扩容。Orchard 两个问题都解决了：Halo 2 无需可信设置，Orchard 的曲线经过选择，可在未来升级中实现递归。除此之外，Orchard交易暴露的自身结构信息比 Sapling 交易少。Orchard pool 不再接受新存款，但协议仍在运行：[Ironwood](../zcash-tech/ironwood) pool 使用经过修正的电路运行该协议。

## 简要说明

- Orchard 随 NU5 在区块 1,687,104（2022 年 5 月 31 日 UTC）激活。ZIP 224 列出了相对于 Sapling 的变化。
- Orchard交易包含一组**操作**。每个操作花费一个 note 并创建一个 note，任意一端都可以是零价值的虚拟项。一份 Halo 2 证明覆盖整个操作组。
- 它用 Halo 2 和 Pallas/Vesta 曲线循环取代了 Sapling 的 Groth16 证明及 BLS12-381/Jubjub 曲线，因此无需可信设置。
- 没有独立的 Orchard 地址。Orchard 接收方位于统一地址（`u1…`）之中。
- 自 NU6.3（2026 年 7 月 28 日）起，Orchard pool 仅可花费。Orchard 协议继续在 Ironwood pool 中运行，当前的钱包向 Orchard 接收方付款时，会将资金转入 Ironwood。

## 形象类比

Sapling交易就像一家邮局，有两个柜台，一个收寄包裹，一个接收包裹。没人能看到包裹里面，但排队的人都能数出有多少人用了每个柜台。Orchard 将柜台换成一排一模一样的小隔间。在每个隔间里，你交出一个密封包裹，再拿走一个，有些包裹是故意留空的。从外面看，只能数出隔间数量，却无法判断有多少包裹是真的。

## 协议与 pool

自 NU6.3 起，ZIP 使用同一个名称指代两种不同的东西（[ZIP 229](https://zips.z.cash/zip-0229)）：

| 术语 | 含义 |
|---|---|
| Orchard protocol | 密码学设计：Pallas 和 Vesta 曲线、Sinsemilla 哈希、Action 电路，以及 note、note commitment、nullifier、密钥和 note 加密的工作方式 |
| Orchard pool | NU5 创建的价值 pool，拥有自己的 note commitment 树、锚点和链上价值 pool 余额。自 NU6.3 起仅可花费 |
| Ironwood pool | Orchard 协议的第二个 pool，由 NU6.3 创建，拥有自己的树和余额 |

本页介绍该协议。有关 pool 的状态以及迁移到 Ironwood 的情况，请参阅 [Ironwood](../zcash-tech/ironwood) 和 [屏蔽池](../using-zcash/shielded-pools)。

## Orchard 的工作方式

Orchard交易由**操作描述**构成。每个操作将一个花费与一个输出配对：它消耗一个 note 并创建一个 note。任意一半都可以是虚拟项，即仅用于占位的零价值 note。一笔交易中的所有操作共同构成其 Orchard 操作组。

Sapling 的工作方式不同。它有独立的 Spend 和 Output 描述，因此任何人都能数出一笔交易中的花费和输出数量。[Orchard 设计说明](https://zcash.github.io/orchard/design/actions.html)解释了其中的权衡。Sprout 的 JoinSplits 隐藏了交易部分结构，但体积庞大。Sapling 将二者拆分后，大幅降低了创建输出的成本，但暴露了交易结构，因此其交易构造器会将交易填充到至少 1 个花费和 2 个输出。操作重新实现了隐藏结构的特性，同时仍通过 Sapling 风格的价值 commitment 来平衡价值。钱包会用虚拟项填充未使用的一半，也可以添加完整的虚拟操作，因此操作数量不会泄露一笔交易中实际花费和输出的数量。

一个 Orchard 操作组包含**一份覆盖组内所有操作的 Halo 2 证明**，节点会使用 Orchard 验证密钥检查该证明。除其他内容外，该证明还表明每个被花费的真实 note 都在 note commitment 树中。用于证明这一点的 Merkle 路径是证明的私有输入，不会公开。一个操作组中的所有操作都使用同一个**锚点**，即较早区块中的 Orchard note commitment 树的根。

每个操作都会将以下字段写入链上（[ZIP 225](https://zips.z.cash/zip-0225)）：

| 字段 | 大小 | 用途 |
|---|---|---|
| Value commitment (`cv`) | 32 字节 | commitment 表示被花费 note 的价值减去新 note 的价值，因此操作组可在不公开金额的情况下保持平衡 |
| Nullifier (`nf`) | 32 字节 | 将被花费的 note 标记为已使用，但不显示它具体是哪一个 |
| Randomized verification key (`rk`) | 32 字节 | 用于验证该操作的花费授权签名的密钥 |
| Note commitment (`cmx`) | 32 字节 | 对新 note 的 commitment，并将其添加到 note commitment 树 |
| Ephemeral key | 32 字节 | 用于加密新 note 的一次性 Pallas 公钥 |
| Note ciphertext (`encCiphertext`) | 580 字节 | 加密后的新 note 及其备忘录字段，接收方可解密 |
| Outgoing ciphertext (`outCiphertext`) | 80 字节 | 发送方可用自己的 [发出 viewing key](../zcash-tech/outgoing-view-keys)，之后解密自己发送的内容 |

除操作之外，操作组还包含一个标志字节，用于为整个操作组启用或禁用花费和输出；移入或移出 pool 的净价值（`valueBalanceOrchard`）；锚点；证明；每个操作各一份 64 字节的花费授权签名；以及一份将价值 commitments 与 `valueBalanceOrchard` 绑定的签名。每个操作占 820 字节，证明占 2,720 字节，另加每个操作 2,272 字节。ZIP 225 和协议规范中的 Action Descriptions 一节给出了准确布局。

## 与 Sapling 的变化

ZIP 224 说明 Orchard 紧密沿用了 Sapling 的设计，但有以下差异：

| | Sapling | Orchard |
|---|---|---|
| 证明系统 | Groth16，参数来自多方仪式 | Halo 2，采用 PLONKish 算术化，无需可信设置 |
| 曲线 | BLS12-381，内嵌 Jubjub 曲线 | Pallas 和 Vesta，二者构成一个循环 |
| 交易组成部分 | 独立的 Spend 和 Output 描述 | 操作，每个操作包含一个花费和一个输出 |
| 证明 | 每个花费和每个输出各一份 | 每个操作组一份 |
| Note commitment 和树使用的哈希 | Bowe–Hopwood Pedersen 哈希 | Sinsemilla |
| Nullifier 函数 | BLAKE2s | Poseidon，加上一个曲线点 |
| 签名 | RedJubjub | RedPallas |
| Diversifier | 只有部分 diversifier 能生成有效地址 | 每个 diversifier 都能生成有效地址 |
| 地址格式 | `zs…` Sapling 地址 | 没有独立的地址字符串；Orchard 接收方位于统一地址（`u1…`）之中 |
| ZIP 32 密钥派生 | 硬化和非硬化 | 仅硬化 |

其中有几点需要进一步说明：

- **Pallas 和 Vesta。** 每条曲线上的点数都等于另一条曲线的基域大小，这就构成了一个循环。Pallas 是“应用曲线”，Orchard 的密钥、note 和签名都使用它。Vesta 是“电路曲线”，Halo 2 证明在其上计算。ZIP 224 只使用了这个循环的一半。完整循环，以及 Halo 2 对递归证明的支持，都留待未来升级实现；Orchard 证明不是递归证明。
- **Sinsemilla。** 这是一种专为在 Halo 2 电路中实现低成本运算而设计的哈希。Orchard 用它来生成 note commitment、incoming viewing key 和 note commitment 树。
- **必定成功的群哈希。** Sapling 使用可能失败的哈希派生地址点，因此只有部分 diversifier 能正常工作。Orchard 使用“简化 SWU”方法将哈希映射到曲线上，该方法总能成功，因此每个 diversifier 都能生成有效地址。

## 密钥与地址

Orchard 的密钥树与 Sapling 的非常相似，简化之处列在 ZIP 224 和 [Orchard 关于密钥的设计说明](https://zcash.github.io/orchard/design/keys.html)中：

- 花费密钥会生成**花费授权密钥**（用于签名）、**nullifier 派生密钥**（`nk`）以及一个名为 `rivk` 的随机化因子。**完整 viewing key**由花费验证密钥 `ak`、`nk` 和 `rivk` 组成。
- **接收 viewing key**是对 `ak` 和 `nk` 的 Sinsemilla commitment；**发出 viewing key**则由完整 viewing key 派生，而非与其并列存放。
- Sapling 额外的 nullifier 秘密值 `nsk` 已被移除。它原本是签名方案遭到破解时的后备保护，但设计者指出，Sapling 证明必须在创建交易的同一设备上生成，无法在硬件钱包这类小型设备上生成，因此实际上，`nsk` 的保管安全性与完整 viewing key 大致相同。
- 每个 diversifier 都能生成有效地址，因此一个账户可以按需提供任意多个不可关联的[多样化地址](../zcash-tech/detecting-shielded-payments)。

ZIP 224 没有为单独的 Orchard 地址、接收 viewing key 或完整 viewing key 定义 Bech32 编码。它们只会出现在 ZIP 316 定义的统一编码中，其中 Orchard 接收方的类型码为 `0x03`。Orchard 花费密钥是个例外，它们各自有 Bech32m 编码。要了解统一地址的各个部分如何组合，请参阅[统一 Zcash 地址图解](../guides/visualizing-zcash-addresses)。

[ZIP 32](https://zips.z.cash/zip-0032)仅通过 hardened 步骤从种子派生Orchard密钥，路径为`m_Orchard / 32' / coin_type' / account'`。币种类型采用在 SLIP 44 中注册的类型；Zcash对应 133，所有测试网均使用 1。ZIP 32 还为每个账户定义一个内部密钥，因此找零会发送到钱包从不提供的地址。

## Note、Nullifier 与 Commitment 树

Orchard note 记录了接收方地址、价值、一个名为 rho 的值、一些随机数，以及用于其 commitment 的随机数。与 Sapling 在 [ZIP 212](https://zips.z.cash/zip-0212) 之后的 note 一样，这些随机数由一个随机种子派生。

Rho 被设为同一操作中所花费 note 的 nullifier。Nullifier 不会重复，因此每个新 note 都会获得唯一的 rho。之所以可行，是因为每个输出都与一个花费配对，即便该花费是虚拟项也是如此。[Orchard 关于 nullifier 的设计说明](https://zcash.github.io/orchard/design/nullifiers.html)将抵御使不可花费 note 被接受的攻击列为设计目标之一。

Nullifier 使用 Poseidon 哈希和一个固定曲线点，由 `nk`、rho、note 的随机数及其 commitment 计算得出。没有 `nk`，任何人都无法将 nullifier 与它所花费的 note 关联起来。由于 `nk` 属于完整 viewing key，但不属于接收 viewing key，接收 viewing key 可以看到支付到账，却无法判断这些支付何时被花费。

Orchard 保留了 Sapling 的树形结构：一棵固定深度为 32 的全局 note commitment 树，按区块顺序追加 commitments。有效锚点是区块边界处的树根。区别在于，该树使用 Sinsemilla 进行哈希（[Orchard 关于 commitment 树的设计说明](https://zcash.github.io/orchard/design/commitment-tree.html)）。

## pool 边缘的 turnstile

价值只能通过 `valueBalanceOrchard` 字段流入或流出 Orchard pool。再加上共识规则：任何 pool 的余额都不得为负（[ZIP 209](https://zips.z.cash/zip-0209)），这就形成了一个 turnstile。ZIP 224 说明了其效果：Orchard 中的伪造漏洞会被限制在 Orchard pool 内，而较早 pool 中的伪造漏洞无法让 Orchard 膨胀。代价是，从 Orchard 向任何非 Orchard 的地方发送价值时，金额会显示在链上；ZIP 224 要求钱包向用户明确说明这一点。关于如何核查 pool 余额，请参阅 [The turnstile](../zcash-tech/the-turnstile)。

## 现今的 Orchard

Orchard 电路于 2026 年 6 月由 [NU6.2](../zcash-tech/nu6-2) 修正（[ZIP 257](https://zips.z.cash/zip-0257)）。在 NU6.3 中，2026 年 7 月 28 日的区块 3,428,143 起，Orchard pool 变为仅可花费（[ZIP 258](https://zips.z.cash/zip-0258)、[ZIP 2006](https://zips.z.cash/zip-2006)）：

- 任何交易都无法增加 Orchard pool 的余额。
- 每个 Orchard-pool 操作都必须将其输出发送给与所花费 note 相同的接收方。你可以移动或重新平衡自己的资金，但不能在 pool 内向其他人支付。
- Coinbase 交易不能包含 Orchard-pool 操作。

[Ironwood](../zcash-tech/ironwood) pool 使用采用修正后电路的 Orchard 协议、版本 6 交易以及可通过量子计算恢复的 note（[ZIP 2005](https://zips.z.cash/zip-2005)）。统一地址仍然可用：接收方属于 Orchard 协议，而不属于某个 pool；同一个 incoming viewing key 可以在两个 pool 中找到 note。支持 NU6.3 的钱包会将发给 Orchard 接收方的任何支付发送到 Ironwood pool（[ZIP 326](https://zips.z.cash/zip-0326)）。

没有公开证据表明有人利用电路漏洞创建了 ZEC，但无法从 Orchard pool 内部证明这一点。因此，Orchard 价值现在会通过 [the turnstile](../zcash-tech/the-turnstile) 流出，并在此统计总额。

## Orchard 不会做什么

- **递归。** Halo 2 和 Pallas/Vesta 曲线循环支持递归证明，但 Orchard 并未使用它们。ZIP 224 有意将递归留待以后处理，而没有在一次升级中部署完整的扩容设计。
- **其他资产。** [Zcash Shielded Assets](../zcash-tech/zcash-shielded-assets) 被规定为 OrchardZSA，即 Orchard 协议的扩展（[ZIP 226](https://zips.z.cash/zip-0226) 和 ZIP 227）；其 note 还会存储资产基准。两个 ZIP 仍是草案，普通 Orchard note 只携带 ZEC。
- **隐藏 pool 之间的转移。** 如上所述，将价值从 Orchard 转入 Ironwood、Sapling 或透明地址时，金额会显示出来。

## 常见误解

- **"Orchard 已经消失了。"** Orchard pool 只能花费，但 Orchard 协议仍在 Ironwood pool 中运行。
- **"每个操作都有自己的证明。"** 一个 Halo 2 证明涵盖整个组合。
- **"4 个操作就意味着 4 笔支付。"** 组合会用虚拟花费和输出填充，因此数量不能说明其中有多少是真实操作。
- **"Orchard 有自己的地址格式。"** 并没有。Orchard 接收方只会出现在统一地址中。
- **"没有可信设置就不会有漏洞。"** Halo 2 消除了仪式，但证明的可靠性取决于其背后的电路。2026 年的漏洞出在 Orchard 电路的实现中。
- **"向我的旧统一地址付款会把资金转入已关闭的 pool。"** 当前的钱包会将发给 Orchard 接收方的支付发送到 Ironwood pool。

## 术语表

| 术语 | 通俗含义 |
|---|---|
| Action | 将一次花费和一个输出作为一个单位处理；任一方都可以是虚拟项 |
| Bundle | 一笔交易中的所有 Orchard 操作，共用一个证明和一个绑定签名 |
| Dummy note | 零价值 note，用于填充一个操作的一半，使交易的真实结构保持隐藏 |
| Nullifier | 花费 note 时发布的唯一标签，用于防止同一个 note 被花费两次 |
| Anchor | 组合的证明所引用的 note commitment 树根 |
| Pallas and Vesta | Orchard 背后的一对曲线：Pallas 用于密钥和 note，Vesta 用于证明 |
| Sinsemilla | 一种在 Halo 2 电路中计算成本较低的哈希函数 |
| Spend-only | 资金可以流出但不能流入的 pool |

## 常见问题

人们仍然可以向我的统一地址付款吗？可以。接收方属于 Orchard 协议，因此支持 NU6.3 的钱包会将发给你的 Orchard 接收方的支付发送到 Ironwood pool，而你的钱包会用同一个 incoming viewing key 找到它。请保持钱包为最新版本。

资金离开 Orchard 时会影响隐私吗？每笔从 Orchard 转出的资金，无论去向何处，金额都会显示在链上。turnstile 统计的就是这个公开金额。遵循 [ZIP 318](https://zips.z.cash/zip-0318) 的钱包会将迁移拆分为固定面额的 note，并在一段时间内通过多笔独立交易发送，因此更难发现整个余额。发送方和接收方仍然是隐藏的。请参阅 [The turnstile](../zcash-tech/the-turnstile) 和 [Viewing Keys](../zcash-tech/viewing-keys)。

为什么 Orchard 不需要可信设置？Sapling 使用的 Groth16 需要结构化参考字符串：一组内部包含隐藏秘密的参数，必须通过仪式销毁该秘密。Halo 2 不使用这种字符串，因此不存在这样的秘密。

Orchard 和 Halo 2 是一回事吗？不是。Orchard 是屏蔽协议，定义了 note、密钥、地址以及花费它们的规则。Halo 2 是 Orchard 用来证明交易遵循这些规则的证明系统。

Orchard 取代了 Sapling 吗？并没有完全取代。Sapling 是一个独立的 pool，仍然可用，也仍然接受资金。ZIP 224 要求钱包将用户的资金转入 Orchard；从 NU6.3 起，这一用途由 Ironwood 承担。

## 测试一下你的理解

区块浏览器显示一笔交易，其 Orchard 组合包含 4 个操作。发送方支付给了 4 个人吗？

<details>
<summary>答案</summary>

不一定。每个操作都会将一次可能是虚拟项的花费与一个可能是虚拟项的输出配对，而且钱包会用虚拟 note 填充组合。4 个操作可能只对应一笔支付和找零，其余部分用于填充。一个 Halo 2 证明涵盖全部 4 个操作，金额和接收方仍然是加密的。
</details>

### 资源

- [ZIP 224：Orchard 屏蔽协议](https://zips.z.cash/zip-0224)
- [ZIP 225：版本 5 交易格式](https://zips.z.cash/zip-0225)
- [ZIP 316：统一地址和统一 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 32：屏蔽分层确定性钱包](https://zips.z.cash/zip-0032)
- [ZIP 229：版本 6 交易格式](https://zips.z.cash/zip-0229)，其中定义了"Orchard 协议"、"Orchard pool"和"Ironwood pool"
- [ZIP 2006：限制向 Orchard pool 转账](https://zips.z.cash/zip-2006)
- [ZIP 326：NU6.3 对钱包的影响](https://zips.z.cash/zip-0326)
- [Zcash 协议规范](https://zips.z.cash/protocol/protocol.pdf)
- [The Orchard Book（设计说明）](https://zcash.github.io/orchard/)
- [The Halo 2 Book](https://zcash.github.io/halo2/)

### 另请参阅

- [屏蔽池](../using-zcash/shielded-pools)
- [NU5](../zcash-tech/nu5)
- [Halo](../zcash-tech/halo)
- [Sapling](../zcash-tech/sapling)
- [NU6.2](../zcash-tech/nu6-2)
- [Ironwood](../zcash-tech/ironwood)
- [The turnstile](../zcash-tech/the-turnstile)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [可视化 Zcash 地址](../guides/visualizing-zcash-addresses)

---

## 相关页面

- [Sapling](./Sapling.md) — 屏蔽协议 Orchard 以此为蓝本
- [NU5](./NU5.md) — 激活 Orchard 的升级
- [Halo](./Halo.md) — Orchard 证明背后的证明系统
- [Ironwood](./Ironwood.md) — 现在运行 Orchard 协议的 pool
- [检测屏蔽支付](./Detecting_Shielded_Payments.md) — 实际应用中的试验性解密和多样化地址
