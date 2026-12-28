<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Viewing_Keys.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Viewing Keys

屏蔽地址 [shielded address] 让你在 Zcash blockchain 上进行交易 [transaction] 时，尽可能少地透露信息。那么，当你*确实*需要向特定对象展示你持有什么或发送了什么时，该怎么办？viewing key 可授予读取权限，但不会授予花费权限。Sprout 已经有 viewing key；Sapling 增加了检测收到的 note 是否已被花费等功能。[ZIP 310](https://zips.z.cash/zip-0310) 是一份介绍性草案，记录了 Sapling viewing key 的安全属性，并非引入 viewing key 的升级。

viewing key 是用于选择性披露 [selective disclosure] 的工具：你可以选择谁能看到什么，而且无需交出花费权限。

## TL;DR

- viewing key 可提供对屏蔽账户的**只读**访问权限。持有者可以查看活动，但永远无法花费资金。
- 完整密钥（UFVK）可显示收款和付款交易。收款密钥（UIVK）只能显示收款交易。
- 你无法撤回已经交出去的密钥。应分享足以回答问题的最窄范围密钥。
- 你可以使用 [Zallet](https://github.com/zcash/zallet)（v0.1.0-beta.2 或更高版本）导出和导入密钥，也可以在 Zkool 等钱包中使用只读账户。有关当前支持情况，请参阅 [钱包](/using-zcash/wallets)。

---

## 为什么要使用 viewing key？

Electric Coin Company 对此主题的阐述列出了最常见的几种情况，这些情况至今仍很常见：

- **交易所监测存款。** 交易所将收款 viewing key 加载到面向互联网的检测节点 [node] 上，以便发现客户向屏蔽地址存入资金，同时将花费密钥保存在从不连接网络的硬件上。
- **托管方证明其持有的资金。** 托管方为每个屏蔽地址向审计员提供完整 viewing key。审计员可以核对这些余额，并审查与这些地址有关的过往活动，但不能做其他任何事。
- **对交易对手进行尽职调查。** 如果交易所需要在加强尽职调查过程中审查客户的屏蔽交易历史，就可以要求客户提供 viewing key，而不是资金。

## viewing key 会透露和不会透露什么

密钥不止一种，密钥类型决定了你会透露多少信息。

| 密钥 | 前缀 | 授予的权限 |
|---|---|---|
| 统一完整 viewing key（UFVK） | `uview…` | 可查看账户中每个 pool 的收款和付款交易 |
| 统一收款 viewing key（UIVK） | `uivk…` | 只能查看账户中每个 pool 的收款交易 |
| Sapling 扩展完整 viewing key | `zxviews…` | 可查看该密钥地址的收款和付款 Sapling 活动 |

这些密钥都不能用于花费。它们在关键意义上都是永久有效的：你无法撤回已经交出去的密钥，只能通过将资金转移到账户来使其失效，而对方不能持有该账户的密钥。

分享任何内容之前，值得先了解一个容易踩的披露陷阱。

**收款权限并不意味着披露范围狭窄。** 统一收款 viewing key 的范围是整个账户，而不是对方询问的单个地址。即使为单个 Sapling 地址导出 UIVK，也仍会授予对该账户中每个 pool 的收款活动的查看权限，因此披露的信息会超出该地址本身。[Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html) 明确说明了这一点。

## Ironwood 之后的 viewing key

NU6.3 引入了 Ironwood 屏蔽 pool，并使 Orchard pool 只能用于花费，因此资金会随着时间从一个 pool 迁移到另一个 pool。有关此次升级本身，请参阅 [Ironwood](/zcash-tech/ironwood) 和 [turnstile](/zcash-tech/the-turnstile)。

**在 Ironwood 之前签发的 viewing key，在迁移后仍然有效。** ZIP 326 规定，接收者及其对应的收款 viewing key 的范围是 Orchard *协议*，而非某个 pool：同一个收款 viewing key 可以试解密 Orchard-pool 和 Ironwood-pool 的 note 密文。Zallet 也按此方式实现，将 Ironwood notes 描述为 Orchard-格式，并使用账户的 Orchard viewing key，在 Ironwood note 加密域下进行试解密。

对于持有或签发密钥的人来说，这会带来 3 个后果：

1. **余额会在 pool 之间转移，查看者能看到这一过程。** [ZIP 318](https://zips.z.cash/zip-0318) 规定，迁移由一系列较小且刻意保持统一的 Orchard-至-Ironwood 交易组成，并按随机化的时间表广播；每笔交易都会花费一个 Orchard note，并生成一个面额符合规范的 Ironwood 输出。使用 viewing key 进行监测的审计员会看到持有的资金逐步从一个 pool 转移到另一个 pool，而不是一次性转移。钱包可以使用其 viewing key，根据链上数据重建自身的迁移进度。
2. **每个迁移步骤都会透露转移的金额。** 这是跨越 turnstile 的固有特性，也正是迁移可审计的原因。将余额拆分为符合规范的面额，意味着没有单笔交易会透露整个 Orchard-pool 余额。
3. **在 Ironwood 之后创建的账户，其密钥派生方式可能有所不同。** [ZIP 2005](https://zips.z.cash/zip-2005)（Ironwood 量子可恢复性）增加了一个 `use_qsk` 标志，用于改变收款密钥、付款密钥和 diversifier 密钥的派生方式，因此 `use_qsk = true` 密钥确实是不同的密钥。该标志不决定 note 是否具有量子可恢复性：所有 Ironwood-pool notes 都具有量子可恢复性，而 Orchard-pool notes 则没有。从种子恢复的钱包不知道该标志的值，因此必须两种情况都尝试。ZIP 326 要求同一账户中的该标志保持一致，并禁止在 NU6.3 于 Mainnet 上激活之前生成 `use_qsk = true` 密钥。因此，从 Ironwood 之前就已存在的账户导出的密钥是 `use_qsk = false` 密钥，对该账户仍然有效。不要假设从一个账户导出的密钥也能描述另一个账户。

## viewing key 与硬件钱包

冷签名也建立在同样的权限拆分之上。硬件钱包会将 viewing key（UFVK，或 Ledger 上的 Orchard FVK）导出到配套应用，由该应用监控账户并准备交易。花费密钥仍保留在设备上。配套应用可以查看你的所有屏蔽活动，因此应像对待任何其他密钥持有者一样对待它。请参阅 [屏蔽冷签名](/zcash-tech/shielded-cold-signing)。

## 导出 viewing key

### Zallet

[Zallet](https://github.com/zcash/zallet) 是取代 zcashd 内置钱包的全节点钱包。viewing key 的导出和导入功能于 **v0.1.0-beta.2（2026 年 7 月 28 日）**推出，因此请先检查版本；更早的构建版本不包含这些方法。方法名之后的每个参数都必须是有效的 JSON，这意味着字符串值本身需要保留双引号。有关通用命令格式，请参阅 [Zallet 快速参考指南](/using-zcash/zallet-quick-reference-guide)。

列出钱包持有的内容：

```bash
zallet rpc listaddresses
```

通过传入一个统一地址，导出账户的统一完整 viewing key：

```bash
zallet rpc z_exportviewingkey '"<unified address>"'
```

也可以使用可选的 `ivk` 参数，改为导出账户的统一收款 viewing key：

```bash
zallet rpc z_exportviewingkey '"<unified address>"' true
```

传入 Sapling 地址会返回该账户的 Sapling 扩展完整 viewing key（`zxviews…`），与旧版 zcashd 行为一致。需要注意两个文档中说明的限制：不接受 Sprout 地址；而且，如果账户本身是以只读方式导入的，就无法从中导出 Sapling 扩展完整 viewing key，因为钱包无法重建该密钥。不过，`ivk` 格式适用于导入的只读账户。

### 可从自身界面导出 viewing key 的钱包

[钱包](/using-zcash/wallets) 页面会跟踪 viewing key 支持情况，以及每个钱包的 Ironwood 就绪状态。截至本文撰写时，同时列出 viewing key 支持且状态为 **Ironwood：就绪** 的钱包包括 ZODL、Zingo!、Zkool、Cake、Zallet、zecd 和 Nozy。在依赖任何单一钱包之前，请查看该页面，而不要只看本文，因为就绪状态会发生变化。

## 将 viewing key 导入为只读账户

### Zkool

[Zkool](https://github.com/hhanh00/zkool2) 是这里最灵活的选择，因为它既接受统一密钥，也接受旧版密钥。其 README 说明了如何使用**统一 viewing key**或**Sapling 扩展 viewing key**创建只读账户，也支持从 zcashd 导出的旧版屏蔽扩展密钥。添加新账户，选择只读方式，然后粘贴 `uview…` 或 `zxviews…` 密钥；账户随后会同步并报告余额和历史记录，但不会获得花费权限。

Ironwood 协议支持和 Orchard-至-Ironwood 迁移于 Zkool 6.24.0（2026 年 7 月 20 日）加入；6.26.1（2026 年 8 月 2 日）修复了 mempool 中 Ironwood 交易的检测问题。由于 NU7 已在 Mainnet 上激活（区块 3,543,405），请运行 [6.35.0](https://github.com/hhanh00/zkool2/releases/tag/zkool-v6.35.0)（2026 年 10 月 25 日）或更高版本：这是首个包含 NU7 Mainnet 激活高度的 Zkool 版本（[zkool2#1388](https://github.com/hhanh00/zkool2/pull/1388)）。

6.35.0 也接受**统一收款 viewing key**。在任何需要输入密钥的位置粘贴 `uivk…` 密钥，Zkool 就会创建一个仅收款账户：它会显示原账户收到的内容，包括备忘录，但不会显示原账户发送的内容（[zkool2#1348](https://github.com/hhanh00/zkool2/pull/1348)）。收款密钥无法查看花费，因此账户余额是收到的总额，而非剩余金额；账户也无法花费资金。Zkool 还可以导出账户的 UIVK（[zkool2#1347](https://github.com/hhanh00/zkool2/pull/1347)）。

### Zallet

```bash
zallet rpc z_importviewingkey '"<zxviews… key>"' '"whenkeyisnew"' 0
```

第二个参数是重新扫描策略：`"whenkeyisnew"`（默认值）、`"yes"` 或 `"no"`。第三个参数是要从哪个区块高度开始重新扫描。Zallet 会将密钥作为只读账户导入，并跟踪其地址的收款和付款交易，但不授予花费权限。

**Zallet 只能导入 Sapling 扩展完整 viewing key。** 它无法导入 `uview…` 统一完整 viewing key，尽管它可以导出这种密钥。若要授予他人对整个统一账户的读取权限，请从 Zallet 导出 UFVK，并将其导入接受统一密钥的钱包，例如 Zkool。

要将导入的密钥转换为包含交易 ID、手续费和备忘录的完整交易历史文件，请参阅 [从 Viewing Key](/guides/viewing-key-transaction-export) 导出交易历史。

## 发生了哪些变化，以及不必再寻找什么

如果你看过本页的旧版本或旧译文，以下 3 种方式已不再有效。

- **`zcash-cli z_exportviewingkey` 和 `z_importviewingkey`。** zcashd 于 2026 年 7 月 18 日停止支持并终止运行。Zallet 中名称相同的方法已取代它；请参阅[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet)。
- **Ywallet 指南。** Ywallet 已停止更新，现由 Zkool 取代，后者接受相同范围的密钥。钱包页面将 Ywallet 标记为 **Ironwood：尚未就绪**，因此请改为推荐 Zkool。
- **zcashblockexplorer.com/vk。** 该服务返回 HTTP 503，并使用无效证书；它已被弃用，且没有替代服务。将 viewing key 粘贴到网站上，就等于把你的全部交易历史交给该网站的运营者；这一直是旧页面上 3 种选择中最不安全的一种。请改为将密钥导入你自己运行的钱包。

## 视觉化 / 类比

### 审计员的观察窗

可以把屏蔽账户想象成银行里的一个保险箱室：

- **花费密钥**就是房间钥匙。持有者可以打开箱子并取走里面的东西。
- **viewing key**是审计员观察房间的窗口。审计员可以看到每个箱子如何进出、读取标签并记账，但窗口没有把手。透过窗口观察的人无法移动房间里的任何东西。

### 窗口无法展示的内容

窗口面向的是房间，而不是外面的世界。它会显示受监控账户的屏蔽活动，但不会让监控者变成能观察整个 blockchain 的观察者，也无法让监控者将该账户的活动与其他人的未屏蔽历史关联起来。而且，由于窗口设在账户层面，即使只给某人一个查看单个存款箱（单个地址）的小窥孔，他仍会看到整个房间的收款情况——这正是必须遵循最窄密钥原则的原因。

## 深入了解

### 试解密：查看功能的实际运作方式

每笔屏蔽交易都会将其 note 明文加密给预期接收方。持有 viewing key 的钱包会执行**试解密** [trial decryption]：对于它在链上找到的每笔交易，都会尝试用该密钥解密 note 密文。解密成功会揭示 note 的金额、接收方多样化因子 [recipient diversifier] 和备忘录。解密失败的成本与成功时大致相同，因为昂贵的步骤——密钥协商 [key agreement]——发生在钱包能够判断该 note 是否属于自己之前，因此钱包监视的每个密钥都会增加扫描成本（参见 [检测屏蔽支付](Detecting_Shielded_Payments.md)）。这就是同一个 incoming viewing key 能够在 Orchard和Ironwood pool 中持续生效的原因——[ZIP 326](https://zips.z.cash/zip-0326) 将接收方限定在 Orchard *协议*内，因此 Ironwood note 密文呈Orchard形，并使用账户的 Orchard viewing keys 在 Ironwood note 加密域下进行试解密。

### 完整密钥与收款密钥：派生方式决定了什么

**完整** viewing key 可以派生出付款查看能力，因此交易解密后，审计员可以重建转账的*发送方*信息。**收款** viewing key 则刻意不提供这种能力：它可以检测并解密收款 notes，但无法重建付款关联。这些能力之间的派生是单向的——收款密钥由完整密钥派生，反过来则不行——因此“仅收款”是真正的权限降低，而非口头承诺。[ZIP 2005](https://zips.z.cash/zip-2005) 中的 `use_qsk` 标志会改变派生过程本身，因此 `use_qsk = true` 密钥属于不同的密钥族，而不是旧密钥的一个变体。

## 实际影响

- **对于交易所和支付处理商：** 将账户的收款 viewing key（若需完整覆盖，则使用 UFVK）加载到检测节点上，自动核对客户存款，就像处理透明地址一样——但客户的花费密钥始终不会离开冷存储。
- **对于审计员和储备证明：** 完整 viewing key 可以将“请相信我们”变成“请验证”：查看受监控账户的余额和完整交易历史，但完全无法动用这些资金。还可以结合 [支付披露](/zcash-tech/payment-disclosures)，为单笔支付提供一次性证明。
- **对于尽职调查：** 向交易对手提供与合作事项相关账户的密钥，而不是整个钱包的密钥。如果合作关系结束，请更换账户。
- **对于工具选择：** Zallet 可导出 UFVK，并导入 Sapling 扩展完整 viewing key；Zkool 可将统一密钥和旧版密钥作为只读账户导入。在确定使用某个钱包之前，请查看[钱包](/using-zcash/wallets) 页面上的当前 Ironwood 就绪状态矩阵。
- **披露的代价是永久性的：** 每多一个密钥持有者，你就永久增加一条无法关闭的隐私信用额度。按合作关系分别签发密钥，将密钥范围限定在单个账户，并记录谁持有什么密钥。

## 常见误区

| 常见看法 | 实际情况 |
| --- | --- |
| "viewing key 泄露后，持有者可以花费资金。" | 不可以。viewing key 不包含花费权限；泄露最坏只会披露交易历史。 |
| "我以后可以撤销 viewing key。" | 不可以。交出去的密钥会一直有效，直到资金转移到账户，而对方不持有该账户的密钥。 |
| "为一个地址导出 UIVK，只会显示该地址的信息。" | viewing key 的范围是账户。UIVK 会显示该账户中每个 pool 的收款活动。 |
| "`zcash-cli z_exportviewingkey` 仍然有效。" | 不再有效。zcashd 于 2026 年 7 月 18 日停止支持并终止运行；请改用 Zallet 的 `z_exportviewingkey` / `z_importviewingkey`。 |
| "将 viewing key 粘贴到网页工具中是安全的，因为它是只读的。" | 只读仍意味着你把该账户的全部交易历史交给网站运营者。请将密钥导入你自己运行的钱包。 |
| "Zallet 可以导入 Zallet 能导出的任何 viewing key。" | 不可以。Zallet 只能导入 Sapling 扩展完整 viewing key；统一 `uview…` 密钥必须导入接受统一密钥的钱包，例如 Zkool。 |

## 相关页面

- [支付披露](/zcash-tech/payment-disclosures) — 证明单笔支付的指定信息，而不授予对账户的持续访问权限
- [统一地址](/zcash-tech/unified-addresses) — 承载 viewing key 接收者信息的地址层
- [Ironwood](/zcash-tech/ironwood) — NU6.3 引入的屏蔽 pool，Orchard 会迁移到该 pool
- [turnstile](/zcash-tech/the-turnstile) — 查看者可以监测的 Orchard-至-Ironwood 迁移机制
- [屏蔽冷签名](/zcash-tech/shielded-cold-signing) — 硬件钱包如何共享 viewing key 并保留花费密钥
- [钱包](/using-zcash/wallets) — 钱包、viewing key 支持情况和 Ironwood 就绪状态的完整目录
- [从 Viewing Key](/guides/viewing-key-transaction-export) 导出交易历史 — 将导入的密钥转换为包含完整 txid/手续费/备忘录信息的历史文件

## 资源

请仅在有需要时使用 viewing key，并优先选择足以回答问题的最窄范围密钥。

- [支付披露](/zcash-tech/payment-disclosures) - 证明单笔支付的指定信息，而不授予对账户的持续访问权限
- [ZIP 326：NU6.3 对钱包的影响](https://zips.z.cash/zip-0326) — viewing key 在 Orchard 和 Ironwood pool 中的工作方式
- [ZIP 318：Orchard 到 Ironwood 的迁移](https://zips.z.cash/zip-0318) — 钱包如何迁移自己的 Orchard 资金，以及 viewing key 能识别什么
- [ZIP 310](https://zips.z.cash/zip-0310) — viewing key 规范
- [Zallet 更新日志](https://github.com/zcash/zallet/blob/main/CHANGELOG.md) — 各个版本新增了哪些 RPC 方法
- [Zkool README](https://github.com/hhanh00/zkool2/blob/main/README.md) — 支持的账户和密钥类型
- [ECC，《viewing key 详解》](https://electriccoin.co/blog/explaining-viewing-keys/)
- [ECC，《选择性披露与 viewing key》](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ECC，Zcash Viewing Key 视频演讲](https://www.youtube.com/watch?v=NXjK_Ms7D5U&t=199s)
