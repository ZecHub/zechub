# 常见问题

关于 Zcash 的常见问题列表。有关 Zcash 客户端的故障排除，请参阅 [官方故障排除指南](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html)。

## 快速解答

<FaqGlance items='[{"label":"购买 ZEC","text":"可通过交易所、DEX 或兑换平台购买。","href":"#how-can-i-acquire-zcash"},{"label":"隐私 [privacy]","text":"屏蔽 [shielded]交易会隐藏发送方、金额和接收方。","href":"#is-zcash-really-private"},{"label":"zcashd","text":"已停用。改为运行 Zebra、Zaino 和 Zallet。","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"自 2026 年 7 月 28 日起上线。屏蔽资金可能需要转移。","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## 基础知识

<FaqItem q="什么是 Zcash？">

Zcash 是一种数字货币，提供快速、保密的交易和低手续费。隐私是 Zcash 的核心特性。它率先采用零知识证明来加密所有交易。

有多种钱包 [wallet] 可供选择，支持即时、移动、安全和私密支付：[钱包](/using-zcash/wallets)

</FaqItem>

<FaqItem q="如何获取 Zcash？">

你可以在 [托管交易所](/using-zcash/custodial-exchanges)、[DEX](/using-zcash/dex) 或 [中心化兑换平台](/using-zcash/centralized-swaps) 上购买 ZEC。

你也可以通过点对点方式购买 Zcash，或通过挖矿获得。

</FaqItem>

<FaqItem q="Zcash 与其他加密货币有什么区别？">

Zcash 的隐私性从根本上优于 Bitcoin 或 Ethereum。它的区块时间很短（自 NU7 于 2026 年 11 月激活后为 25 秒，此前为 75 秒），手续费低，并定期进行升级。

用户可以在**透明 [transparent]**交易和**屏蔽**交易之间进行选择。更多信息请参阅 [屏蔽生态系统](https://electriccoin.co/blog/shielded-ecosystem)。

</FaqItem>

<FaqItem q="Zcash 真的私密吗？">

**是的。** Zcash 会加密屏蔽交易中的发送方、金额和接收方数据。

Zcash **不会**：

- 加密多重签名交易（FROST 集成尚未完成）
- 防止与透明交易之间的关联
- 隐藏 IP 地址

延伸阅读：[屏蔽生态系统](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="Zcash 协议如何治理？">

该协议通过**Zcash改进提案（ZIP）**流程进行治理。任何人都可以提交 ZIP 草案。社区会讨论草案，并由 ZIP 编辑决定接受或拒绝：

- [Daira Hopwood](https://twitter.com/feministPLT)（Electric Coin Company）
- [Deirdre Connolly](https://twitter.com/durumcrustulum)（Zcash Foundation）

决定会写入规范，并在网络采纳后通过链上方式批准。

</FaqItem>

## 发送和接收

<FaqItem q="我的交易 [transaction] 在哪里？">

请先阅读 [我们的区块浏览器指南](/guides/blockchain-explorers)。然后查看 [Zcash 区块浏览器](https://mainnet.zcashexplorer.app)。

交易没有固定的 25 分钟过期时间，也没有自动退款计时器。请查看钱包记录的过期高度，以及原始支付是否已挖出。如果交易过期前未被挖出，就没有在链上结算；过期不会产生退款交易。请先让钱包完成同步，再按照其重试指南操作。参阅 [交易故障排除](/using-zcash/transactions#troubleshooting-stuck-transactions) 和 [ZIP 203](https://zips.z.cash/zip-0203)。

**交易可能未显示的常见原因：**

- 连接中断
- 交易手续费过低
- 网络过载
- 透明输入过多（交易体积过大）

**成功提示：**

- 使用稳定的连接
- 支付标准手续费（如需优先处理，可支付更高手续费）
- 等待一段时间后重试
- 减少输入数量，以控制交易体积

</FaqItem>

## 软件和升级

<FaqItem q="zcashd 已停止工作，我现在应该运行什么？">

zcashd 已停用。6.20.0 版本于 2026 年 7 月 18 日在区块 3417100 处自行关闭，而且它从未支持 Ironwood（NU6.3），因此没有后续版本可供升级。

请改为运行 Z3 技术栈。过去由 zcashd 单独完成的工作，现在由 3 个程序分担：

- **[Zebra](/zcash-tech/zebra-full-node)** 验证区块链
- **[Zaino](/zcash-tech/zaino)** 为区块链编制索引并提供钱包数据
- **[Zallet](/zcash-tech/zallet)** 保管你的资金

[Zakura](/zcash-tech/zakura-node) 是另一个全节点。它还会在自身之上运行 zcashd，这有助于兼容仍需要旧接口的其他软件。

请从 [迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet) 开始。

</FaqItem>

<FaqItem q="如何将我的 zcashd 钱包迁移到 Zallet？">

Zallet 会迁移现有的 `wallet.dat`，因此你可以保留资金和地址。

请先备份 `wallet.dat`，然后按照 [迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet) 操作。在 Zallet 中确认余额之前，请保留该备份。

迁移完成后，可参阅 [Zallet 快速参考](/using-zcash/zallet-quick-reference-guide)，了解日常使用的命令。

</FaqItem>

<FaqItem q="Ironwood 是什么？我需要采取什么行动吗？">

Ironwood 是网络升级 [network upgrade] NU6.3，自 2026 年 7 月 28 日起在主网上线，激活区块为 3,428,143。它新增了一个基于修正后电路构建的屏蔽池，并封存了较旧的 [Orchard](/using-zcash/shielded-pools) pool，因此任何人都可以验证没有伪造 ZEC。

**如果你持有屏蔽资金，可能需要将其转移。** 资金只能通过 Orchard[turnstile](/zcash-tech/the-turnstile) 离开，因此不同钱包处理转移的时间和方式各不相同。请先咨询钱包提供方，再手动转移资金。

请阅读 [Ironwood](/zcash-tech/ironwood)，了解变更内容及其原因。

</FaqItem>

<FaqItem q="我应该运行哪个全节点 [full node]？">

**[Zebra](/zcash-tech/zebra-full-node)** 是 zcashd 的直接替代品，也是迁移指南默认采用的节点。除非你有其他理由，否则请选择它。

**[Zakura](/zcash-tech/zakura-node)** 是另一种面向规模化需求的实现，具有更快的同步速度和原生区块修剪功能。如果你需要这些功能，或依赖仍与 zcashd 通信的软件，请选择它。

两者都验证同一条链，因此这是运维层面的选择，而非共识层面的选择。

</FaqItem>

<FaqItem q="在哪里可以查找发行说明中的术语？">

请参阅 [Zcash 词库](/glossary-and-faqs/zcash-library)。其中涵盖节点和钱包软件、屏蔽池，以及最常见的 ZIP 编号。

</FaqItem>

## 一些常见误解

| 误解 | 正确答案 |
| --- | --- |
| Zcash 是中心化的币吗？ | 不是。商标协议禁止 Zcash Foundation 或 ECC 违背社区共识行事。治理已被证明是去中心化的（参见 [Messari 报告](https://messari.io/report/decentralizing-zcash)）。社区投票、ZecHub 和 Zcash Foundation A/V Club 均有助于广泛参与。 |
| Zcash 有后门吗？ | 没有。Zcash 以及我们构建的任何加密软件都没有后门，将来也绝不会有。 |
| Zcash 由某家公司控制吗？ | 不正确。虽然我们会与公司合作开展研究，但 Zcash 仍致力于去中心化。多个自治组织共同努力，推动自我托管和隐私权。 |
| 与其他隐私币相比，Zcash 的隐私性有限 | 不是。Monero/Grin 式隐私依赖诱饵（这些诱饵可以被破解）。Zcash 会加密所有屏蔽交易数据，因此 pool 中的每笔交易都无法彼此区分。请参阅 [隐私保护还不够？](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/)。 |

**最后更新：** 2026 年 10 月
**想要参与贡献？** [在 GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md) 上编辑此页面
