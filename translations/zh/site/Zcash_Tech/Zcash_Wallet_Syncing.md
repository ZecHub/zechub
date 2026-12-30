<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 钱包同步

> 同步是钱包查找自身屏蔽资金的方式。同步很慢，因为 Zcash 不能让服务器代为查找，因此每个钱包都必须自行完成一部分工作。

## 简要说明

- 服务器无法像查询 Bitcoin 那样查找屏蔽余额，因为屏蔽交易会隐藏详细信息。
- 轻钱包会从 lightwalletd 之类的服务器下载小型紧凑区块，并在本地使用自己的密钥解密相关数据。
- 解密和处理这些区块需要时间，因此钱包会采用更快的策略，让你能尽早进行支付。
- 这些策略大多以占用更多内存或处理能力来换取速度。

## 为什么同步很难

Zcash 使用零知识证明向外部人士隐藏交易详情。可以把链想象成一个装满上锁盒子的巨大邮件室。使用透明币时，办事员可以读取标签，告诉你哪些盒子属于你。使用 Zcash 时，标签是隐藏的，因此钱包必须拿着你的密钥，悄悄地逐个尝试这些盒子。

轻钱包不会存储完整的 blockchain。它依赖服务器，但服务器看不到交易详情，因此无法回答"我的余额是多少？"。Zcash 通过拆分工作来处理这个问题：

1. **紧凑区块。** lightwalletd 之类的服务器从全节点获取数据，只保留钱包识别自身交易所需的内容。这些紧凑区块比完整区块小得多。
2. **本地解密。** 钱包下载紧凑区块，并尝试用自己的密钥解密每个屏蔽输出。能解密的就是钱包收到的支付。这种方法称为试解密。
3. **本地记账。** 要花费一个 note，钱包还会保存一个 witness，也就是证明该 note 位于 commitment 树中的证明。保持 witness 为最新状态也是同步工作的一部分。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Merkle树：8 笔交易分别进行哈希，然后两两组合并进行哈希，最终得到单个根哈希" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

即使是紧凑区块，处理起来也需要时间，尤其是区块包含很多交易时。下文介绍的每种方法都能以不同方式缩短等待时间。服务器端内容请参阅 [轻钱包节点](/zcash-tech/lightwallet-nodes)。

## 各种方法一览

| 方法 | 核心思路 | 应用位置 | 状态 |
|---|---|---|---|
| 非线性扫描和同步前花费 | 优先扫描最可能包含可花费 note 的区段 | Zcash Android SDK（不稳定功能）、Zingo 的 [Pepper 同步](/zcash-tech/pepper-sync) | Pepper 同步功能已发布；README 中提到 SDK 功能仍在开发中 |
| Slipstream | 并行获取区块、使用稀疏 commitment 树和写后持久化 | 由 Znewco 发布，该公司是 Zodl 的开发方（AGPL-3.0） | 已发布，基准数据由项目自行报告 |
| Warp Sync | 重新实现试解密、降低 witness 更新成本，并在服务器端过滤垃圾交易 | Ywallet，以及 Zkool（"Warp Sync 2"） | Ywallet 已停止维护；Zkool 的说法来自其自身 |
| Blaze Sync | 从最新区块开始向前扫描，并行运行同步阶段 | Zecwallet | 历史方案：维护者于 2022 年退居幕后 |
| DAGSync | 从已知 note 沿着支出链，追踪到当前未花费的 note | Jack Grigg (str4d) 于 2022 年 7 月提出的方案 | 提案；尚未确认是否已上线 |
| 匿名检索 | 只获取自己的数据，同时隐藏查询内容 | [PIR](/zcash-tech/private-information-retrieval)、[Tachyon](/zcash-tech/project-tachyon)、OMR | 研究中 |

## 同步前花费和非线性扫描

同步前花费让你打开钱包后不必等待完整同步，就能很快花费资金。它通过非线性顺序扫描区块来实现这一点。钱包不会从最旧区块开始，按顺序处理整条链，而是扫描多个区段，通常会在旧区块仍在下载时优先查找近期交易。如果找到近期未花费的 note，就能立即花费。代价是多占用一些内存和处理能力。

Zcash Android SDK README 在不稳定功能中列出了"同步前花费"算法，说明其紧凑区块处理器会以非线性顺序处理来自 lightwalletd 服务器的区块，并指出此功能仍在开发中。同一份 README 还包含停止支持通知，称 4.0.0 版是该 SDK 的最终版本，因此请确认你的钱包使用的是哪个 SDK。

Zingo 的 [Pepper 同步](/zcash-tech/pepper-sync) 是这一思路的已发布实现。它的 crate 会为区块区段设置优先级，并优先扫描最高优先级的区段，而且可以暂停和恢复。

## Slipstream

Slipstream 是一个用于 Zcash 轻钱包的开源同步引擎，使用 Rust 编写，由 Znewco, Inc.（Zcash 开发实验室）在 GitHub 上的 zodl-inc 组织维护。它将密码学和钱包逻辑交由未经修改的 librustzcash crates 处理，并负责协调工作：并行获取区块、使用稀疏 commitment 树、写后持久化、跟随链尖端，以及 Tor 传输策略。README 称，它生成的钱包数据库与参考实现路径生成的数据库相同。

README 收录了一个钱包在 4 台设备上的基准数据。在搭载 M4 芯片的 MacBook Pro 上，同步用时约 20 秒，而参考 SDK 用时 22 分 30 秒；在 2016 年款 iPad 上，同步用时 4 分 43 秒，而参考 SDK 用时 1 小时 4 分钟。这些数据来自项目自身测量，并非独立测试，而且会因钱包和设备而异。该项目采用 AGPL-3.0-only 许可证，也提供商业许可证。

另外，ZecHub 在 2026 年 6 月 25 日发布的新闻简报中称，Zodl 3.6.0 版可以从当前链尖端同步新钱包，并跳过不必要的扫描。

## Warp Sync

Warp 是 Ywallet 开发者 Hanh 编写的同步引擎。Hanh 于 2024 年 9 月 6 日在 Zcash 社区论坛宣布该引擎开启早期体验，目的是替换 Ywallet 中的同步引擎。根据相关帖子，Warp 重新实现了试解密；在更新 witness 时，不再发送和哈希垃圾 note commitment；还使用服务器端垃圾交易过滤器，丢弃输出数量超过 32 个的交易。它还会把较大的区块区段拆分成更小的部分。

作者在自己的测试中使用本地服务器，在 Mac Air M1 上从 Sapling 激活开始同步一个钱包，用时约 5 分钟；没有启用垃圾交易过滤器时则用时 1 小时 26 分。论坛上一名用户报告称，使用远程服务器时，在一台 Intel i7 上用时约 8 分钟。在该测试中，过滤器还错误地丢弃了 7 笔交易，这说明了过滤所带来的取舍。这些数据来自开发者和用户，并非独立基准测试。请参阅 [论坛帖子](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) 和 [Warp Sync](https://ywallet.app/warp/)。

> Ywallet 已停止维护，也不会为 Ironwood 更新，因此现在不应安装这个钱包。它的后继项目是 Zkool，该项目称自己是 Ywallet 的后继者，并表示使用"Warp Sync 2"进行同步。速度说法来自开发者自身。

## Blaze Sync

Blaze Sync 由 Zecwallet 团队开发，从最新区块开始，反向扫描 blockchain。这样钱包就能先找到已花费的 note，再找到收到的 note，并在完整同步结束前让未花费的 note 可以使用。它还将同步阶段（下载区块、试解密和更新 witness）拆开并行运行，以占用更多内存和 CPU 换取速度。这是一个历史方案：2022 年 5 月，Zecwallet 的维护者宣布退居幕后，并表示如果没有新团队接手，钱包将在随后 6 个月内停止维护（[论坛帖子](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)）。2022 年 6 月，社区在 zingolabs 组织下推出了一个分支。

## DAGSync

DAGSync 是 Jack Grigg (str4d) 于 2022 年 7 月 20 日提出的钱包同步算法。钱包的交易构成有向无环图（DAG）：资金从源交易流经支出，最终形成未花费的 note。DAGSync 不再按顺序扫描整条链，而是从已知 note 沿着支出链追踪到钱包当前的未花费 note，并使用定向解密。其目标是尽早给出可花费余额的下限，之后再确定完整余额。发布该方案时，帖子称 ECC 核心团队正在 Zcash Rust crates 中实现此算法。帖子没有说明是否已上线，本页面也无法确认。请参阅 [原始帖子](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)。

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="由 5 个节点组成的有向无环图，节点标记为 a 到 e，箭头只向前指向，绝不会返回某个节点" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 秒区块会拖慢同步吗？

NU7 将目标区块时间从 75 秒缩短到 25 秒，因此钱包看到的区块数量增加到 3 倍。一项针对 25 秒提案发布的社区基准测试，在 iPhone 17 模拟器上使用 Zodl 的 Swift SDK（v0.18.1-beta），并以包含真实主网交易的模拟 lightwalletd 测量扫描时间。在 Orchard 操作数量相同的情况下，区块数量增加到 3 倍使扫描时间增加了约 18 毫秒（约 2%），作者据此认为扫描成本取决于操作数量，而非区块数量。作者是该提案的共同撰写者，测试使用模拟器而非真实设备，而且没有测量下载时间，因此应将其视为有限的测试结果（[HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)）。

## 除了加快扫描之外

加快扫描速度仍意味着钱包需要处理大量数据。两项工作尝试避免这种情况。

- **匿名检索。** Zcash Foundation 研究了 [匿名消息检索（OMR）](https://zfnd.org/oblivious-message-retrieval/)，以了解它能否解决影响钱包用户的近期性能问题。[隐私信息检索](/zcash-tech/private-information-retrieval)允许钱包获取某个项目，同时不让服务器知道它查询的是哪一项。
- **将支付详情移到链下。** [项目 Tachyon](/zcash-tech/project-tachyon) 提议停止使用 blockchain 传递支付密钥，这样钱包就完全不必进行试解密。该方案尚未上线。

Zcash Security 关于 [可扩展的私密消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)的帖子也阐述了同一问题。有些钱包还会下载所有备忘录数据，只排除属于某个地址的数据，以额外的资源消耗换取更好的隐私。

## 常见误解

- **以为服务器知道你的余额。** 服务器只负责发送紧凑区块。钱包会使用你自己的密钥在本地解密和解析区块。
- **过早停止同步。** 有些方法会在同步完成前让近期可花费的资金可以使用，但较早的历史记录和 note 可能仍在处理中。
- **拿 Zcash 的同步速度和透明链的同步速度比较。** 速度较慢可能是保护隐私所需的代价。钱包会自行完成本该由公开币种的服务器读取你的公开账户后代为完成的工作。

## 常见问题

<FaqItem q="为什么我的钱包同步要花这么长时间？">

钱包必须自行尝试解密屏蔽输出，所需工作量取决于链的规模，而不是你收到多少笔支付。如果钱包有一段时间没有打开，就需要补上更多数据。

</FaqItem>

<FaqItem q="同步时服务器会知道我的余额吗？">

不会。服务器会发送紧凑区块，但看不到哪些输出能由你的密钥解密。轻钱包服务器仍可观察到的信息，请参阅 [轻钱包节点](/zcash-tech/lightwallet-nodes)页面。

</FaqItem>

<FaqItem q="同步完成前可以花费资金吗？">

对于使用非线性扫描的钱包，可以，但只能花费钱包已经找到的 note。较早的历史记录可能仍在加载。

</FaqItem>

<FaqItem q="同步速度会变快吗？">

有多个团队正在努力改进同步速度，一些团队也会发布基准数据，但这些数据由项目自身提供。匿名检索和 Tachyon 等完全避免扫描的方法仍处于研究或提案阶段，尚未上线。

</FaqItem>

## 相关页面

- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 轻钱包所依赖的 lightwalletd 基础设施
- [查看密钥](/zcash-tech/viewing-keys) - 钱包用于检测和解密自身 note 的密钥
- [Pepper 同步](/zcash-tech/pepper-sync) - Zingo 的同步引擎，支持非线性扫描
- [隐私信息检索](/zcash-tech/private-information-retrieval) - 获取数据时不透露查询内容
- [项目 Tachyon](/zcash-tech/project-tachyon) - 一项取消试解密的提案
- [钱包起始区块高度](/using-zcash/wallet-birthday-height) - 恢复钱包时开始扫描的区块
- [FROST](/zcash-tech/frost) - 用于屏蔽 ZEC 的分布式签名权限

## 资源

- [Slipstream：GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync：面向图结构的 Zcash 钱包](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [匿名消息检索](https://zfnd.org/oblivious-message-retrieval/)
- [可扩展的私密货币需要可扩展的私密消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
