<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 钱包同步

> 同步是钱包查找自身屏蔽资金的方式。同步速度很慢，因为 Zcash 不能让服务器代为查找，所以每个钱包都必须自己完成一部分工作。

## 简而言之

- 服务器无法像查询 Bitcoin 那样查询屏蔽余额，因为屏蔽交易会隐藏详细信息。
- 轻钱包会从 lightwalletd 等服务器下载小型紧凑区块，并在本地用自己的密钥解密相关数据。
- 解密和处理这些区块需要时间，因此钱包会采用更快的策略，让你能尽早使用资金。
- 这些策略大多以增加内存或处理能力为代价来换取速度。

## 为什么同步很困难

Zcash 使用零知识证明来向外界隐藏交易详情。可以把链想象成一个装满上锁盒子的巨大邮件室。对于透明币，工作人员可以读取标签，告诉你哪些盒子属于你。对于 Zcash，标签是隐藏的，所以你的钱包必须拿着密钥，悄悄地逐个尝试这些盒子。

轻钱包不会存储完整的 blockchain。它依赖服务器，但服务器看不到交易详情，因此无法回答"我的余额是多少？"。Zcash 通过拆分工作来解决这个问题：

1. **紧凑区块。** lightwalletd 等服务器从全节点获取数据，只保留钱包识别自身交易所需的内容。这些紧凑区块比完整区块小得多。
2. **本地解密。** 钱包下载紧凑区块，并尝试用自己的密钥解密每个屏蔽输出。成功解密的就是它的支付。这就是试探式解密。
3. **本地记账。** 要花费一个 note，钱包还需要保存一个 witness，即证明该 note 位于 commitment 树中的证明。保持 witness 为最新状态也是同步工作的一部分。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="一个 Merkle 树：8 笔交易分别进行哈希，然后两两组合，最终得到一个根哈希" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

即使是紧凑区块也需要时间处理，尤其是区块中包含许多交易时。下面介绍的每种方法都是缩短等待时间的不同方式。服务器端的相关内容请参阅 [轻钱包节点](/zcash-tech/lightwallet-nodes)。

## 方法一览

| 方法 | 核心思路 | 应用场景 | 状态 |
|---|---|---|---|
| 非线性扫描与同步前花费 | 优先扫描最有可能包含可花费 note 的区间 | Zcash Android SDK（不稳定功能），Zingo 的 [Pepper 同步](/zcash-tech/pepper-sync) | Pepper Sync 已发布；SDK 功能在其 README 中仍标记为开发中 |
| Slipstream | 并行获取区块、使用稀疏 commitment 树，并采用延迟写入持久化 | 由 Znewco 发布，该公司是 Zodl 的开发方（AGPL-3.0） | 已发布，基准测试数据由项目方自行报告 |
| Warp Sync | 重新实现试探式解密、降低 witness 更新成本，并添加服务器端垃圾信息过滤器 | Ywallet，以及 Zkool（"Warp Sync 2"） | Ywallet 已不再维护；Zkool 的说法由其自行提出 |
| Blaze Sync | 从最新区块向后扫描，并并行运行同步阶段 | Zecwallet | 历史方案：维护者于 2022 年退出 |
| DAGSync | 从已知 note 开始，沿着支出链追踪到当前未花费的 note | Jack Grigg 于 2022 年 7 月提出的方案 | 提案；尚未确认是否已投入使用 |
| 匿名检索 | 仅获取自己的数据，同时隐藏查询内容 | [PIR](/zcash-tech/private-information-retrieval)、[Tachyon](/zcash-tech/project-tachyon)、OMR | 研究中 |

## 同步前花费与非线性扫描

同步前花费让你在打开钱包后不必等待完整同步，就能很快花费资金。它通过按非线性顺序扫描区块来实现。钱包不会从最旧区块开始一路处理到最新区块，而是扫描多个区间，通常会在较旧区块仍在下载时查找近期交易。如果找到近期未花费的 note，该 note 就能立即用于支付。代价是需要多一些内存和处理能力。

Zcash Android SDK README 在不稳定功能列表中列出了"同步前花费"算法，说明其紧凑区块处理器会以非线性顺序处理来自 lightwalletd 服务器的区块，并指出该功能仍在开发中。同一 README 还附有停止支持通知，称 4.0.0 版是 SDK 的最终版本，因此请确认你的钱包使用的是哪个 SDK。

Zingo 的 [Pepper 同步](/zcash-tech/pepper-sync) 是这一思路的已发布实现。它的 crate 会为区块区间设定优先级，并优先扫描优先级最高的区间；扫描过程可以暂停和恢复。

## Slipstream

Slipstream 是一款面向 Zcash 轻钱包的开源同步引擎，由 Znewco, Inc.（Zcash Open Development Lab）使用 Rust 编写，并由其在 GitHub 上的 zodl-inc 组织维护。它将密码学和钱包逻辑交给未经修改的 librustzcash crates 处理，负责协调各项工作：并行获取区块、使用稀疏 commitment 树、延迟写入持久化、跟随链尖端，以及执行 Tor 传输策略。README 称它生成的钱包数据库与参考实现路径生成的数据库相同。

README 提供了在 4 台设备上使用一个钱包进行的基准测试数据。在搭载 M4 芯片的 MacBook Pro 上，同步耗时约 20 秒，而参考 SDK 耗时 22 分 30 秒；在 2016 款 iPad 上，同步耗时 4 分 43 秒，而参考 SDK 耗时 1 小时 4 分钟。这些数据是项目方自行测量的，并非独立测试，而且会因钱包和设备而异。该项目仅采用 AGPL-3.0 许可证，也提供商业许可证。

此外，2026 年 6 月 25 日的一份 ZecHub 新闻简报报道称，Zodl 3.6.0 版可以从当前链尖端同步新钱包，并跳过不必要的扫描。

## Warp Sync

Warp 是由 Ywallet 的开发者 Hanh 开发的同步引擎，于 2024 年 9 月 6 日在 Zcash 社区论坛宣布进入抢先体验，旨在取代 Ywallet 中的同步引擎。根据相关帖子，它重新实现了试探式解密，不再为了更新 witness 而发送和哈希垃圾 note commitment，并采用服务器端垃圾信息过滤器，丢弃输出数量超过 32 个的交易。它还会把包含大量区块的区间拆分成较小的部分。

在作者自己的测试中，使用本地服务器和 Mac Air M1，从 Sapling 激活区块开始同步钱包耗时约 5 分钟；不启用垃圾信息过滤器则需要 1 小时 26 分钟。一位论坛用户报告称，在使用远程服务器的 Intel i7 上，同步耗时约 8 分钟。在该测试中，过滤器还错误地丢弃了 7 笔交易，这说明过滤需要付出代价。这些数据来自开发者和用户，并非独立基准测试。请参阅[论坛帖子](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722)和[Warp Sync](https://ywallet.app/warp/)。

> Ywallet 已不再维护，也不会针对 Ironwood 更新，因此现在不建议安装这个钱包。它的后继者是 Zkool，该项目自称是 Ywallet 的后继者，并表示其同步采用"Warp Sync 2"。有关速度的说法来自开发者自己。

## Blaze Sync

Blaze Sync 由 Zecwallet 团队开发，通过从最新区块开始向后扫描 blockchain。这样，钱包就能先找到已花费的 note，再找到收到的 note，并在完整同步完成前让未花费的 note 可供使用。它还将同步阶段（下载区块、试探式解密和更新 witness）相互解耦并并行运行，以增加内存和 CPU 消耗为代价换取速度。这属于历史方案：2022 年 5 月，Zecwallet 的维护者宣布退出，并表示如果没有新团队接手，该钱包将在随后 6 个月内停止维护（[论坛帖子](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)）。2022 年 6 月，社区在 zingolabs 组织下创建了一个分支。

## DAGSync

DAGSync 是 Jack Grigg（str4d）于 2022 年 7 月 20 日提出的一种钱包同步算法。钱包的交易构成一个有向无环图（DAG）：资金从源头交易流经支出，最终成为未花费的 note。DAGSync 不会线性扫描链，而是通过定向解密，沿着支出链从已知 note 追踪到钱包当前未花费的 note。其目标是尽早给出可供花费的余额下限，之后再确定完整余额。该方案发布时，帖子称 ECC 核心团队正在 Zcash Rust crates 中实现它。帖子未说明该功能是否已发布，本页面也无法确认。请参阅[原帖](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)。

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="一个有 5 个节点（a 到 e）的有向无环图，箭头只向前指，不会返回某个节点" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 秒区块会拖慢同步吗？

NU7 将目标区块时间从 75 秒缩短到 25 秒，因此钱包看到的区块数量增加到原来的 3 倍。一项针对 25 秒方案发布的社区基准测试，使用 iPhone 17 模拟器和 Zodl 的 Swift SDK（v0.18.1-beta）测量扫描时间，并采用包含真实主网交易的模拟 lightwalletd。在 Orchard 操作数量不变的情况下，区块数量增加到 3 倍只让扫描时间增加约 18 毫秒（约 2%），作者据此得出结论：扫描成本取决于操作数量，而不是区块数量。作者参与撰写了该方案，测试使用的是模拟器而非真实硬件，也没有测量下载时间，因此这只是有限的测试结果（[HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)）。

## 扫描提速之外

即使扫描速度更快，钱包仍需处理大量数据。两项工作尝试避免这一点。

- **匿名检索。** Zcash Foundation 已研究 [匿名消息检索（OMR）](https://zfnd.org/oblivious-message-retrieval/)，以了解它能否解决影响钱包用户的近期性能问题。[隐私信息检索](/zcash-tech/private-information-retrieval)让钱包可以在不让服务器知道所取内容的情况下获取某个项目。
- **将支付详情移至链下。** [项目 Tachyon](/zcash-tech/project-tachyon) 提议不再使用 blockchain 来传递支付秘密，这样钱包就完全不需要进行试探式解密。该方案尚未上线。

Zcash Security 关于[可扩展的隐私消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)的文章也从同一角度讨论了这个问题。一些钱包还会下载除属于某个地址以外的所有备忘录数据，这会改善隐私，但需要消耗更多资源。

## 常见误区

- **以为服务器知道你的余额。** 服务器只负责传送紧凑区块。你的钱包会用自己的密钥在本地解密并解析这些区块。
- **过早停止同步。** 有些方法会在同步完成前让近期可花费的资金可用，但较早的历史记录和 note 可能仍在处理中。
- **拿 Zcash 同步与透明链同步作比较。** 速度较慢可能是保护隐私所付出的代价。钱包需要自行完成公开币服务器通过公开读取账户信息来完成的工作。

## 常见问题

<FaqItem q="为什么我的钱包同步要花这么长时间？">

钱包必须自行尝试解密屏蔽输出，所需工作量取决于链的规模，而不是你收到的支付笔数。长时间未打开的钱包需要补同步更多内容。

</FaqItem>

<FaqItem q="同步时服务器会知道我的余额吗？">

不会。服务器发送紧凑区块，但看不到哪些输出能被你的钱包解密。关于轻钱包服务器仍可观察到哪些信息，请参阅[轻钱包节点](/zcash-tech/lightwallet-nodes)页面。

</FaqItem>

<FaqItem q="同步完成前我能花费资金吗？">

对于采用非线性扫描的钱包，可以，但只能花费钱包已经找到的 note。较早的历史记录可能仍在加载。

</FaqItem>

<FaqItem q="同步速度会变快吗？">

多个团队正在开展相关工作，有些团队也发布了基准测试数据，但这些数据都来自项目方自己。匿名检索和 Tachyon 等完全避免扫描的方法目前仍处于研究或提案阶段，尚未上线。

</FaqItem>

## 相关页面

- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 轻钱包依赖的 lightwalletd 基础设施
- [查看密钥](/zcash-tech/viewing-keys) - 钱包用来检测和解密自身 note 的密钥
- [Pepper 同步](/zcash-tech/pepper-sync) - Zingo 的同步引擎，采用非线性扫描
- [隐私信息检索](/zcash-tech/private-information-retrieval) - 在不透露查询内容的情况下获取数据
- [项目 Tachyon](/zcash-tech/project-tachyon) - 一项取消试探式解密的提案
- [FROST](/zcash-tech/frost) - 屏蔽 ZEC 的分布式签名授权

## 资源

- [Slipstream：GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync：支持图结构的 Zcash 钱包](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [匿名消息检索](https://zfnd.org/oblivious-message-retrieval/)
- [可扩展的隐私货币需要可扩展的隐私消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
