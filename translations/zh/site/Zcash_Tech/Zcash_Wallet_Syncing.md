<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 钱包[wallet]同步

> 同步是钱包找到自己的屏蔽[shielded]资金的过程。同步速度较慢，因为Zcash不能让服务器代为查找，所以每个钱包都必须自己完成部分工作。

## 简而言之

- 服务器无法像查询 Bitcoin 那样查询屏蔽余额，因为屏蔽交易[transaction]会隐藏详细信息。
- 轻钱包从lightwalletd等服务器下载小型紧凑区块[block]，然后用自己的密钥在本地解密相关数据。
- 解密和处理这些区块需要时间，因此钱包会采用更快的策略，让你尽早进行支付[payment]。
- 这些策略大多以额外的内存或处理能力换取速度。

## 为什么同步很难

Zcash使用零知识[zero-knowledge]证明[proof]向外部隐藏交易详情。可以把链想象成一个装满上锁箱子的巨大邮件分拣室。对于透明[transparent]币，工作人员能读标签，告诉你哪些箱子属于你。对于Zcash，标签是隐藏的，所以你的钱包必须拿着自己的密钥，悄悄地逐个尝试这些箱子。

轻钱包不会存储完整的 blockchain。它依赖服务器，但服务器看不到交易详情，因此无法回答"我的余额是多少？"。Zcash通过以下方式分担这项工作：

1. **紧凑区块。** lightwalletd等服务器从全节点[full node]获取数据，只保留钱包识别自身交易所需的信息。这些紧凑区块比完整区块小得多。
2. **本地解密。** 钱包下载紧凑区块，并尝试用自己的密钥解密每个屏蔽输出。能够解密的就是它的支付。这称为试解密。
3. **本地记账。** 要花费一个 note，钱包还会保存一份见证，即证明该 note 位于 commitment 树中的证明。保持见证为最新状态也是同步工作的一部分。

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="一棵 Merkle 树：8 笔交易分别进行哈希，然后两两组合，最终生成单个根哈希" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

即使是紧凑区块也需要时间处理，尤其是区块中包含许多交易时。下面介绍的每种方法都是缩短等待时间的不同途径。服务器端的内容请参见[轻钱包节点](/zcash-tech/lightwallet-nodes)。

## 方法一览

| 方法 | 核心思路 | 应用位置 | 状态 |
|---|---|---|---|
| 非线性扫描和同步前花费 | 优先扫描最有可能包含可花费 note 的范围 | Zcash Android SDK（不稳定功能）、Zingo的[Pepper同步](/zcash-tech/pepper-sync) | Pepper Sync 已发布；SDK 功能在其 README 中仍处于开发阶段 |
| Slipstream | 并行获取区块、使用稀疏 commitment 树，并采用延迟写入持久化 | 由 Znewco（Zodl背后的公司）发布（AGPL-3.0） | 已发布，基准数据由项目自行报告 |
| Warp Sync | 重新实现试解密、降低见证更新成本，并采用服务器端垃圾信息过滤器 | Ywallet和Zkool（"Warp Sync 2"） | Ywallet已不再维护；Zkool的说法由其自行提出 |
| Blaze Sync | 从最新区块开始向前扫描，并并行运行同步阶段 | Zecwallet | 历史项目：其维护者于 2022 年退下 |
| DAGSync | 从已知 note 出发，沿着支付链追踪当前未花费的 note | Jack Grigg 于 2022 年 7 月提出的方案 | 方案；尚未确认是否已落地 |
| 匿名检索 | 获取自己的数据，同时隐藏检索内容 | [PIR](/zcash-tech/private-information-retrieval)、[Tachyon](/zcash-tech/project-tachyon)、OMR | 研究中 |

## 同步前花费和非线性扫描

同步前花费可以让你在打开钱包后很快花费资金，无需等待完整同步。它通过按非线性顺序扫描区块实现。钱包不会从最旧区块开始按顺序处理整条链，而是扫描多个范围，通常会在较旧区块仍在下载时查找近期交易。如果找到近期未花费的 note，该 note 就能立即用于支付。代价是需要更多一些内存和处理能力。

Zcash Android SDK README 在其不稳定功能中列出了"同步前花费"算法，并说明其紧凑区块处理器会按非线性顺序处理来自lightwalletd服务器的区块，同时指出此功能仍在开发中。同一份 README 还载有停止支持通知，称 4.0.0 版是该 SDK 的最终版本，因此请确认你的钱包使用的是哪个 SDK。

Zingo的[Pepper同步](/zcash-tech/pepper-sync)是这一思路的已发布实现。它的 crate 为区块范围设定优先级，并优先扫描最高优先级的范围，而且支持暂停和恢复。

## Slipstream

Slipstream是一个开源的Zcash轻钱包同步引擎，使用Rust编写，由 Znewco, Inc.（Zcash Open Development Lab）在GitHub上的 zodl-inc 组织下维护。它将密码学和钱包逻辑交由未经修改的librustzcash crates 处理，自身负责协调工作：并行获取区块、使用稀疏 commitment 树、延迟写入持久化、追踪链顶端，以及Tor传输策略。README 称它生成的钱包数据库与参考路径生成的相同。

README 收录了一个钱包在 4 台设备上的基准数据。在搭载 M4 芯片的 MacBook Pro 上，同步约需 20 秒，而参考 SDK 需 22 分 30 秒；在 2016 款 iPad 上，同步需 4 分 43 秒，而参考 SDK 需 1 小时 4 分钟。这些是项目自己的测量结果，并非独立测试，且结果取决于钱包和设备。该项目采用 AGPL-3.0-only 许可证，也提供商业许可证。

此外，ZecHub于 2026 年 6 月 25 日发布的新闻简报称，Zodl 3.6.0 可以从当前链顶端同步新钱包，并跳过不必要的扫描。

## Warp Sync

Warp 是Ywallet开发者 Hanh 制作的同步引擎，并于 2024 年 9 月 6 日在Zcash社区论坛宣布开放早期使用，旨在替换Ywallet中的引擎。根据这些帖子，它重新实现了试解密，不再为了更新见证而发送和计算垃圾 note commitment 的哈希值，并使用服务器端垃圾信息过滤器，丢弃包含超过 32 个输出的交易。它还会将较大的区块范围拆分成更小的部分。

在作者自己的测试中，使用本地服务器在搭载 M1 芯片的 Mac Air 上，从Sapling激活开始同步钱包约需 5 分钟；若不使用垃圾信息过滤器，则需 1 小时 26 分钟。一位论坛用户报告称，在搭载Intel i7 的设备上使用远程服务器，耗时约 8 分钟。在该测试中，过滤器还错误地丢弃了 7 笔交易，体现了过滤带来的权衡。这些数据来自开发者和一位用户，并非独立基准测试。请参阅[论坛帖子](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722)和[Warp Sync](https://ywallet.app/warp/)。

> Ywallet已不再维护，也不会针对Ironwood进行更新，因此现在不应安装这个钱包。它的后继项目是Zkool，该项目称自己是Ywallet的后继者，并表示会使用"Warp Sync 2"同步。速度方面的说法来自开发者自己。

## Blaze Sync

Blaze Sync 由 Zecwallet 团队开发，会从最新区块开始向后扫描。这样钱包可以先找到已花费的 note，再找到已接收的 note，并在完整同步完成前提供未花费的 note。它还将同步阶段（下载区块、试解密和更新见证）分开并行运行，以牺牲更多内存和 CPU 来换取速度。这是一个历史项目：2022 年 5 月，Zecwallet 的维护者宣布退下，并表示如果没有新团队接手，钱包将在接下来的 6 个月内停止维护（[论坛帖子](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)）。2022 年 6 月，社区在 zingolabs 组织下发布了一个分支。

## DAGSync

DAGSync 是 Jack Grigg（str4d）于 2022 年 7 月 20 日提出的钱包同步算法。钱包的交易会构成一个有向无环图（DAG）：资金从源交易流经花费，最终到达未花费的 note。DAGSync 不会线性扫描整条链，而是从已知 note 出发，沿着支付链追踪钱包当前未花费的 note，并使用定向解密。目标是尽早给出可花费余额的下限，随后再确定完整余额。该方案发布时，帖子称ECC核心团队正在Zcash Rust crates 中实现它。帖子没有说明它是否已经发布，本页面也无法确认。请参阅[原帖](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)。

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="一个有向无环图，包含 5 个节点（a 到 e），箭头只向前指向，绝不会返回某个节点" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## 25 秒区块会拖慢同步吗？

NU7将目标区块时间从 75 秒缩短到 25 秒，因此钱包会看到数量变为 3 倍的区块。针对 25 秒方案发布的一项社区基准测试，在 iPhone 17 模拟器上使用Zodl的 Swift SDK（v0.18.1-beta）测量了扫描时间，测试采用带有真实主网交易的模拟lightwalletd。在Orchard操作数量相同的情况下，区块数量变为 3 倍使扫描时间增加了约 18 毫秒（约 2%），作者据此得出结论：扫描成本取决于操作数量，而非区块数量。该作者参与撰写了这项方案，测试使用的是模拟器而非真实设备，也没有测量下载时间，因此应将其视为有限结果（[HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)）。

## 不止于加快扫描

即使扫描速度更快，钱包仍需处理大量数据。两类工作试图避免这种情况。

- **匿名检索。** Zcash Foundation一直在研究[匿名消息检索（OMR）](https://zfnd.org/oblivious-message-retrieval/)，以探究它能否解决近期影响钱包用户的性能问题。[隐私信息检索](/zcash-tech/private-information-retrieval)允许钱包获取某个项目，而不让服务器知道它取的是哪一项。
- **将支付详情移出链上。** [Project Tachyon](/zcash-tech/project-tachyon)旨在停止通过 blockchain 传递支付秘密，这样钱包就完全不必进行试解密。该方案尚未上线。

Zcash Security 关于[可扩展的私密消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)的文章阐述了同一问题。有些钱包还会下载除属于某个地址之外的所有备忘录[memo]数据，这能提升隐私，但代价是消耗更多资源。

## 常见误区

- **以为服务器知道你的余额。** 服务器只负责传送紧凑区块。你的钱包会用自己的密钥在本地解密并解析这些区块。
- **过早停止同步。** 有些方法会在同步完成前提供近期可花费的资金，但较早的历史记录和 note 可能仍在处理中。
- **将Zcash同步与透明链同步作比较。** 较慢的处理过程可能是维护隐私所要付出的代价。钱包会自己完成本该由公开币服务器读取你的公开账户信息来完成的工作。

## 常见问题

<FaqItem q="为什么我的钱包同步要花这么长时间？">

钱包必须自行尝试解密屏蔽输出，所需工作量取决于链的大小，而不是你收到的支付数量。长时间未打开的钱包需要补上的数据更多。

</FaqItem>

<FaqItem q="同步时服务器会知道我的余额吗？">

不会。服务器会发送紧凑区块，但看不到哪些输出能被你解密。轻钱包服务器仍然可能观察到的信息，请参见[轻钱包节点](/zcash-tech/lightwallet-nodes)页面。

</FaqItem>

<FaqItem q="同步完成前我可以花费资金吗？">

对于采用非线性扫描的钱包，可以，但只能花费钱包已经找到的 note。较早的历史数据可能仍在加载。

</FaqItem>

<FaqItem q="同步会变快吗？">

多个团队正在为此努力，有些团队会发布基准数据，但这些数据都是项目自行提供的。匿名检索和Tachyon等无需扫描的方法仍处于研究或提案阶段，尚未上线。

</FaqItem>

## 相关页面

- [轻钱包节点](/zcash-tech/lightwallet-nodes) - 轻钱包所依赖的lightwalletd基础设施
- [查看密钥](/zcash-tech/viewing-keys) - 钱包用来检测和解密自己的 note 的密钥
- [Pepper同步](/zcash-tech/pepper-sync) - Zingo的同步引擎，支持非线性扫描
- [隐私信息检索](/zcash-tech/private-information-retrieval) - 获取数据而不透露你请求的内容
- [Project Tachyon](/zcash-tech/project-tachyon) - 一项旨在移除试解密的提案
- [FROST](/zcash-tech/frost) - 用于屏蔽ZEC的分布式签名权限

## 资源

- [Slipstream：关于GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync：面向图感知Zcash钱包](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [匿名消息检索](https://zfnd.org/oblivious-message-retrieval/)
- [可扩展的私密货币需要可扩展的私密消息传递](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
