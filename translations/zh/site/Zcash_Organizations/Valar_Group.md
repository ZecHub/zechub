# Valar Group

**Valar Group** 是一个独立的工程团队，致力于 Zcash 扩容以及为 ZEC 持有者提供隐私治理。其主要项目包括 Shielded Vote（一种私密的币持有者投票系统），以及 [Zakura](/zcash-tech/zakura-node)，这是它与 Project Tachyon 共同领导开发的 Zcash 全节点。

<OrgLinks items='[{"label": "网站", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 概览

| | |
|---|---|
| **负责人** | Osmosis 的联合创始人 Dev Ojha |
| **重点** | 私密的币持有者治理、全节点软件、钱包同步和网络扩容 |
| **主要项目** | Shielded Vote、Zakura、私有信息检索（PIR） |
| **合作方** | Project Tachyon、ZODL、Zcash Foundation 和 Shielded Labs |

Valar Group 作为独立贡献者参与工作，并不拥有该协议。协议变更仍需经过 ZIP、实现、审查和社区信号等流程。它的职责是设计、构建并发布让这些流程切实可行的系统。

## Shielded Vote

Zcash 没有自动的链上治理。币持有者投票是咨询性信号，会纳入更广泛的粗略共识流程。Valar Group 构建了 **Shielded Vote**，让持有者可以使用屏蔽余额投票，而不必透露身份或持有数量。

简要来说，它的运作方式如下：

- **每个 ZEC 一票。** 在快照高度持有的每个 Ironwood ZEC 都计为一票。投票者需证明自己在该高度持有未花费余额，并创建由独立治理密钥控制的投票 note。
- **加密金额。** 每张选票会拆分成 16 份加密份额，并在随机时间发送到提交服务器，因此无法将选票与其背后的 note 关联起来。金额通过同态加密进行汇总。
- **隐私证明。** 系统使用私有信息检索来证明某个 note 尚未花费，而不泄露其 nullifier。论坛帖子称，Zellic 已对 PIR 组件进行审计。
- **共同控制。** 在提议的设计中，由 Project Tachyon、Zcash Foundation、ZODL、Shielded Labs 和 Valar Group 的代表组成的 2/5 协调员多签负责创建投票轮次并接纳验证者。至少有 10 位验证者运行该链并持有解密密钥的份额，且需要达到其中三分之二的门槛才能解密最终计票结果，因此没有任何一方能够读取单独的选票。

### NU7 投票

Valar Group 的系统在 2026 年运行了 NU7 币持有者投票。只有在 8 月 24 日快照时于 Ironwood 中可花费的 ZEC 才能投票，投票时间为 8 月 25 日至 9 月 14 日。约 360 万符合资格的 ZEC 中，近 240 万参与了投票，超过了 100 万 ZEC 的参与门槛。请参阅 [屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)，了解投票结果及参与方式。

## Zakura

**Zakura** 是一个基于 Zebra 代码库构建、且兼容其共识规则的 Zcash 全节点。Valar Group 和 Project Tachyon 共同领导该项目。1.0.0 版本于 2026 年 7 月 15 日发布，早于 zcashd 于 7 月 18 日停止维护。它支持 Ironwood，提供遵循 zcashd 接口的兼容模式，并且可以从快照启动。请参阅 [Zakura 节点](/zcash-tech/zakura-node)了解其功能和设置方法，并参阅 [全节点](/zcash-tech/full-nodes)了解它与 Zebra 的比较。

## 私有信息检索

屏蔽钱包需要扫描大量链数据。Valar Group 构建 PIR 服务和库，使钱包无需下载整个 nullifier 集合，也无需透露自己关注哪些 note，就能获取所需证明。PIR 是 Shielded Vote 的核心组成部分，目标是更广泛地加快隐私钱包同步。

## Ironwood

在 Orchard 漏洞之后，Project Tachyon、Valar Group 和 ZODL 协助制定了 [Ironwood](/zcash-tech/ironwood) 的架构、编写其共识规则并完成形式化验证工作。Shielded Labs 和 Zcash Foundation 也参与其中，基金会则在 Zebra 中实现了 Ironwood。

## 相关页面

- [Zakura 节点](/zcash-tech/zakura-node)：Valar Group 共同领导开发的全节点
- [屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)：投票的运作方式及参与方法
- [Project Tachyon](/zcash-tech/project-tachyon)：Valar Group 参与的扩容工作
- [Shielded Labs](/zcash-organizations/shielded-labs)：Shielded Vote 多签中的 5 个组织之一
- [ZODL](/zcash-organizations/zodl)：Shielded Vote 多签中的另一个组织

## 来源

- [币持有者投票链](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925)，Zcash 社区论坛，2026 年 8 月
- [Zcash 第三季度报告：Zakura 上线，隐私 pool 供应量回升至 29%](https://www.techflowpost.com/en-US/article/34628)，TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/)，Shielded Labs
