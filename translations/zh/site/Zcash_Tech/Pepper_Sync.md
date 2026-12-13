<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Pepper_Sync.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zingo 2.0 - Pepper Sync

Pepper Sync 是 Zingo 钱包的同步引擎，由 Zingo Labs 构建，并以 pepper-sync Rust crate 的形式发布。它通过扫描区块来查找你的屏蔽资金和交易，但不会从头到尾读取整条链。它按优先级扫描，因此与支出相关的内容会优先处理。

<FaqGlance items='[{"label":"Scanning","text":"非线性：区块范围按优先级排列，优先级最高的优先处理"},{"label":"Spend before sync","text":"可以，但仅限已扫描的 note"},{"label":"Pause and resume","text":"可以。同步可暂停、恢复或停止"},{"label":"Crate","text":"docs.rs 上的 pepper-sync，MIT 许可证","href":"https://docs.rs/pepper-sync"}]' />

> **简而言之：** Pepper Sync 会优先扫描重要区块，让你支出已找到的 note，并且可以暂停和恢复。crate 文档没有提供速度数据，本页面也没有。最后核实于 2026 年 11 月。

## 工作原理

钱包必须检查每个区块，查找发往其地址的支付。Pepper Sync 按照 crate 文档的描述分 6 个步骤完成此操作：

1. **设置范围。** 钱包会跟踪区块范围。它会先建立一个范围，从上次记录的高度加 1 开始，直到链的当前高度，然后在扫描过程中拆分和合并范围。
2. **检查重组。** 引擎会重新验证上次扫描高度之后的前 10 个区块。如果连续性验证失败，它会检查更早的区块，并移除不再属于该链的钱包数据。
3. **按优先级选择。** 范围按链顶端、验证、已发现 note、历史和已扫描排序。始终优先扫描优先级最高的范围。
4. **获取并解密。** 加载器会按批次流式传输紧凑区块，并受输出预算限制，以保持内存使用稳定。工作线程会并行试解密 note 并构建交易。
5. **按分片扫描。** 来自服务器的子树数据会初始化钱包的 note 树。扫描按分片组织，因此解密后的输出可以更早变为可支出状态。
6. **检测支出。** Nullifier 和 outpoint 映射可揭示你的 note 是否已被支出。一旦发现某个 note 已被支出，其周围的区块就会提升至已发现 note 的优先级。

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/9b612cbd-f24d-4472-9b87-0f2c908bb368-eb34a722a2.webp" alt="Pepper Sync 简化流程" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

<details>
<summary>显示详细流程</summary>

<div className="my-5 mx-auto max-w-[420px]"><img src="/content-images/119c13ec-76be-42bd-b558-762d09275a1b-8ba7a18302.webp" alt="Pepper Sync 详细流程" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

</details>

较早的线性同步就像必须从第一页开始读完整本长书，才能对书中的内容发表看法。Pepper Sync 会跟踪哪些页面已经读过，优先阅读决定你可以支出哪些资金的章节，并让你在读到最后一页之前就能采取行动。

## 设置

- **性能等级。** 低、Medium、高或最高。它决定每次加载多少输出，以及 nullifier 映射可以增长到多大。在低和 Medium 等级下，该映射只保存链顶端的数据。
- **透明地址发现。** 间隔限制和地址范围（外部、内部以及退款或临时地址）决定引擎会搜索多远以查找透明地址。

## 隐私

试解密在你的设备上进行，因此你的密钥由你自己保管。同步仍会连接轻钱包服务器；尽管服务器无法读取屏蔽金额或备忘录，但它可以看到你的 IP 地址和活动时间。[Lightwallet Nodes](/zcash-tech/lightwallet-nodes) 介绍了这一点以及如何降低相关风险。

## 常见问题

<FaqItem q="同步完成前我可以支出资金吗？">

可以，但仅限已扫描的 note。仍在等待扫描的范围中的资金暂时不可用。

</FaqItem>

<FaqItem q="如果我关闭应用或断开连接，会发生什么？">

同步不会从头开始。引擎可以暂停和恢复，钱包会跟踪已扫描的区块范围。

</FaqItem>

<FaqItem q="首次同步需要多长时间？">

这取决于你的设备、网络连接、服务器和钱包的使用时间。crate 文档没有提供吞吐量数据，本页面也没有基准测试，因此无法给出具体数字。

</FaqItem>

<FaqItem q="Pepper Sync 是一个钱包吗？">

不是。它是 Zingo 内部的引擎。你需要安装 Zingo，Pepper Sync 则在其底层运行。

</FaqItem>

<FaqItem q="扫描速度变快会改变服务器能看到的内容吗？">

不会。Pepper Sync 改变的是区块的扫描顺序，而不是服务器能够获知的连接信息。

</FaqItem>

## 入门

1. 从官方 [Zingo Labs](https://github.com/zingolabs) 渠道获取 Zingo。
2. 创建钱包，或使用助记词恢复钱包。Zingo Labs 有一段 [Zingo 2.0 视频](https://www.youtube.com/watch?v=FREwMzf_LlM)。
3. 等待首次同步运行。你可以像这篇 [Zingo Labs 帖子](https://x.com/ZingoLabs/status/1961871338441724191) 中那样，在应用里查看同步进度。
4. note 扫描完成后，即可发送和接收屏蔽 ZEC。

## 相关页面

- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing)：了解钱包同步在 Zcash 生态系统中的工作方式
- [Lightwallet Nodes](/zcash-tech/lightwallet-nodes)：轻钱包（如 Zingo）连接并同步的服务器
- [Zaino](/zcash-tech/zaino)：由 Zingo 团队开发的索引器
- [钱包](/using-zcash/wallets)：Zcash 钱包目录

## 延伸阅读

- [pepper-sync crate 文档](https://docs.rs/pepper-sync)
- [Zingo Labs 代码仓库](https://github.com/zingolabs)
- [Zingo Labs 在 X 上](https://twitter.com/ZingoLabs)
- [Zcash 社区论坛](https://forum.zcashcommunity.com/)
