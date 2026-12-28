# Zcash在选择性披露方面取得了哪些进展，还有哪些工作尚未完成

*本文转载自[Proof Street](https://www.proofstreet.xyz/)，这是一家独立出版物，报道隐私保护计算：ZK、FHE、MPC、TEE 和去中心化身份。原文于 2026 年 9 月 7 日以[《Zcash在选择性披露方面取得了哪些进展，还有哪些工作尚未完成》](https://www.proofstreet.xyz/how-far-zcash-has-come-on-selective-disclosure-and-whats-left/)为题发表。经作者许可，作为[Zcash社区拨款 #339](https://forum.zcashcommunity.com/t/grant-application-zcash-in-the-privacy-stack-339/56456)的一部分转载。作者：Stephen Webber。*

---

*在Zcash中，viewing key 让账户持有人能够向自己选择的一方披露屏蔽交易历史记录。这些密钥已经可用，并由用户掌控。开发者和政策倡导者仍在努力，让它们能够满足合规工作流程的需求。*

---

8 月 17 日，Zcash Community Grants委员会开会审议一项名为 Shielded Compliance Bridge 的提案。Deborah Olaboye 是一位开源贡献者，参与过 Ethereum 的 execution-specs 仓库；她构建了一个概念验证，可导入统一完整 viewing key，针对测试网索引器扫描精简区块，并在Zcash备忘录字段中写入“合规参考”，将一笔屏蔽转账关联到链下旅行规则记录。她申请拨款来完成该项目，但委员会拒绝了。

[拒绝理由](https://forum.zcashcommunity.com/t/zcash-community-grants-meeting-minutes-8-17-2026/57119)是，合规集成取决于具体使用它的交易所或机构，目前没有可供开发的通用标准；如果没有合作方提出工具需求，采用它的可能性就很低。同一次会议还以类似理由拒绝了其他提案：一个“可编程选择性披露”虚拟机，以及一个隐私与信任架构框架，后者包含一份美国法律问题地图。

当然，这些决定并不意味着没人需要这类工具。结合今年的其他进展来看，事实恰恰相反。Binance在 2024 年提出了协议层面的需求，并在当年内有了ZIP。Gemini自 2020 年起就在监管监督下处理屏蔽提现。生态系统于 6 月成立了一个华盛顿政策组织，并于 8 月组建了一家机构集成公司。委员会实际表达的是：这种需求还没有被写成任何人都能据此开发的明确要求。

## 系统如何运作

屏蔽Zcash地址由花费密钥控制。由此派生出的 viewing key 可以读取交易数据，但不能转移资金。完整 viewing key 可以查看账户的入账和出账交易，入账 viewing key 只能查看收到的资金，而出账 viewing key 则让发送者能够重建自己发送的内容。自[ZIP 316](https://zips.z.cash/zip-0316)起，这些密钥被整合为统一 viewing key，每个账户各有一个完整密钥和一个入账密钥。账户是钱包密钥树[ZIP 32](https://zips.z.cash/zip-0032)中的一个位置。统一完整 viewing key 包含账户所用每个屏蔽池的各个组件，也包含账户的透明扩展公钥，因此分享该密钥会同时暴露透明链和屏蔽交易历史。

从这个意义上说，viewing key 具有追溯性。它可以解密账户自创建以来的全部历史记录；分享之后便无法撤回，除非将资金转移到新账户。目前没有针对单笔交易的 viewing key，也没有设定有效期限的 viewing key。Josh Swihart是ZODL的首席执行官；该公司今年由协议原ECC工程团队组建。他证实了这一点，并补充说，针对单笔支付的披露“目前还没有在任何地方实现”。

原始参考节点zcashd发布了两种 RPC 方法：`z_getpaymentdisclosure`和`z_validatepaymentdisclosure`，让发送者能够向第三方证明一笔支付。[RPC 文档](https://zcash.github.io/rpc/z_getpaymentdisclosure.html)将它们标记为实验性功能，除非运营者设置实验功能标志，否则默认禁用；文档还将其描述为正在实现“尚在开发中的 Payment Disclosure ZIP”。该ZIP[303](https://zips.z.cash/zip-0303)现已标记为撤回，其后续提案[ZIP 311](https://zips.z.cash/zip-0311)仍是草案，也没有配套实现。这些方法只适用于Sproutpool，即 2016 年推出的原始屏蔽池，之后从未扩展到Sapling或Orchard，也就是说，未覆盖承载所有现代屏蔽交易的池。zcashd本身于 2026 年 7 月 18 日[停止维护](https://zcash.github.io/zcash/user/end-of-life.html)，这是Ironwood升级前计划中的停止服务。无论是Zebra（Zcash Foundation的共识节点），还是后续钱包Zallet，都[没有列出](https://github.com/zcash/zallet/releases)任何披露方法。对于真正重要的池，单笔交易披露仍停留在设计意图阶段。

这项计划仍在推进，但进度比 7 月时看起来更远。[ZIP 231](https://zips.z.cash/zip-0231)，即备忘录捆绑，是为此预留空间的草案：Swihart将备忘录捆绑描述为未来经过身份验证的回复地址的基础，使其能够作为支付证明；而依赖它的草案[经过身份验证的回复地址](https://zips.z.cash/draft-ecc-authenticated-reply-addrs)所需的证明，体积超过当前备忘录字段的容量。备忘录捆绑会改变交易格式；负责协调[NU7币持有人投票](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912)的 5 个组织于 8 月一致同意，格式变更不属于NU7的范围，而应纳入之后的升级。投票本身从 8 月 25 日持续到 9 月 14 日，供持有人表决的事项包括发行、手续费政策、区块间隔和Sprout弃用；披露不在投票议题之列。较早提出的方案ZIP 311 无须共识变更，但仍是没有实现方案的草案，也没有覆盖Orchard。

因此，目前实际可用的是账户级 viewing key：完整密钥或仅限入账的密钥，具有追溯性、不可撤销，由账户持有人主动分享；单笔交易披露则仍在路线图上。

## 理解披露

在Zcash或其他任何地方，披露机制都可以从以下几个维度来定位：披露什么（范围）；披露给谁（受益方）；授权何时生效、追溯到多早之前（时间）；能否撤销（可撤销性）；以及由谁发起，是数据主体还是某个机构（发起方）。

合规制度针对这些维度提出要求，而架构则是在这些维度上的选择。Zcash的 viewing key 按设计具有广泛范围，受益方由持有人选择，完全追溯且不可撤销，由用户发起。另一方面，交易所和监管机构实际执行的要求通常限定于某种关系或某段时间，授权给指定机构或其分析服务商，从开户起持续有效，关系结束时可撤销，并由机构以服务条件的形式发起。

这两种情况都被称为选择性披露。在凭证领域，选择性披露指从签名凭证中出示部分属性而不透露其余内容，这正是[SD-JWT](https://datatracker.ietf.org/doc/rfc9901/)、ISO mdoc 和 BBS+ 签名的设计用途。披露单位是某个属性，披露发生在出示凭证时，持有人可以针对每次交互做出决定。

在屏蔽支付领域，这个说法指向选定的一方披露交易数据；披露单位是账户历史记录，披露发生在密钥交出时。

## 需求方提出了哪些要求

Swihart表示，工程团队收到过的唯一协议层面合规请求来自Binance。该机构于 2024 年 1 月要求保证存款资金来源透明。团队的回应是[ZIP 320](https://zips.z.cash/zip-0320)，即仅限透明来源的地址；而ZIP文本确实记录了其来源“符合Binance的要求”。TEX 地址是一种临时透明中转地址，可确保交易所收到的资金来自透明来源。它为交易所提供了退款路径，却不会向其透露发送者的历史记录。协议为交易所做出的唯一一项适配，恰好只披露交易所要求的信息，没有多披露任何内容。

Sapling升级之后，Swihart认为，交易所没有技术理由不支持屏蔽交易：证明速度很快，交易所客户在开户时已经完成身份识别，而且针对需要的情况也有强化尽职调查。在这种观点看来，技术能力与合规工作流程之间的差距，真正缺少的并非基础功能，而是一场尚未进行的对话。

Divij Pandya 正在推动这场对话的另一端。他是 Pretty Good Policy for Zcash的执行主任。这个华盛顿政策组织于 6 月成立，延续了此前由ECC主导的一项倡议。该组织的项目目标是让 viewing key 披露得到认可，成为合规官可以在文件中引用的合规机制。据他说，他所知尚无监管机构把 viewing key 作为一种工具进行过讨论。PGPZ的工作重点自然是争取认可，而非为开发者提供指导。除非有权威机构对这种工具作出裁定，否则就无法依据明确要求来设计工具；因此，认可才是上游步骤。该组织提交的文件由 Paul Brigner 签署，身份是PGPZ的创始人以及ZODL的首席政策与监管官，因此，政策和工程工作不仅共享同一套理念，也由同一位负责人参与。

7 月 21 日提交给众议院FinCEN监督小组委员会的一份正式记录声明称，Zcash具备“选择性披露能力，允许用户通过 viewing key 自愿向审计员、税务机关或合规官分享交易详情”，并提到零知识证明可以“与选择性 viewing key 配合使用”来证明指定事实。Pandya 表示，针对FinCEN案卷[`FINCEN-2026-0101-0050`](https://www.regulations.gov/comment/FINCEN-2026-0101-0050)提交的一封意见函主张，viewing key 和选择性披露应被视为可接受的合规机制。他们向监管机构提出的未决问题是披露的细致程度：账户级的全部历史披露是否足以满足“针对特定交易的信息”要求，还是需要等待ZIP 231。

在问题解决之前，合规团队面临一项限制。匿名论坛用户 strahncryptography 在讨论 Olaboye 的提案时[描述](https://forum.zcashcommunity.com/t/grant-application-shielded-compliance-bridge/56862)了这种限制：他们会严格遵守规定；没有监管机构或律师事务所的证明，就不会采用未经认可的路径，无论其加密技术多么可靠。任何将参考信息附加到交易上的披露设计，只能证明最后一跳，而最后一跳可能就是存款人本人。viewing key 也有同样的局限。它披露的是账户持有人的交易，而非交易对手资金的来源；而这正是制裁筛查要查明的问题。

只要要求是让数据主体证明发生了什么，viewing key 就能满足要求，例如由存款人自愿说明存款来源、自愿接受审计、提交税务申报，或证明某笔具体支付已经完成。这些都是由用户发起、可追溯、一次性的披露。但如果要求从开户时起持续监控、筛查账户持有人无法控制的交易对手、限定某段时间或某种关系，或在关系结束时撤销访问权限，viewing key 就无法满足要求。

Gemini自[2020 年 9 月](https://www.gemini.com/blog/gemini-adds-support-for-shielded-zcash-transactions)起就接受提现至屏蔽地址；当时一位发言人将此归功于与监管机构的持续对话。2025 年 11 月，该交易所将这一服务扩展至Orchardpool；2026 年 7 月Ironwood激活后两天，又扩展至升级后的池。它接受用户从屏蔽地址向透明托管账户充值。Kraken的[提现地址列表](https://support.kraken.com/articles/360001474826-supported-address-formats-for-cryptocurrency-withdrawal)仅支持透明ZEC地址；Coinbase也仅支持透明地址；而Binance则要求使用 TEX。目前尚无大型受监管交易所提供屏蔽托管、屏蔽存款地址，或可接收客户 viewing key 的工作流程。

*更新，2026 年 12 月：2026 年 11 月 24 日，Gemini [开始接受ZEC存入屏蔽统一地址的存款](https://www.gemini.com/blog/shielded-zcash-deposits-are-now-available-on-gemini)，默认使用屏蔽地址，同时仍可使用透明地址。因此，现在有一家大型受监管交易所提供屏蔽存款地址。公告没有说明是否提供屏蔽托管或 viewing key 工作流程。*

相关数据导入功能正从更底层开始构建。本轮由币持有人决定用途的追溯性拨款[本月正在评审](https://forum.zcashcommunity.com/t/call-for-proposals-coinholder-directed-retroactive-grants-program-q3/56885)的提案包括：ZecBooks，一款 Mac 记账工具，可导入只读密钥、对 note 进行分类，并导出限定范围的记录包供会计师使用，而无需授予其长期访问钱包的权限；ZecLedger，一款围绕统一完整 viewing key 构建的只读成本基础与对账工具，已在主网钱包上测试；以及 seer-sync，这是一种链同步引擎，可使用 viewing key，让支付处理商或会计系统观察屏蔽活动，而无需持有花费密钥。这些都不是交易所工作流程，也没有引起监管机构关注。每个项目都在解决同一个问题中面向会计师的一半：由一两个人在没有合作方提出需求的情况下开发。而ZecBooks的限定范围导出功能，正是在最常见的初始需求场景中实现的选择性披露：让屏蔽资产用户能够向记账人员披露信息。

## 这是普遍问题，不限于某种代币

Zcash的开发者正在解决所有隐私架构共同面临的问题。

在Zama的机密 EVM 设计中，访问控制列表决定哪些地址可以请求解密密文，密钥管理运营者组成的门限网络则根据请求执行解密。这使受益方从用户交出的密钥变成合约记录的权限，并让发起过程可编程，因为合约可以将授予审计员解密权限设为使用条件。但这并没有实现合规官所说的可撤销披露，因为密文一旦解密就无法恢复；同时，它以运营者是否诚实取代了用户对密钥的保管，成为信任基础。Solana的机密转账扩展和Avalanche的加密 ERC 设计都采用资产级审计员密钥；发行方或指定审计员可以读取该资产的余额和转账记录，因此受益方在代币层面即已确定。

Inco 发布了一份[框架](https://www.inco.org/blog/programmable-view-access)，比较预定义查看和可编程查看权限：前者在交易时就将访问权限固定在密钥材料中；后者则将查看权限作为合约状态，之后可以授予、限定范围或撤销。

## 为什么这么难

viewing key 与合规工作流程之间有什么差别？

viewing key 披露的是账户持有人的自身历史记录。制裁筛查和持续监控要查的是交易对手，以及每笔交易另一方的资金来源；而屏蔽池存在的目的，恰恰就是隐去这些信息。至今没人展示过一种设计，能在不使用透明账本或可信第三方的情况下回答有关交易对手的问题。

如果备忘录捆绑进入NU7之后的升级，回复地址草案也随之推进，那么PGPZ文件中所说的“针对特定交易的信息”就会成为现实。这至少还需要两次升级，而监管答复则要按监管机构自己的时间表到来。

有多少人在为此开发，就能看出需求有多强。缺少的是一项明确的隐私保护披露要求。Zcash是这个生态系统公开协商这一决定的地方；工程师、倡导者、开发者、一家交易所和拨款委员会似乎都认同目标，却在争论步骤的先后顺序。与此同时，一些独立开发者已着手构建记账层工具，没有等待需求被明确写下来。

---

*披露：本文获得了[Zcash社区拨款](https://forum.zcashcommunity.com/t/grant-application-zcash-in-the-privacy-stack-339/56456)的支持。ZCG未在本文发表前审阅或批准本文。*

---

**相关页面：** [Viewing Keys](https://zechub.wiki/zcash-tech/viewing-keys) · [保密性比较](https://zechub.wiki/research/confidentiality-compared)
