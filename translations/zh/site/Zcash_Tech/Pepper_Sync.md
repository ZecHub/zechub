<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zingo 2.0 - Pepper 同步

Pepper Sync 是 Zingo 钱包 [wallet] 的同步引擎，由 Zingo Labs 开发，并以 pepper-sync Rust crate 的形式发布。它通过扫描区块 [block] 来查找你的屏蔽 [shielded] 资金和交易 [transaction]，但不会从头到尾读取链 [chain]。它会按优先级顺序扫描，因此与支出相关的内容会优先处理。

<FaqGlance items='[{"label":"Scanning","text":"Non-linear: block ranges carry a priority, highest first"},{"label":"Spend before sync","text":"Yes, for notes that have already been scanned"},{"label":"Pause and resume","text":"Yes. Sync can be paused, resumed or stopped"},{"label":"Crate","text":"pepper-sync on docs.rs, MIT license","href":"https://docs.rs/pepper-sync"}]' />

> **简而言之：** Pepper Sync 会优先扫描重要区块，让你可以支出已经找到的 note，并且可以暂停和恢复。crate 文档没有提供速度数据，本页面也没有。最后核验于2026年11月。

## 工作原理

钱包必须检查每个区块，确认是否有支付 [payment] 发往自己的地址 [address]。Pepper Sync 按照 crate 文档的描述分为以下6个步骤：

1. **设置范围。** 钱包会跟踪区块范围。它从一个范围开始，范围从上次记录的区块高度加1开始，一直到链高度，并在处理过程中拆分和合并范围。
2. **检查重组。** 引擎会重新验证上次扫描高度之后的前10个区块。如果连续性检查失败，就会检查更早的区块，并移除不再位于链上的钱包数据。
3. **按优先级选取。** 范围按链尖端、验证、找到 note、历史记录、已扫描的顺序排列。始终优先扫描优先级最高的范围。
4. **获取并解密。** 加载器会以批次流式传输紧凑区块，批次大小受输出预算限制，从而保持内存用量稳定。工作线程会并行试解密 note 并构建交易。
5. **按分片扫描。** 服务器提供的子树数据会为钱包的 note 树提供初始数据。扫描按分片组织，因此解密后的输出可以更早变为可支出状态。
6. **检测支出。** Nullifier 和 outpoint 映射可以揭示你的 note 是否已被支出。找到已支出的 note 后，其周围的区块会提升至“找到 note”优先级。

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Simplified flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>显示详细流程</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Detailed flow of Pepper Sync" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

旧式线性同步就像必须从第一页开始读完一本厚书，才能对书中的内容发表看法。Pepper Sync 会跟踪哪些页面已经读过，优先阅读决定你可以支出什么的章节，并让你在读到最后一页之前就采取行动。

## 设置

- **性能级别。** 低、Medium、高或最高。它会设置每次加载的输出数量，以及 nullifier 映射可扩展到的大小。在低和Medium级别下，该映射只保存链尖端。
- **透明 [transparent] 地址发现。** 间隔限制和地址范围（外部、内部以及退款或临时地址）会控制引擎查找透明地址的范围。

## 隐私 [privacy]

试解密在你的设备上进行，因此你的密钥由你自己保管。同步仍会连接轻钱包服务器；虽然服务器无法读取屏蔽金额或备忘录 [memo]，但可以看到你的 IP 地址和活动时间。[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)会说明这一点，以及如何减少相关信息泄露。

## 常见问题

<FaqItem q="Can I spend before the sync finishes?">

可以，已经扫描过的 note 可以支出。仍在等待扫描的范围内的资金暂时无法使用。

</FaqItem>

<FaqItem q="What happens if I close the app or lose my connection?">

同步不会从头开始。引擎可以暂停和恢复，钱包会记录已经扫描过的区块范围。

</FaqItem>

<FaqItem q="How long does the first sync take?">

这取决于你的设备、网络连接、服务器以及钱包的使用年限。crate 文档没有提供吞吐量数据，本页面也没有基准测试，因此没有具体数字可供参考。

</FaqItem>

<FaqItem q="Is Pepper Sync a wallet?">

不是。它是 Zingo 内部的引擎。你安装的是 Zingo，Pepper Sync 则在其底层运行。

</FaqItem>

<FaqItem q="Does faster scanning change what the server can see?">

不会。Pepper Sync 改变的是区块扫描顺序，而不是服务器能够获知的连接信息。

</FaqItem>

## 开始使用

1. 从官方 [Zingo Labs](https://github.com/zingolabs)渠道获取 Zingo。
2. 创建钱包，或使用助记词 [seed phrase] 恢复钱包。Zingo Labs提供了一个 [Zingo 2.0 视频](https://www.youtube.com/watch?v=FREwMzf_LlM)。
3. 让首次同步运行。你可以像在这篇 [Zingo Labs帖子](https://x.com/ZingoLabs/status/1961871338441724191)中那样，在应用里查看同步进度。
4. note 扫描完成后，即可发送和接收屏蔽 ZEC。

## 相关页面

- [Zcash钱包同步](/zcash-tech/zcash-wallet-syncing)：了解钱包同步在 Zcash生态系统中的运作方式
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)：轻钱包服务器，Zingo等轻钱包会与之同步
- [Zaino](/zcash-tech/zaino)：由 Zingo团队开发的索引器
- [钱包](/using-zcash/wallets)：Zcash钱包目录

## 延伸阅读

- [pepper-sync crate 文档](https://docs.rs/pepper-sync)
- [Zingo Labs代码仓库](https://github.com/zingolabs)
- [Zingo Labs在 X 上](https://twitter.com/ZingoLabs)
- [Zcash社区论坛](https://forum.zcashcommunity.com/)
