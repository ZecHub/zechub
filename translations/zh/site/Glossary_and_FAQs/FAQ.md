# 常见问题

关于Zcash最常见问题的列表。有关Zcash客户端的故障排除，请参阅[官方故障排除指南](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html)。

## 快速解答

<FaqGlance items='[{"label":"购买 ZEC","text":"在交易所、DEX 或兑换平台购买。","href":"#how-can-i-acquire-zcash"},{"label":"隐私","text":"屏蔽交易会隐藏发送方、金额和接收方。","href":"#is-zcash-really-private"},{"label":"zcashd","text":"已停用。改用 Zebra、Zaino 和 Zallet。","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"自 2026 年 7 月 28 日起上线。屏蔽资金可能需要转移。","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## 基础知识

<FaqItem q="What is Zcash?">

Zcash是一种数字货币，具有快速、保密的交易和低手续费。隐私是Zcash的核心特性。它率先使用零知识证明加密所有交易。

有多种钱包可供选择，支持即时、移动、安全且私密的支付：[Wallets](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

你可以在[托管交易所](/using-zcash/custodial-exchanges)、[DEX](/using-zcash/dex)或[中心化兑换平台](/using-zcash/centralized-swaps)购买ZEC。

你也可以通过点对点方式购买Zcash，或通过挖矿获得。

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

与 Bitcoin 或 Ethereum 相比，Zcash从根本上说更加注重隐私。它具有快速的区块时间（自 2026 年 11 月NU7激活后缩短至 25 秒，之前为 75 秒）、低手续费，并定期进行升级。

用户可以选择使用**透明**或**屏蔽**交易。更多信息请参阅[屏蔽生态系统](https://electriccoin.co/blog/shielded-ecosystem)。

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**是。**Zcash会加密屏蔽交易中的发送方、金额和接收方数据。

Zcash**不会**：

- 加密多重签名交易（FROST集成尚待完成）
- 防止与透明交易之间的关联
- 隐藏 IP 地址

延伸阅读：[屏蔽生态系统](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

该协议通过**Zcash改进提案（ZIP）**流程进行治理。任何人都可以提交ZIP草案。社区会讨论草案，并由ZIP编辑决定接受或拒绝：

- [Daira Hopwood](https://twitter.com/feministPLT)（Electric Coin Company）
- [Deirdre Connolly](https://twitter.com/durumcrustulum)（Zcash Foundation）

决定会写入规范，并在网络采纳后通过链上方式正式批准。

</FaqItem>

## 发送和接收

<FaqItem q="Where is my Transaction?">

首先阅读[我们的区块浏览器指南](/guides/blockchain-explorers)。然后查看[Zcash区块浏览器](https://mainnet.zcashexplorer.app)。

交易没有固定的 25 分钟过期时间，也没有自动退款计时器。查看钱包记录的过期高度，以及原始支付是否已被挖出。如果交易过期时尚未被挖出，就没有在链上结算；过期不会生成退款交易。请先让钱包完成同步，再按照其重试指引操作。请参阅[交易故障排除](/using-zcash/transactions#troubleshooting-stuck-transactions)和[ZIP203](https://zips.z.cash/zip-0203)。

**交易可能未显示的常见原因：**

- 连接中断
- 交易手续费过低
- 网络拥堵
- 透明输入过多（交易体积过大）

**成功提示：**

- 使用稳定的网络连接
- 支付标准手续费（优先处理时可支付更高手续费）
- 等待一段时间后重试
- 减少输入数量，以缩小交易体积

</FaqItem>

## 软件和升级

<FaqItem q="zcashd stopped working, what do I run now?">

zcashd已停用。6.20.0 版本于 2026 年 7 月 18 日在区块高度 3417100 时自行关闭，而且从未支持Ironwood（NU6.3），因此没有可供升级的后续版本。

改用 Z3 技术栈。3 个程序共同承担了过去由zcashd独自完成的工作：

- **[Zebra](/zcash-tech/zebra-full-node)**验证链
- **[Zaino](/zcash-tech/zaino)**为链建立索引并提供钱包数据
- **[Zallet](/zcash-tech/zallet)**保管你的资金

[Zakura](/zcash-tech/zakura-node)是另一种全节点。它还会在自身基础上运行zcashd，如果其他软件仍然依赖旧接口，这会很有帮助。

请从[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet)开始。

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zallet可以迁移现有的`wallet.dat`，因此你可以保留资金和地址。

请先备份`wallet.dat`，然后按照[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet)操作。在Zallet中确认余额之前，请保留该备份。

迁移完成后，[Zallet快速参考](/using-zcash/zallet-quick-reference-guide)会介绍日常使用的命令。

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

Ironwood是网络升级NU6.3，自 2026 年 7 月 28 日区块高度 3,428,143 起在主网上线。它新增了一个基于修正后电路构建的屏蔽池，并封闭了较旧的[Orchard](/using-zcash/shielded-pools)池，因此任何人都可以验证没有ZEC被伪造。

**如果你持有屏蔽资金，可能需要将其转移。**资金只能通过[turnstile](/zcash-tech/the-turnstile)离开Orchard，而不同钱包处理转移的时间和方式各不相同。请先咨询钱包服务提供商，再手动转移任何资金。

请阅读[Ironwood](/zcash-tech/ironwood)，了解有哪些变化以及原因。

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)**是zcashd的直接替代品，也是迁移指南中默认使用的节点。除非你有其他原因，否则请选择它。

**[Zakura](/zcash-tech/zakura-node)**是另一种面向规模扩展的实现，具有更快的同步速度和原生区块修剪功能。如果你需要这些特性，或依赖仍与zcashd通信的软件，请选择它。

两者都会验证同一条链，因此这属于运维选择，而不是共识选择。

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

请参阅[Zcash术语库](/glossary-and-faqs/zcash-library)。其中介绍了节点和钱包软件、屏蔽池，以及最常见的ZIP编号。

</FaqItem>

## 一些常见误解

| 误解 | 正确答案 |
| --- | --- |
| Zcash是中心化的代币吗？ | 不是。商标协议禁止Zcash Foundation或ECC采取违背社区共识的行动。治理已被证明是去中心化的（参见[Messari报告](https://messari.io/report/decentralizing-zcash)）。社区投票、ZecHub和Zcash Foundation A/V Club 都能让更多人参与其中。 |
| Zcash有后门吗？ | 没有。Zcash以及我们构建的任何加密软件都不包含后门，将来也绝不会包含。 |
| Zcash由某家公司控制吗？ | 不是。虽然我们会与公司合作开展研究，但Zcash仍致力于去中心化。多个自治组织携手推动自我托管和隐私权。 |
| 与其他隐私币相比，Zcash的隐私保护有限 | 不是。Monero/Grin 式隐私依赖诱饵（可能被破解）。Zcash会加密所有屏蔽交易数据，因此 pool 中的每笔交易都无法区分。参见[隐私保护还不够？](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/)。 |

**最后更新：**2026 年 10 月
**想要贡献？**[在GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)上编辑此页面
