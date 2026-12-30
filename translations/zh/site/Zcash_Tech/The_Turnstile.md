# turnstile

## 简要说明

- turnstile 是一项公开的记账规则，用于追踪有多少价值进入和离开每个屏蔽池 [shielded pool]
- 它让任何人都能验证，pool 永远不会支付超出存入其中的价值，即使其中的交易 [transaction] 是私密的
- 这能保护 ZEC 的供应量，避免受到隐藏漏洞的影响，因为伪造的币无法离开 pool 而不破坏账目
- pool 内的支付 [payment] 始终是私密的。在不同 pool 之间转移 ZEC 的交易会显示转移金额
- Orchard 到 Ironwood 的迁移会经过 turnstile，因此公开的 pool 余额会显示转移了多少价值

## 面临的挑战

屏蔽 Zcash 会隐藏金额、发送方和接收方。这正是隐私 [privacy] 的意义所在。但这也带来了一个棘手的问题：如果没人能看到屏蔽池内部，大家怎么知道 ZEC 的总量是正确的？如何审计看不见的资金？

如果漏洞让某人能在屏蔽池内伪造币，那么这种伪造就会被保护诚实用户的同一种隐私机制隐藏起来。如果没有保障措施，这种不确定性会动摇人们对整个供应量的信心。turnstile 就是解决这一问题的保障措施。

## turnstile 是什么

可以把每个屏蔽池想象成一个只有一道经过计数的门的房间。每当价值从外部进入 pool，或离开 pool 前往其他地方时，都会经过这道门，并被公开计入账目。房间内的交易仍然是私密的，但门口的累计总额对所有人可见。

规则很简单：pool 绝不会让流出的价值超过流入的价值。节点 [node] 会拒绝任何会使 pool 余额低于零的区块 [block]。任何时候都能知道 pool 内被认为有多少价值，因为这只是流入总额减去流出总额。这个公开的账目统计就是 turnstile。

## 运作方式

Zcash 在其历史上有过多个屏蔽池，例如 Sprout、Sapling 和 Orchard。价值会在透明链 [transparent chain] 与这些 pool 之间流动，有时也会在不同 pool 之间流动。turnstile 会追踪这些流动：

1. 当 ZEC 转入屏蔽池时，该金额会计入该 pool 的公开余额
2. 当 ZEC 从 pool 转出时，该金额会从余额中扣除
3. 如果某个区块会导致 pool 余额变为负数，也就是流出总额超过历史流入总额，网络 [network] 就会拒绝该区块
4. 每笔交易只显示其流入或流出 pool 的净流量，也就是其价值余额。对于 pool 内的支付，这个金额就是手续费 [fee]

网络会以这种方式追踪每个价值 pool 的余额，包括 Sprout、Sapling、Orchard、新的 Ironwood pool，以及透明余额和 lockbox 余额。因此，即使 pool 的确切内容被隐藏，最多能从中流出的价值也受限于流入的价值。隐藏的通胀无法进入流通。

## 如何检查价值余额

只有当每笔交易都必须证明其转移的金额真实可信时，门口的账目统计才值得信赖，即便金额本身仍然是隐藏的。每笔屏蔽交易都会公开一个真实的数字：它流入或流出 pool 的净价值，称为价值余额。价值余额为正，表示资金离开 pool 转到了透明一侧；为负，则表示资金流入了 pool。私密细节仍然保密，但这个净额数字是公开的，turnstile 会据此进行累计。

巧妙之处在于，交易如何证明这个公开数字真实可信，同时又不泄露背后的私密金额。具体机制因 pool 而异，这正是 turnstile 的实际运作机制。

在最初的 Sprout pool 中，每笔交易都会使用一个 JoinSplit。一个 JoinSplit 会花费 2 个隐藏的 note，并创建 2 个新 note，同时携带 2 个公开字段：vpub_old，即从透明一侧进入屏蔽池的价值；以及 vpub_new，即离开 pool、返回透明一侧的价值。每个 JoinSplit 都必须单独保持平衡，其零知识证明 [zero-knowledge proof] 可确保隐藏的输入和隐藏的输出总额正确。Sprout 的 pool 余额，就是沿着整条链，将所有 vpub_old 相加再减去所有 vpub_new 得出的累计总额。这就是为什么稍后会以 Sprout 为例：由于 vpub_old 是价值进入该 pool 的唯一途径，只要一条规则将其关闭，就能永久封闭该 pool。

在 Sapling、Orchard 和 Ironwood 中，余额通过一种更巧妙的方式得到证明，即使用绑定签名。交易不再要求每笔转移单独保持平衡，而是由整笔交易使用价值 commitment 来承诺每个隐藏金额。价值 commitment 就像一个封存数字的信封，它采用同态 Pedersen commitment 构造，具有一种特殊性质：无需打开信封，就能将它们相加或相减。网络会把所有输入 commitment 相加，减去所有输出 commitment，再将结果与交易声明的唯一净额，也就是 valueBalance 字段进行比较。只有当隐藏金额确实与该公开 valueBalance 相符时，交易才能针对合并后的 commitment 生成有效的绑定签名。如果有人试图转移超过其申报金额的价值，commitment 就无法相符，绑定签名也无法通过验证，交易便会被拒绝。Ironwood 使用相同的 Orchard 协议，因此运作方式也一样。

这也使得跨 pool 转账能够被安全检查。例如，资金从一个屏蔽池转入另一个屏蔽池，从 Orchard 转入 Ironwood 时，交易无法在记账过程中隐藏金额。每个 pool 都有自己的价值余额，必须由该 pool 自身的证明来满足：Orchard 一侧必须通过其绑定签名证明相符的流出金额，Ironwood 一侧则必须通过自己的绑定签名证明相应的流入金额。离开一个 pool 的价值和进入另一个 pool 的价值分别独立证明，因此跨 pool 转移实际上是在一笔交易中经过两次 turnstile：一次流出，一次流入。尽管基础金额仍然是私密的，但这两笔流动都会被公开计入账目。

因此，turnstile 并非依赖信任。每笔交易都会以数学方式证明自身的净影响，网络会按 pool 汇总这些经过证明的净影响，而共识 [consensus] 规则（ZIP 209）会拒绝任何会使 pool 余额变为负数的区块。交易层面提供证明，链层面强制执行。

## 为什么这很重要

turnstile 一次为 Zcash 带来 3 项好处。

首先，它能隔离风险。一个 pool 中的密码学漏洞会被限制在该 pool 内，因为 turnstile 会阻止伪造的价值流入更广泛的供应量。

其次，它让社区能够追溯验证供应量。如果之后发现漏洞，turnstile 记录会显示是否曾有比流入更多的价值从某个 pool 流出。记录无异常，就有力地表明没有人利用漏洞伪造货币。

第三，它在实现上述功能的同时，仍能让 pool 内的支付保持私密。每笔交易只会公开其流入或流出 pool 的净额；对于 pool 内的支付，这个金额就是手续费。在不同 pool 之间转移时，例如从 Orchard 转入 Ironwood，则会显示跨 pool 转移的金额。可审计性与隐私并存，这并不常见，也是 Zcash 一项不太引人注目的优势。

## turnstile 的实际应用

turnstile 并非新事物，它在 Zcash 历史上的关键时刻发挥过作用。

当 Zcash 从最初的 Sprout pool 转向较新的 Sapling pool 时，turnstile 为这一过渡提供了保障。后来，Sprout pool 被限制，不再接收新的流入，促使用户迁移，同时 turnstile 确保账目准确。NU7 于 2026 年 11 月 6 日激活，采取了更进一步的措施：仍在 Sprout 中的 ZEC 不再能够被花费。请参阅 [Sprout](/zcash-tech/sprout)。

如今，同样的设计也为从 Orchard 迁移到 Ironwood 提供保障。2026 年，Orchard 证明系统中发现并修复了一个健全性漏洞。没有证据表明该漏洞曾被利用，但由于屏蔽活动是私密的，因此无法确定。应对措施是关闭旧的 Orchard pool，不再接受新存款，让所有人通过 turnstile 将资金转入 Ironwood，也就是采用修正后协议的新 pool。留在 Orchard 中的资金仍然可以花费，而且迁移没有截止期限。任何经过 turnstile 的价值都会被计入账目，因此，任何假设中遗留的伪造币都无法在不破坏账目的情况下跟随真实资金转出。

## 单向停用 pool

turnstile 让人们能够安全地停用旧 pool，而且只能单向停用，同时始终不会破坏供应量保障。诀窍是关闭入口，同时保持出口畅通。

Sprout 是最典型的例子。为停用它，ZIP 211 新增了一条共识规则：从激活区块高度起，每个 JoinSplit 的 vpub_old 字段都必须为零。由于 vpub_old 是价值进入 Sprout 的唯一途径，强制其为零就意味着不再有新价值能够进入，但价值仍然可以流向透明一侧，或继续转入 Sapling。这个 pool 变成了单向 pool，只能排空，不能再注入。turnstile 会始终持续计数，因此余额会随着资金流出而减少，却绝不会增加，也绝不会变成负数。

从 Orchard 迁移到 Ironwood 也采用了相同的思路。在 NU6.3 网络升级（区块 3,428,143，2026 年 7 月 28 日）中，Orchard pool 被关闭，不再接受新的流入；钱包可以将 Orchard 资金通过 turnstile 转入新的 Ironwood pool。Orchard 会变成只能排空的单向 pool。由于每次流出都必须经过 turnstile 并提供证明，因此，任何假设中遗留在 Orchard 中的伪造价值都无法悄悄跟随真实资金流出。它会被困在一个只能排空、且门口始终有人监视的 pool 中。随着时间推移，旧 pool 会逐渐趋于清空，任何人都能确认，流出的价值从未超过真实流入的价值。

这就是 turnstile 不只是简单记账工具的更深层原因。它让 Zcash 能够停用屏蔽池，无论是像 Sprout 那样降低复杂性，还是像 Orchard 那样应对发现的漏洞，同时持续为供应量提供公开且可证明的保障。

## 常见误解

- turnstile 不会揭示谁向谁发送了什么，但会显示任何在不同 pool 之间转移 ZEC 的交易金额
- 它不会直接识别伪造者的身份，而是限制可从 pool 中流出的价值，这正是它保护供应量的方式
- turnstile 并非 Ironwood 的新发明。在 Ironwood 之前，它就已为 Sprout 的逐步停用提供保障
- 公开的 pool 总额不会削弱 pool 内支付的隐私。在不同 pool 之间转移 ZEC 会显示转移金额，因此，ZIP 318 这一草案建议钱包随着时间推移，按标准金额进行迁移

## 资源

1. [ZIP 209：禁止超出范围的链价值 pool 余额](https://zips.z.cash/zip-0209) - turnstile 背后的共识规则
2. [ZIP 211：禁用向 Sprout 链价值 pool 添加新价值](https://zips.z.cash/zip-0211) - Sprout pool 如何停止接受新存款
3. [ZIP 258：NU6.3](https://zips.z.cash/zip-0258) - 引入 Ironwood pool 并将价值引导经过 turnstile 的网络升级
3. [ZIP 318：从 Orchard 迁移到 Ironwood](https://zips.z.cash/zip-0318) - 关于按标准金额迁移的钱包指南草案
4. [防止伪造的 turnstile 执行机制](https://electriccoin.co/blog/turnstile-enforcement-against-counterfeiting/) - Electric Coin Company 最初的说明
5. [Zcash 协议规范](https://zips.z.cash/protocol/protocol.pdf) - 关于余额和绑定签名的完整细节，请参阅相应章节
6. [价值池，《Zebra 之书》](https://zebra.zfnd.org/dev/rfcs/0012-value-pools.html) - 节点如何追踪每个 pool 的价值余额

## 相关页面

- [屏蔽池](/using-zcash/shielded-pools) - Zcash 的屏蔽交易如何保护细节隐私
- [Halo](/zcash-tech/halo) - Orchard pool 背后的证明系统
- [Ironwood](/zcash-tech/ironwood) - 取代 Orchard 的 pool
- [区块浏览器能在 Zcash 上看到什么](/zcash-tech/what-a-block-explorer-can-see) - 从外部看公开账目统计是什么样
- [网络升级](/start-here/network-upgrades) - Zcash 如何启用新屏蔽池等变更
