<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 项目 Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## 简要说明

- 目前，屏蔽钱包（shielded wallet）必须尝试解密 blockchain 中很大一部分数据，才能找到属于自己的支付。这是屏蔽同步（shielded syncing）速度缓慢的主要原因。
- Tachyon 用**不经意同步（oblivious synchronization）**取而代之：钱包可以获取所需数据，而无需扫描所有内容，也无需向服务器透露自己查询了哪些部分。
- 它还将支付详情从 blockchain 移到支付请求本身，从而简化协议，并让钱包承担更多责任。
- 这是一项提案，而非已发布的功能；它需要投入与 Sapling 网络升级同等规模的工程工作。

## Tachyon 要解决的问题

Zcash 会隐藏一笔支付的接收对象。这正是它的核心目的，但也带来了一个棘手的问题：如果没人能知道一笔支付属于谁，你自己的钱包该如何找到属于你的支付？

在 Bitcoin 中，这很简单。地址是公开的，因此钱包可以向服务器询问"发送到这个地址的支付有哪些？"，并得到答案。Zcash 钱包无法提出这个问题，因为这样做会准确泄露出屏蔽池旨在隐藏的信息。

因此，Zcash采用了不同的方法。发送方会加密支付详情，并将其放入交易本身。然后，你的钱包会逐一处理链上的交易，并尝试解密每一笔。几乎所有尝试都会失败，少数成功的就是你的支付。这称为**试探解密（trial decryption）**。这种方式既私密又正确，但速度很慢。

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

问题在于，这项工作取决于什么。钱包所需的工作量取决于链的大小，而不是你收到的支付数量。从未收到过支付的人，所需的工作量几乎和每天都会收到支付的人一样多。随着 Zcash 增长，所有人的情况都会越来越糟。正如提案所说，这种方式"根本无法扩容"。

## Tachyon 的改变

Tachyon 从根本上解决了这个问题：它不再使用 blockchain 作为支付秘密的传递渠道。

相反，你需要的详情会通过带外渠道，随支付请求本身传递。支付请求、URI 或二维码会携带过去加密后写入交易的信息。Sean Bowe将此描述为：首次在 Zcash 屏蔽协议中采用**带外支付（out-of-band payments）**。链不再携带这些信息后，钱包就无需再搜索它们，试探解密问题也随之消失。

钱包仍需了解当前链状态才能进行支付。这是设计的另一半，即**不经意同步**：钱包可以获取特定所需数据，同时不向服务器透露自己查询了哪些数据。

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## 对钱包用户意味着什么

- **同步耗时不再随链的增长而增加。** 钱包追赶最新状态所需的时间将取决于你的活动，而不是 Zcash 的大小。
- **支付方式会更像把账单递给对方。** 支付请求会携带接收方所需的信息，因此发送方与接收方之间的交互会比现在更加重要。
- **钱包将承担更多责任。** 链上不再保存你支付详情的加密副本，因此丢失钱包数据的影响会更大。备份和恢复将不再是协议功能，而是钱包软件必须妥善处理的事项。
- **一些熟悉的部分将移位。** Tachyon会将密钥多样化、viewing key 和支付地址从核心协议中移出，交由钱包层处理。这是提案中影响较大的一项内容，目前仍在讨论中。

## 提案发布后发生了什么

| 日期 | 事件 |
|---|---|
| 2025年4月2日 | Sean Bowe发布提案，[Tachyon：通过不经意同步扩容 Zcash](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 2025年5月15日 | 后续文章[Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/)探讨了共识和协议方面的影响 |
| 2026年7月 | [Zakura](/zcash-tech/zakura-node)发布。这是由 Tachyon 团队和 Valar Group 联合构建的全节点 |
| 2026年9月17日 | 商定的 NU7 范围不包括 Tachyon（[ZIP 259](https://zips.z.cash/zip-0259)） |
| 2026年9月28日 | Udon 是一项最初为 Tachyon 开发的组件，现已发布至 Zakura Common，这是一个共享的密码学库（[CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)） |
| 2026年11月6日 | NU7在区块高度 3,543,405 激活，目标区块时间为 25 秒，且未引入新的交易格式（[CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)） |

CoinDesk 关于 Udon 发布的报告谨慎说明了它的局限：报告指出，Udon 并未证明 Tachyon 的速度；在考虑激活之前，这项升级仍需进一步开发并接受安全审查。同一份报告还介绍了 Sean Bowe 和 Dev Ojha 设定的长期目标：每秒处理超过 50,000 笔私密支付。

根据 BigGo Finance 对 Bowe 和 Ojha 相关发言的摘要（一则二手消息来源），计划分为 3 个部分：采用递归证明，让节点每个区块只需验证一个证明，而不是为每笔屏蔽交易验证一个证明；压缩 nullifier 集合；以及使用私密信息检索，让钱包能够找到自己的支付，同时不泄露具体是哪几笔。请将其视为对计划意图的描述，而非技术规范。

## 面向技术读者的深入介绍

Tachyon被描述为一项与 Orchard 协议向后兼容的改动。它既可以作为现有 Orchard pool 的升级部署，也可以作为一个独立的屏蔽池部署，并通过 [turnstile](/zcash-tech/the-turnstile) 接入；Zcash 曾通过同一机制处理 Ironwood。两种方案的区别在于部署方式，而非设计本身。

它保留了 Orchard 的几项内容：RedPallas 密钥重新随机化、同态价值 commitment 和绑定签名，以及经过分区的密钥结构。这种结构允许设备委托生成证明，而无需交出支出权限。

扩容工作依赖于**证明携带数据（proof-carrying data）**：一种让数据携带自身正确性证明的技术，因此将它与其他证明携带数据结合时，所得结果会继承并扩展这些证明。这使大量经过验证的工作能够压缩成小巧且易于快速验证的内容。由 Zcash 团队发现的 Halo，让证明携带数据变得实用，足以据此构建系统。

第三个方向是**屏蔽交易聚合（shielded transaction aggregates）**，它改变了屏蔽状态变更的传达方式，并进一步影响签名流程。

## 当前进展

Tachyon是一项**提案，而非已发布的功能**。它曾被列为 NU7 的候选方案，但 NU7 现已激活，其内容有所不同：目标区块时间为 25 秒、交易手续费采用新的拆分方式，以及终止版本 4 交易。Tachyon 尚未设定激活日期。提案作者将其描述为一项可执行计划，需要投入与 Sapling 相当的工程工作；其中一些较难的问题则有意留待以后处理。

相关工作已经有所进展。[Zakura](/zcash-tech/zakura-node)展示了部分网络层面的改动，而 [私密信息检索](/zcash-tech/private-information-retrieval)研究则从另一个角度着手解决同一项扫描瓶颈。

## 常见误解

- **Tachyon尚未上线。** 目前没有钱包在使用它，也没有任何升级激活它。
- **Tachyon不属于 NU7。** NU7于 2026 年 11 月 6 日激活，并未包含这项提案。它涉及更短的区块、手续费回收，以及终止版本 4 交易。
- **Tachyon与 Ironwood并不相同。** Ironwood于 2026 年 7 月激活，涉及 Orchard pool 和 turnstile。Tachyon则是另一项后续提出的扩容提案。
- **Tachyon并不会降低隐私。** 目标是在移除扩容成本的同时，保持账本不可区分性，而不是牺牲隐私来换取速度。
- **zk-SNARK验证从来不是瓶颈。** 提案明确指出，缓慢之处在于钱包如何发现并协调状态，而非验证证明的成本。
- **Udon 并不是 Tachyon。** 它是为 Tachyon 构建的一个组件，已提前发布在共享软件中。它不会在网络上激活任何内容。

## 术语表

| 术语 | 含义 |
|---|---|
| 试探解密 | 逐笔尝试解密交易，以找出发送给你的交易 |
| 带内秘密分发 | 将支付秘密放入 blockchain 上的交易中，Zcash目前就是这样处理的 |
| 带外支付 | 在发送方和接收方之间直接传递支付详情，而非通过链传递 |
| 不经意同步 | 获取钱包所需的链数据，同时不泄露请求的是哪些数据 |
| 证明携带数据（PCD） | 随附自身正确性证明的数据，因此证明可以合并和压缩 |
| 屏蔽交易聚合 | Tachyon对屏蔽状态变更进行打包的方式，会改变这些变更的传达和签名方式 |
| Ledger不可区分性 | 屏蔽交易无法彼此区分这一特性 |

## 常见问题

<FaqItem q="Will this make my wallet sync faster?">
这正是目标。同步耗时将取决于你自己的活动，而非链的大小。目前尚未发布任何功能，因此还没有可引用的实测数据。
</FaqItem>

<FaqItem q="Do I need to do anything now?">
不需要。Tachyon仍是一项提案。如果它获采纳，将通过网络升级推出，并按惯例提前通知。
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
这项提案会将该功能从核心协议移至钱包层。它在实际应用中的具体形式，仍是有待解答的问题之一。
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
部署时会采用 Orchard 升级或 turnstile；两种方案都旨在确保价值按照公开的记账规则转移。[Ironwood](/zcash-tech/ironwood)页面解释了 turnstile 的用途。
</FaqItem>

## 相关页面

- [私密信息检索](/zcash-tech/private-information-retrieval) - 解决同一钱包扫描瓶颈的另一种方法
- [Zakura节点](/zcash-tech/zakura-node) - 由 Tachyon 团队和 Valar Group 联合构建的节点
- [Ironwood](/zcash-tech/ironwood) - 于 2026 年 7 月激活的升级，常与 Tachyon 混淆
- [turnstile](/zcash-tech/the-turnstile) - 如果 Tachyon 作为独立 pool 部署，可能会用到的机制
- [后量子安全](/zcash-tech/post-quantum-security) - 长期协议工作
- [Zcash的组织方式](/start-here/how-zcash-is-organized) - 负责这项工作的人员，以及生态系统各部分如何协同

## 资源

- [Tachyon：通过不经意同步扩容 Zcash](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe，2025 年 4 月 2 日发布的原始提案
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe，2025 年 5 月 15 日发布，探讨共识和协议方面的影响
- [Sean Bowe的博客](https://seanbowe.com/blog/) - Tachyon系列文章的发布页面
- [tachyon.z.cash](https://tachyon.z.cash/) - 项目网站
- [CoinDesk，2026 年 9 月 29 日](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon 发布至 Zakura Common
- [CoinDesk，2026 年 11 月 6 日](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7正式上线
