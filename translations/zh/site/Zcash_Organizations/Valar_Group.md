# Valar Group

**Valar Group** 是一个独立的工程团队，致力于Zcash扩容（scaling）以及为ZEC持有者提供私密治理。其主要项目包括屏蔽投票（Shielded Vote），一种私密的币持有者投票系统，以及[Zakura](/zcash-tech/zakura-node)，这是它与 Project Tachyon共同牵头开发的Zcash全节点（full node）。

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 一览

| | |
|---|---|
| **负责人** | Osmosis联合创始人 Dev Ojha |
| **重点领域** | 私密币持有者治理、全节点软件、钱包同步和网络扩容 |
| **主要项目** | 屏蔽投票、Zakura、私有信息检索（PIR） |
| **合作方** | Project Tachyon、ZODL、Zcash Foundation和Shielded Labs |

Valar Group作为独立贡献者开展工作，并不拥有该协议。协议变更仍需经过 ZIP 提案、实现、审查和社区信号征集。它的职责是设计、构建并发布让这些流程切实可行的系统。

## 屏蔽投票

Zcash没有自动化的链上（on-chain）治理机制。币持有者投票是建议性信号，会纳入更广泛的粗略共识流程。Valar Group构建了**屏蔽投票**系统，让持有者无需透露身份或持有数量，就能使用屏蔽余额进行投票。

简要来说，运作方式如下：

- **一枚ZEC，一票。** 在快照高度持有的每个IronwoodZEC都计为一票。投票者需要证明（proof）自己在该高度持有未花费余额，并创建一个由独立治理密钥控制的投票 note。
- **加密金额。** 每张选票会拆分成 16 份加密份额，并在随机时间发送到提交服务器，因此无法将选票与其背后的 note 关联起来。金额通过同态加密相加。
- **私密证明。** 系统使用私有信息检索来证明某个 note 尚未花费，而不透露其 nullifier。论坛帖子称，Zellic 对 PIR 组件进行了审计。
- **共同控制。** 在提议的设计中，由 Project Tachyon、Zcash Foundation、ZODL、Shielded Labs和Valar Group各派代表组成的 2/5 协调者多重签名负责创建投票轮次并接纳验证者。至少有 10 名验证者运行这条链并持有解密密钥份额，且需要其中三分之二达到门槛才能解密最终计票结果，因此没有任何一方能够读取单独的投票。

### NU7投票

Valar Group的系统在 2026 年运行了NU7币持有者投票。只有在 8 月 24 日快照时可在Ironwood中花费的ZEC才能投票，投票时间为 8 月 25 日至 9 月 14 日。约 360 万枚符合资格的ZEC中，近 240 万枚参与了投票，超过了 100 万枚的ZEC参与门槛。请参阅[屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)，了解投票决定的事项以及参与方式。

## Zakura

**Zakura** 是一个基于Zebra代码库构建、并兼容其共识规则的Zcash全节点。Valar Group和 Project Tachyon共同牵头开发该项目。1.0.0 版本于 2026 年 7 月 15 日发布，早于zcashd于 7 月 18 日停止维护的时间。它支持Ironwood，提供可遵循zcashd接口的兼容模式，并且可以从快照启动。请参阅[Zakura节点](/zcash-tech/zakura-node)了解功能和设置，并参阅[全节点](/zcash-tech/full-nodes)了解它与Zebra的比较。

## 私有信息检索

屏蔽钱包需要扫描大量链数据。Valar Group构建 PIR 服务和库，让钱包能够获取所需的证明，而无需下载整个 nullifier 集合，也不会透露它关注哪些 note。PIR 是屏蔽投票的核心组成部分，目标还包括全面加快私密钱包同步。

## Ironwood

在Orchard漏洞之后，Project Tachyon、Valar Group和ZODL协助制定了[Ironwood](/zcash-tech/ironwood)的架构，编写了其共识规则并开展了形式化验证工作。Shielded Labs和Zcash Foundation也参与其中，而基金会则在Zebra中实现了Ironwood。

## 相关页面

- [Zakura节点](/zcash-tech/zakura-node)：全节点 Valar Group共同牵头
- [屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)：投票如何运作以及如何投票
- [项目 Tachyon](/zcash-tech/project-tachyon)：该扩容工作 Valar Group与之合作
- [Shielded Labs](/zcash-organizations/shielded-labs)：屏蔽投票多重签名中的5个组织之一
- [ZODL](/zcash-organizations/zodl)：屏蔽投票多重签名中的另一个组织

## 资料来源

- [币持有者投票链](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925)，Zcash社区论坛，2026 年 8 月
- [Zcash第三季度报告：Zakura上线，隐私池供应量回升至 29%](https://www.techflowpost.com/en-US/article/34628)，TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/)，Shielded Labs
