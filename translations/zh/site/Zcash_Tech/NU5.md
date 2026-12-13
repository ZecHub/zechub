<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

NU5于Zcash主网上线，区块高度为1,687,104（2022年5月31日 UTC）。

> **历史记录。** 本页描述的是 NU5 于 2022 年 5 月 31 日激活时的情况。后续网络升级可能已更改这些规则。如需了解当前状态，请参阅 [网络升级](/start-here/network-upgrades)。

NU5（网络升级 5）是 Zcash 的第六次 [网络升级](../start-here/network-upgrades)，由 [ZIP 252](https://zips.z.cash/zip-0252) 部署。这是一次重大的密码学升级。它引入了 Orchard 屏蔽（shielded）支付协议，该协议基于 Halo 2 证明（proof）系统构建，同时引入了统一地址和新的第 5 版交易（transaction）格式。NU5 随 Electric Coin Company 的 zcashd v5.0.0 版本发布。zcashd 后来已退役；请参阅 [全节点](/zcash-tech/full-nodes)。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块 1,687,104，2022 年 5 月 31 日（UTC） |
| **别称** | 网络升级 5、Zcash 的第六次网络升级 |
| **部署方** | [ZIP 252](https://zips.z.cash/zip-0252)，随 zcashd 5.0.0 发布 |
| **共识（consensus）分支 ID** | c2d6d0b4 |
| **主要变更** | 基于 Halo 2 的 Orchard pool（[ZIP 224](https://zips.z.cash/zip-0224)）、统一地址（[ZIP 316](https://zips.z.cash/zip-0316)）、第 5 版交易（[ZIP 225](https://zips.z.cash/zip-0225)） |
| **可信设置** | Orchard 无需可信设置 |
| **自 Ironwood 起** | Orchard 只能用于支出（NU6.3，2026 年 7 月 28 日） |

## 重要性

屏蔽池的可信度取决于创建它时所采用的设置。Zcash 最初的两个屏蔽池 Sprout 和 Sapling，都需要进行一次性可信设置仪式，以生成秘密参数。如果这些参数被保留下来而不是销毁，就可能有人凭空制造假冒的 ZEC，而不被任何人发现。NU5 的 Orchard pool 使用 Halo 2 证明系统，无需此类仪式，从而消除了这一顾虑。

## 可信设置

[Orchard](../zcash-tech/orchard) 是 NU5 引入的屏蔽协议，定义于 [ZIP 224](https://zips.z.cash/zip-0224)。它基于 Halo 2 证明系统构建，该系统在 Pallas 和 Vesta 曲线循环上采用一种称为 PLONKish 算术化的技术。实际好处很简单：Halo 2 无需可信设置，也无需结构化参考字符串，因此不存在可能被滥用的秘密参数。

Sprout 和 Sapling 都依赖可信设置。一群人通过仪式生成各自 pool 的参数，所有人都必须相信其中至少有一人销毁了自己持有的秘密片段。Orchard 消除了这一前提。NU5 之后，旧的 pool 仍然存在，因此无需可信设置的保障仅适用于你持有在 Orchard pool 中的资金。

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## NU5 带来的变更

NU5 将多项共识变更合并在一起，并在区块 1,687,104 处同时激活。

1. 它新增了 Orchard 屏蔽池（ZIP 224），即上文所述基于 Halo 2 的协议。
2. 它新增了第 5 版交易格式（ZIP 225），重新划分了数据布局，为透明、Sapling 和新的 Orchard 数据分别设置区域。Sprout 字段被移除，而较旧的第 4 版格式在激活后仍然有效。
3. 它引入了统一地址和统一 viewing key（ZIP 316），下一节将对此进行介绍。
4. 它采用了交易标识符不可延展性（ZIP 244），这是一种计算交易 ID 的新方法，可将交易执行的操作与用于授权交易的证明和签名区分开来。
5. 它采用了规范的 Jubjub 点编码（ZIP 216），以移除非标准编码，并收紧对有效交易的判定规则。
6. 它支持通过点对点网络中继第 5 版交易（ZIP 239）。

NU5 还更新了若干现有 ZIP（32、203、209、212、213、221 和 401），以适配新的 Orchard pool。

## 统一地址

在 NU5 之前，每个 pool 都有自己的地址类型，发送方必须知道你想使用哪种地址。[ZIP 316](https://zips.z.cash/zip-0316) 中定义的统一地址改变了这一点。单个统一地址可以包含多个 pool 的接收地址，因此发送方的钱包只需选择它支持的最佳选项。

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

统一 viewing key 也以相同方式支持查看。它们可以让你只读查看某个地址所覆盖的多个 pool。如需了解更多信息，请参阅 [Viewing Keys](../zcash-tech/viewing-keys) 页面。

## NU5 的定位

NU5 是继 Zcash 早期升级之后推出的：Overwinter、Sapling、Blossom、Heartwood 和 Canopy。它于 2022 年 5 月 31 日在主网上激活。选择 Orchard 曲线循环，是因为它支持递归，这为后续扩容（scaling）工作奠定了基础。NU5 是 NU6 和 NU6.x 系列升级的直接前序版本；后续升级以 Orchard pool 为基础，并对其进行了修补。

## 核心说明

可信设置问题：Sprout（2016 年）和 Sapling（2018 年）都需要进行一次性仪式来生成秘密参数，其安全性依赖于至少有一名参与者销毁自己持有的片段。如果所有参与者都秘密保留了副本，就可能制造假冒的 ZEC。Orchard 完全消除了这一前提：Halo 2 无需可信设置，也无需结构化参考字符串，因此不存在可能被滥用的秘密。

NU5 将多项共识变更合并在一起，并同时激活：Orchard pool（ZIP 224）、第 5 版交易格式（ZIP 225）、统一地址（ZIP 316）、交易 ID 不可延展性（ZIP 244）、规范的 Jubjub 点编码（ZIP 216），以及第 5 版交易的点对点中继（ZIP 239）。它还更新了 ZIP 32、203、209、212、213、221 和 401，以适配新的 pool。

## 形象类比

旧的 pool 就像保险箱，其密码是在一次性集体仪式中生成的——你必须相信每位参与者都销毁了自己持有的密码副本。Orchard 就像一只每次使用时都会重新验证自身锁具的保险箱：没有仪式，没有主密钥，也没有任何可能被保留下来的东西。统一地址就像一张写有所有入口的名片——透明、Sapling、Orchard——访客可以选择自己实际能够打开的那扇门。

## 深入探究

Halo 2 在 Pallas 和 Vesta 曲线循环上采用 PLONKish 算术化。这两条适合配对的曲线相互补充，由此实现递归：验证其他证明的证明。Zcash 后续的扩容工作正是建立在这种递归能力之上。第 5 版交易布局将透明、Sapling 和 Orchard 数据分别放在不同区域，并移除了 Sprout 字段；激活后，较旧的第 4 版格式仍然有效。ZIP 244 根据交易执行的操作重新计算交易 ID，而不是根据授权交易的证明和签名计算，从而消除了可延展性攻击途径。

## 常见误解

- **以为 NU5 为所有 pool 都移除了可信设置。** 只有 Orchard 无需仪式；Sapling 的参数仍然存在，因此无需可信设置的保障仅适用于持有在 Orchard 中的资金。
- **以为旧地址或钱包不再可用。** NU5 新增了选项；各 pool 的地址类型和第 4 版交易格式仍然有效。
- **混淆 Orchard 和 Halo 2。** Orchard 是屏蔽协议/pool；Halo 2 是它所使用的证明系统。
- **把统一地址当作唯一的地址类型。** 统一地址是一种额外格式，可在钱包支持时采用。
- **误以为 NU5 改变了发行机制或现有隐私（privacy）。** 它新增了一个 pool 和一些格式；现有 ZEC 及其隐私并未受到影响。


## Orchard 后来的情况

Orchard 运行了 4 年，之后才发现一个漏洞。2026 年 5 月下旬，研究员 Taylor Hornby 在 Orchard 电路中发现了一个可靠性漏洞：一个组件中缺少约束（CVE-2026-54496），该问题自 NU5 起便一直存在。没有证据表明该漏洞曾被利用。

1. **2026 年 6 月 2 日：** 紧急软分叉暂停了 Orchard 交易。
2. **2026 年 6 月 3 日：** [NU6.2](/zcash-tech/nu6-2) 修正了电路，并重新启用了 Orchard。
3. **2026 年 7 月 28 日：** [Ironwood（NU6.3）](/zcash-tech/ironwood) 新增了一个屏蔽池。Orchard 改为只能用于支出：资金可以从中转出，但不能再有新资金转入。

统一地址仍然有效，因为 Ironwood 使用与 Orchard 相同的接收地址结构。[Halo](/zcash-tech/halo) 页面更详细地介绍了该漏洞。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 网络升级（NU） | 在指定区块高度激活的、对 Zcash 共识规则进行的协调变更 |
| Orchard | NU5 引入的屏蔽池，基于 Halo 2 证明系统构建 |
| Halo 2 | Orchard 背后的证明系统，无需可信设置 |
| 可信设置 | 生成 pool 秘密参数的一次性仪式，必须相信这些参数会被销毁 |
| 统一地址 | 一种可以包含多个 pool 接收地址的单一地址（ZIP 316） |
| 共识分支 ID | 用于标识交易所属规则集的标识符 |

## 常见问题

<FaqItem q="NU5 会改变我的ZEC或隐私吗？">

不会。NU5 新增了一个屏蔽池和一种新的地址格式。你现有的 ZEC 不受影响，隐私也不会降低。当时，将资金转入 Orchard，就可以使用一个无需可信设置的 pool。自 Ironwood（NU6.3）起，Orchard 不再接受新资金，因此新的屏蔽资金会进入 Ironwood pool。

</FaqItem>

<FaqItem q="什么是 Orchard？">

Orchard 是 Zcash 的屏蔽协议，由 NU5 引入。它运行在 Halo 2 证明系统上，因此无需可信设置仪式。

</FaqItem>

<FaqItem q="我需要做些什么吗？">

不需要。受支持的钱包会为你处理 NU5。你可以继续使用旧地址，也可以在钱包支持时开始使用统一地址。

</FaqItem>

<FaqItem q="什么是统一地址？">

一种可以包含多个 pool 接收地址的单一地址。发送方的钱包会选择它支持的 pool，因此你不必为每种类型分别提供不同地址。

</FaqItem>

<FaqItem q="NU5 会为我之前持有的资金移除可信设置吗？">

不会追溯移除。Orchard 无需可信设置，但 Sapling pool 先前生成的参数在 NU5 之后仍然存在。无需可信设置的保障仅适用于持有在 Orchard pool 中的资金。

</FaqItem>

<FaqItem q="旧交易格式不再可用了吗？">

在当时并非如此。NU5 新增了第 5 版格式，而较旧的第 4 版格式在激活后仍然有效。NU7 于 2026 年 11 月 6 日激活时，使第 4 版交易失效（[ZIP 259](https://zips.z.cash/zip-0259)，该升级部署 ZIP 2003）。

</FaqItem>

## 检查理解情况

**Sprout 和 Sapling 都需要可信设置仪式。NU5 的 Orchard pool 对此做了什么改变？为什么这很重要？**

Orchard 基于 Halo 2 证明系统构建，无需可信设置，也无需结构化参考字符串。这消除了残留秘密参数可能被用于伪造 ZEC 的风险。这一保障适用于持有在 Orchard pool 中的资金。NU5 之后，旧的 Sapling 参数仍然存在。

## 资源

- [ZIP 252：部署 NU5 网络升级](https://zips.z.cash/zip-0252)
- [ZIP 224：Orchard 屏蔽协议](https://zips.z.cash/zip-0224)
- [ZIP 225：第 5 版交易格式](https://zips.z.cash/zip-0225)
- [ZIP 316：统一地址和统一 viewing key](https://zips.z.cash/zip-0316)
- [网络升级 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company：zcashd 5.0.0 版本发布](https://electriccoin.co/blog/new-release-5-0-0/)

## 另请参阅

- [Zcash 网络升级](../start-here/network-upgrades)
- [屏蔽池](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## 相关页面

- [Orchard](./Orchard.md) — 介绍屏蔽协议 NU5 的运作方式
- [Halo](./Halo.md) — Orchard 背后无需可信设置的证明系统
- [统一地址](./Unified_Addresses.md) — 深入了解 ZIP 316 地址机制
- [Sapling](./Sapling.md) — 前一个屏蔽池，仍受其设置仪式影响
- [NU6](./NU6.md) — 下一个升级，以 Orchard pool 为基础
- [zk_SNARKS](./zk_SNARKS.md) — 底层的零知识技术

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[Canopy](../zcash-tech/canopy) · 下一篇：[NU6](../zcash-tech/nu6)
