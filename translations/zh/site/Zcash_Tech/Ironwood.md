<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Ironwood.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ironwood

Ironwood 于 2026 年 7 月 28 日 UTC 在 Zcash 主网上的区块 3,428,143 激活，并自此开始运行。

> **当前升级。** 钱包迁移工具仍在变化，请遵循钱包提供方的指导。

Ironwood 是一次 Zcash [网络升级](../start-here/network-upgrades)，正式名称为 NU6.3，它引入了一个同名的新屏蔽池。[屏蔽池](../using-zcash/shielded-pools)是这样一组资金：其金额和所有者通过 [零知识密码学](../zcash-tech/zk-snarks)保持隐藏。Ironwood旨在隔离并审计现有 Orchard 屏蔽池中发现的健全性漏洞，同时为社区提供一种更有力的方式，以验证 ZEC 的总供应量是否真实。其共识规则详见 [ZIP 258](https://zips.z.cash/zip-0258)。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块 3,428,143，2026 年 7 月 28 日（UTC） |
| **正式名称** | NU6.3，详见 [ZIP 258](https://zips.z.cash/zip-0258) |
| **新 pool** | Ironwood，接收方结构与 Orchard 相同，因此现有地址可以将资金转入其中 |
| **Orchard** | 仅可支出：价值可以离开，但不能有新价值进入 |
| **Notes** | Ironwood note 使用可通过量子计算恢复的格式（[ZIP 2005](https://zips.z.cash/zip-2005)） |
| **原因** | Orchard 电路中的健全性漏洞，于 2026 年 5 月下旬发现（CVE-2026-54496），并在 NU6.2 中修复 |
| **漏洞利用情况** | 没有证据表明漏洞曾被利用，总供应量也没有变化 |
| **价值迁移** | 逐步进行。从 Orchard 转移到 Ironwood 的金额是公开的 |

## 为什么这很重要

对于 Bitcoin 这样的透明货币，任何人都可以通过读取公开账本来检查是否有人伪造了币。屏蔽货币会隐藏金额，因此不能只靠查看账本来确认。相反，密码学本身必须确保没有人能秘密创造货币。Ironwood之所以重要，是因为 Orchard pool 的这项保障中发现了漏洞。此次升级弥补了这一缺口，让任何人都能确认 ZEC 的总供应量仍然真实。

刚接触 Zcash？请先阅读 [什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash)，以及 [屏蔽池](../using-zcash/shielded-pools)，然后再回到这里。

![Ironwood value migration flow: value leaves the Orchard pool, passes through the turnstile checkpoint, and enters the new Ironwood pool](/content-images/ironwood-flow-8af7a58b99.webp)

## 为什么需要 Ironwood

2026 年 5 月下旬，独立安全研究员 Taylor Hornby 在为 [Shielded Labs](../zcash-organizations/shielded-labs) 进行协议审计期间，负责任地披露了 Orchard 屏蔽池中的一项健全性漏洞。当时，Orchard是 Zcash 最新的屏蔽池；漏洞位于其零知识电路中的椭圆曲线部分，该电路使用 [Halo](../zcash-tech/halo) 2 证明系统。

1. 健全性漏洞意味着，用于证明交易有效的数学机制无法做到完全保证。
2. 理论上，攻击者可能利用该漏洞在 Orchard pool 中伪造无效价值，并花费并不真正属于自己的资金，而且不会留下普通节点能够发现的痕迹。
3. Zcash的 turnstile 仍然限制了最多可从 Orchard 转出的价值，因此总供应量不会膨胀；但该 pool 自身的密码学已无法保证其中每一枚隐藏的币都是真实的。

![The bug explained: a transaction puts in 5 ZEC, but the flawed proof still passes when 7 ZEC come out, creating 2 ZEC from nothing](/content-images/ironwood-bug-8f689d6f61.webp)

上面的数字是简化后的示意图。实际漏洞出现在电路数学中的某个特定部分，并不是字面意义上有多少枚币进出。需要记住的重点只有一点：健全性漏洞可能导致价值在 pool 内部被创造出来而不被发现。

重要的是，没有证据表明该漏洞曾被利用、用户资金受到影响，或 ZEC 的总供应量发生变化。该漏洞是通过安全研究发现的，并在已知损害发生之前修复。

## 应对措施

Zcash社区分阶段推出了修复，而不是一次性完成。

![Ironwood response timeline: the Orchard bug is found in May 2026, the pool is paused in June 2026, the circuit is fixed in NU6.2, and Ironwood activated at block 3,428,143 on July 28, 2026](/content-images/ironwood-timeline-36243f0cd7.webp)

1. 2026 年 6 月 2 日，紧急软分叉暂时禁用了 Orchard 交易，以便准备完整修复方案。
2. 6 月 3 日，NU6.2 硬分叉修正了 Orchard 电路本身，消除了根本性的健全性漏洞。
3. NU6.3 升级 Ironwood 引入了一个全新的屏蔽池和一个公开检查点，使价值能够在全面审计下从旧的 Orchard pool 转出。

![The fix in NU6.2: the corrected proof requires inputs to equal outputs, so a valid 5 ZEC output passes while an attempt to output 7 ZEC is rejected](/content-images/ironwood-fix-bb4f70ddc9.webp)

## Ironwood pool 的作用

NU6.2为所有新交易加固了 Orchard 电路，但按照旧规则创造的价值仍留在 Orchard pool 中。Ironwood为这些价值提供了一个明确的去处，并让它们在迁移过程中可以接受审计。

Ironwood pool 是由 NU6.3 在区块 3,428,143 创建的屏蔽价值 pool。它以修正后的电路为基础，并采用可通过量子计算恢复的 note 格式（这是一项前向兼容措施：如果 [量子计算机](../zcash-tech/post-quantum-security)未来破解了当今的椭圆曲线密码学，网络就能检查恢复出的 note 是否对应真实 note，而非伪造的 note。此格式并不能让支出具备后量子安全性，恢复流程本身也尚未定义），该格式定义于 [ZIP 2005](https://zips.z.cash/zip-2005)。

1. 激活后，旧的 Orchard pool 将变为仅可支出，因此不能再有新价值进入。
2. 新屏蔽的价值将转入 Ironwood。
3. 在 Ironwood 中，屏蔽 ZEC 保持隐私，隐藏发送方、接收方和金额。从 Orchard 转入 Ironwood 的 ZEC 会显示转移金额。

## turnstile

Ironwood的关键概念是 turnstile，也就是一个记账检查点，每枚币从旧的 Orchard pool 转入 Ironwood 时都必须经过它。

> 对隐藏资金来说，turnstile 的作用就像银行金库上的玻璃门。你仍然看不到里面，但可以准确清点进出金额。

1. 资金离开 Orchard 后，会先在一个公开验证点计数，再进入 Ironwood。
2. 这样任何人都可以审计迁移了多少 ZEC，从而增强对实际流通供应量的信心。
3. 如果早先的漏洞曾生成任何伪造的 ZEC，它们就会在这项迁移记账中显现出来。

turnstile 并非 Zcash 首创。该网络过去也使用过它们，设置在 Sprout、Sapling 和 Orchard pool 之间的边界上，以确保 pool 之间转移的价值可以接受审计，且任何 pool 都不能释放超过其合法接收的价值。

共识规则还要求 Orchard 的价值余额永远不能为负，这正是阻止新价值进入其中的机制。

## 用户需要做什么

钱包和节点软件会自动处理其中大部分事项，但实际需要做的很简单：随着时间推移，将旧 Orchard pool 中的屏蔽资产通过 turnstile 转入 Ironwood pool。每次转移的金额都会显示在 blockchain 上。有些钱包（例如 Cake Wallet）会将余额拆分成整数金额，并分散到一段时间内转移，以降低这些转移被关联起来的可能性。请遵循钱包提供方的指导，并确保软件使用受支持的版本。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 屏蔽池 | 一组通过零知识密码学隐藏金额和所有者的资金 |
| 健全性漏洞 | 一种缺陷，会让无效交易通过证明检查，看起来仿佛有效 |
| turnstile | 一个公开检查点，用于统计 pool 之间转移的价值，从而让供应量可以接受审计 |
| 仅可支出 | 可以从中支出，但不能向其中添加新价值的 pool |
| 网络升级（NU） | 对 Zcash 共识规则进行的协调变更，在指定区块高度激活 |
| 可通过量子计算恢复的 note | 一种 note 格式，如果量子计算机破解了当今的密码学，网络之后便可以用它来核验恢复出的 note 是否对应真实 note。恢复流程尚未定义 |

## 常见问题

<FaqItem q="我的 ZEC 受影响了吗？">

没有。没有证据表明该漏洞曾被利用、用户资金受到影响，或总供应量发生变化。

</FaqItem>

<FaqItem q="我需要采取什么行动吗？">

请确保钱包和节点软件使用受支持的版本。支出 Orchard 资金会将其转入 Ironwood，转移金额是公开的。有些钱包提供迁移功能，可在一段时间内按标准金额进行转移，让余额更难被关联起来。请遵循钱包提供方的指导。

</FaqItem>

<FaqItem q="我可以将 ZEC 留在 Orchard 中吗？">

Orchard 中的资金仍属于你，可以通过支出将其转出，但不能再有新价值进入其中。本页面查阅的资料没有给出迁移期限，因此请查看钱包提供方的指导。

</FaqItem>

<FaqItem q="Zcash 仍然保有隐私吗？">

是的。Ironwood 内的支付会隐藏发送方、接收方和金额，与 Orchard 支付一样。从一个 pool 转移到另一个 pool（例如从 Orchard 转到 Ironwood）的金额是公开的。此次升级关注的是供应量完整性。

</FaqItem>

<FaqItem q="该漏洞曾被利用过吗？">

没有证据表明它曾被利用。该漏洞是通过安全研究发现的，已被负责任地披露，并在已知损害发生之前修复。

</FaqItem>

<FaqItem q="旧的 Orchard pool 会怎样？">

它将变为仅可支出。不能再有新价值进入其中，现有价值会通过 turnstile 转入 Ironwood，迁移过程将接受公开审计。

</FaqItem>

## 检查你的理解

**如果屏蔽池中的 ZEC 是隐藏的，任何人如何确认 Orchard 漏洞没有暗中增加总供应量？**

通过 turnstile。每枚离开旧 Orchard pool 的币，在进入 Ironwood 时都会经过公开检查点计数。如果试图转出的价值超过了合法进入的价值，账目就无法平衡，因此该漏洞可能生成的任何伪造币都会在这个关口显现。

## 资源

- [ZIP 258：部署 NU6.3 网络升级](https://zips.z.cash/zip-0258)
- [ZIP 257：部署 Orchard 临时漏洞缓解措施和 NU6.2 网络升级](https://zips.z.cash/zip-0257)
- [ZIP 2005：Ironwood 量子可恢复性](https://zips.z.cash/zip-2005)
- [Ironwood 文档](https://zcash.github.io/ironwood/)
- [ZIP 229：版本 6 交易格式](https://zips.z.cash/zip-0229)
- [Ironwood：Zcash 的新屏蔽池](https://zodl.com/ironwood-a-new-shielded-pool-for-zcash/)

## 另请参阅

- [Zcash 网络升级](../start-here/network-upgrades)
- [屏蔽池](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [后量子安全](../zcash-tech/post-quantum-security)
- [Shielded Labs](../zcash-organizations/shielded-labs)
- [什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash)

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[NU6.2](../zcash-tech/nu6-2) · 下一篇：[NU7](../zcash-tech/nu7)
