# Zcash 是如何组织起来的


## 要点速览

- Zcash 并非由某一家公司构建，而是由许多独立组织共同构建，每个组织负责其中不同的部分
- 在其历史的大部分时间里，有两家组织主导开发，即 Electric Coin Company 和 Zcash Foundation
- 2026 年 1 月，在经历一场治理纠纷后，整个 Electric Coin Company 团队辞职，生态系统随后重组为若干独立团队
- 如今，协议、节点软件、钱包、研究、扩容与资金分别由不同的团队负责
- 没有任何单一组织控制 Zcash，该网络是开源且无需许可的，并在历次变动中始终保持正常运行

## 本文面向谁

- 想要了解究竟是谁在构建和维护 Zcash 的新人
- 被生态系统中众多组织名称弄得困惑的人
- 正在决定与谁合作、或向何处提交提案的贡献者

## 为什么这很重要

理解这一结构会让其他一切变得更容易。它会告诉你谁在维护你所依赖的代码，申请拨款该找谁，以及谁负责你所关心的那部分网络。它也揭示了 Zcash 一个不为人知的优势：由于工作分散在各个独立团队中，不存在任何单一故障点能够挟持或阻碍整个项目。

本页是一张地图。对于本 wiki 中已有完整页面的每一个组织，你会看到一段简短说明以及一个延伸阅读的链接，而不是重复那里已经写过的内容。

## 过去是如何运作的

在 Zcash 历史的大部分时间里，有两家组织走在前列。

Electric Coin Company 于 2016 年推出了 Zcash，并雇用了大部分核心开发团队。它由 Bootstrap 监督，这是一个为支持 Zcash 而设立的非营利董事会。Zcash Foundation 作为一家独立非营利组织与它并肩运作，专注于协议的守护以及构建一个独立节点。两者的资金主要来自区块奖励中预留用于开发的一部分。

这种双支柱结构维持了多年，但它依赖于那份共享资金，也依赖于两家组织保持立场一致。随着最初的开发资金机制不断演变、其长期前景变得不那么确定，如何为持续进行的工作付费这一问题变得愈发紧迫。这一资金问题构成了接下来许多变化的背景，也是为什么如今有些团队转向外部融资，而另一些则依赖拨款的原因之一。

## 2026 年的重组

2026 年 1 月，结构发生了急剧变化。1 月 7 日，Electric Coin Company 首席执行官 Josh Swihart 在 X 上宣布整个公司团队已辞职。

Bootstrap 是一家创立于 2020 年的非营利组织，用于治理 Electric Coin Company，后者已成为它的全资子公司。公司团队与该董事会之间的分歧随时间逐渐积累，涉及若干问题，包括组织的发展方向、开发应如何获得资金，以及 Zashi 钱包的未来——团队希望将该钱包转入一家私营公司以筹集外部资本。Swihart 将此次离职描述为"推定解雇（constructive discharge）"，这是一个法律术语，意指条件被改变得如此严酷，以至于辞职实际上是被迫的，并表示董事会多数成员已偏离了 Zcash 的使命。

另一方的说法同样重要，以保持公正。Bootstrap 将这场冲突界定为治理以及非营利组织法律合规的问题。Zcash 的创始人 Zooko Wilcox 公开为争议中被点名的董事会成员辩护，称他与他们共事多年，并认为他们是具有高度诚信的人，同时明确表示他并不在这场分歧本身中站队。

有两点并无争议。没有任何一方指控存在犯罪行为，因此这是一场公司层面与治理层面的分歧，而非法律案件。而 Zcash 网络本身未受影响，它始终保持开源、无需许可、安全且完全正常运行，Swihart 和 Wilcox 都向用户强调了这一点。

随之而来的是重组，而非崩溃。原公司团队于 2026 年晚些时候组建了 ZODL，另外三位前 Bootstrap 董事会成员则另行创立了 Sovright。开发工作由此稳定为一种更分散的形态，分布在若干个独立团队之中。

本文所述的表态由 Josh Swihart（@jswihart）和 Zooko Wilcox（@zooko）于 2026 年 1 月 7 日在 X 上公开发表，原始帖文可在那里阅读全文。

## 如今是谁在构建 Zcash

如今的工作分散在多个独立组织中，每个组织都负责明确的一部分。

### 2026 年拆分后产生的两家组织

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **ZODL** | Zcash 开放开发实验室（Open Development Lab），由前 Electric Coin Company 团队组建，由 Josh Swihart 领导。它从外部投资者处筹集了超过 2500 万美元，致力于核心协议开发，包括为 Zcash 最新的屏蔽交易提供支持的 Halo 2 证明系统，以及 ZODL 钱包——一款默认屏蔽的移动钱包，此前名为 Zashi。 | [ZODL](/zcash-organizations/zodl) |
| **Sovright** | 由三位前 Bootstrap 董事会成员创立的非营利组织。它专注于为生态系统提供工具与支持，并构建了 Argos，这是一个帮助早期用户找回滞留在某个老旧、无人维护的钱包中的资金的工具。 | [Sovright](/zcash-organizations/sovright) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZODL**

Zcash 开放开发实验室（Open Development Lab），由前 Electric Coin Company 团队组建，由 Josh Swihart 领导。它从外部投资者处筹集了超过 2500 万美元，致力于核心协议开发，包括为 Zcash 最新的屏蔽交易提供支持的 Halo 2 证明系统，以及 ZODL 钱包——一款默认屏蔽的移动钱包，此前名为 Zashi。

[ZODL](/zcash-organizations/zodl)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sovright**

由三位前 Bootstrap 董事会成员创立的非营利组织。它专注于为生态系统提供工具与支持，并构建了 Argos，这是一个帮助早期用户找回滞留在某个老旧、无人维护的钱包中的资金的工具。

[Sovright](/zcash-organizations/sovright)

</div>

</div>

### 协议守护、研究与节点软件

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **Zcash Foundation** | 维护 Zebra，即 Rust 节点，随着较旧的 zcashd 客户端退役，它将成为网络的主节点。它还守护着 Zcash GitHub 组织、z.cash 网站以及 X 上的主要 Zcash 账号，并与 ZecHub 合作，协助管理其中部分资产。 | [Zcash Foundation](/zcash-organizations/zcash-foundation) |
| **Shielded Labs** | 一家位于瑞士、独立运作、依靠捐赠资助的非营利组织。它专注于研究与长期可持续性，包括为未来开发提供资金的网络可持续性机制，以及在为 Zcash 添加权益证明最终性方面开展的 Crosslink 工作；它还资助了 2026 年发现 Orchard pool 漏洞的那次安全审计。 | [Shielded Labs](/zcash-organizations/shielded-labs) |
| **Electric Coin Company** | 作为 2016 年创建并推出 Zcash 的组织，仍是这段历史的一部分。 | [Electric Coin Company](/zcash-organizations/electric-coin-company) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Foundation**

维护 Zebra，即 Rust 节点，随着较旧的 zcashd 客户端退役，它将成为网络的主节点。它还守护着 Zcash GitHub 组织、z.cash 网站以及 X 上的主要 Zcash 账号，并与 ZecHub 合作，协助管理其中部分资产。

[Zcash Foundation](/zcash-organizations/zcash-foundation)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded Labs**

一家位于瑞士、独立运作、依靠捐赠资助的非营利组织。它专注于研究与长期可持续性，包括为未来开发提供资金的网络可持续性机制，以及在为 Zcash 添加权益证明最终性方面开展的 Crosslink 工作；它还资助了 2026 年发现 Orchard pool 漏洞的那次安全审计。

[Shielded Labs](/zcash-organizations/shielded-labs)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Electric Coin Company**

作为 2016 年创建并推出 Zcash 的组织，仍是这段历史的一部分。

[Electric Coin Company](/zcash-organizations/electric-coin-company)

</div>

</div>

### 扩容与密码学

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **Project Tachyon** | 由密码学家 Sean Bowe 领导的一项扩容工作。它提出了一种让钱包与 blockchain 同步的新方式，称为"无意识同步（oblivious synchronization）"，它能缩小交易体积，并作为副作用推动 Zcash 迈向抗量子隐私。 | [tachyon.z.cash](https://tachyon.z.cash/) |
| **Valar Group** | 一家密码学研究与工程实验室，致力于 Zcash 协议，以实现大规模、私密、抗量子的数字货币。它在扩容与量子相关工作上与 Project Tachyon 密切合作。 | [valargroup.dev](https://valargroup.dev/) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Project Tachyon**

由密码学家 Sean Bowe 领导的一项扩容工作。它提出了一种让钱包与 blockchain 同步的新方式，称为"无意识同步（oblivious synchronization）"，它能缩小交易体积，并作为副作用推动 Zcash 迈向抗量子隐私。

[tachyon.z.cash](https://tachyon.z.cash/)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Valar Group**

一家密码学研究与工程实验室，致力于 Zcash 协议，以实现大规模、私密、抗量子的数字货币。它在扩容与量子相关工作上与 Project Tachyon 密切合作。

[valargroup.dev](https://valargroup.dev/)

</div>

</div>

### 区域与社区组织

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **Obscura Labs** | 一家在尼日利亚注册的独立组织，专注于非洲与新兴市场，构建基础设施与采用路径。 | [Obscura Labs](/zcash-organizations/obscura-labs) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Obscura Labs**

一家在尼日利亚注册的独立组织，专注于非洲与新兴市场，构建基础设施与采用路径。

[Obscura Labs](/zcash-organizations/obscura-labs)

</div>

</div>

### 教育

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **ZecHub** | 一个面向 Zcash 的去中心化教育中心。社区成员协作创建、验证和推广内容，通过教程、wiki 文档、播客和每周新闻简报，帮助人们理解这一生态系统并学习如何参与。你现在正在阅读的这个 wiki 就是 ZecHub 的一部分，而 Zcash Foundation 与它合作，协助管理部分社区资源。 | [什么是 ZecHub](/start-here/what-is-zechub) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZecHub**

一个面向 Zcash 的去中心化教育中心。社区成员协作创建、验证和推广内容，通过教程、wiki 文档、播客和每周新闻简报，帮助人们理解这一生态系统并学习如何参与。你现在正在阅读的这个 wiki 就是 ZecHub 的一部分，而 Zcash Foundation 与它合作，协助管理部分社区资源。

[什么是 ZecHub](/start-here/what-is-zechub)

</div>

</div>

### 资金

<div className="hidden md:block">

| 组织 | 负责内容 | 延伸阅读 |
| --- | --- | --- |
| **Zcash Community Grants** | 用区块奖励中的一部分为独立贡献者和社区项目提供拨款，把工作分散到核心组织之外的许多团队。 | [Zcash Community Grants](/zcash-organizations/zcash-community-grants) |
| **Financial Privacy Foundation** | 支持 Zcash 生态系统与社区项目。 | [Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Community Grants**

用区块奖励中的一部分为独立贡献者和社区项目提供拨款，把工作分散到核心组织之外的许多团队。

[Zcash Community Grants](/zcash-organizations/zcash-community-grants)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Financial Privacy Foundation**

支持 Zcash 生态系统与社区项目。

[Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation)

</div>

</div>

上述所有组织都维护开源代码仓库，因此任何人都可以阅读、检查并基于它们的工作进行构建。而这些组织也并非全貌。许多重要贡献来自个人，以及通过拨款获得资助的受聘公司，而非仅仅来自核心组织。与之并存的还有钱包团队、区域社区、独立开发者，以及持有并支持 ZEC 但不参与协议构建的投资者。上面的名单是主干，而非全貌。

## 作为新人从哪里开始

哪家组织对你有意义，取决于你想做什么。

<div className="hidden md:block">

| 如果你想…… | 可以关注 |
| --- | --- |
| 想使用 Zcash，你需要一个钱包 | ZODL 及其钱包是自然的起点 |
| 想运行节点或了解网络软件 | Zcash Foundation 及其 Zebra 节点 |
| 想为项目提供资金或从事有偿工作 | Zcash Community Grants |
| 想跟进研究与协议的未来 | Shielded Labs、Project Tachyon 以及 Valar Group |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**想使用 Zcash，你需要一个钱包**

ZODL 及其钱包是自然的起点。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**想运行节点或了解网络软件**

Zcash Foundation 及其 Zebra 节点。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**想为项目提供资金或从事有偿工作**

Zcash Community Grants。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**想跟进研究与协议的未来**

Shielded Labs、Project Tachyon 以及 Valar Group。

</div>

</div>

## 继续学习

这个 wiki 的存在就是为了帮助你更深入地了解，所以最好的下一步就是继续读下去。对新人来说，几个不错的后续主题：

- [什么是ZEC和Zcash](/start-here/what-is-zec-and-zcash)，了解网络和代币的基础知识
- [新用户指南](/start-here/new-user-guide)，首次了解如何使用Zcash
- [屏蔽池](/using-zcash/shielded-pools)，了解Zcash如何保持交易私密
- [turnstile](/zcash-tech/the-turnstile)，了解代币供应量如何保持可验证
- [Ironwood](/zcash-tech/ironwood)，了解网络正在迁移到的屏蔽池
- [网络升级](/start-here/network-upgrades)，了解Zcash如何随时间演变
- [zk-SNARKs](/zcash-tech/zk-snarks)，了解隐私背后的密码学

每个页面都会链接到更多内容，你可以随心所欲地顺着线索一路读下去。

## 常见误解

- Zcash 不属于任何单一公司所有，也不受其控制，没有任何一个组织能够独自改变或停止这个网络
- 2026 年的争议没有影响网络、资金或隐私，它只是一场组织层面的分歧，协议自始至终正常运行
- 团队离开 Electric Coin Company 并不意味着 Zcash 终结，相关工作转移到了新的独立组织
- 拥有众多组织是优势而非劣势，它消除了单点故障，让项目保持韧性
- 持有或推广 ZEC 与构建 Zcash 不是一回事，投资者和布道者是社区的一部分，但与开发协议的团队不同
