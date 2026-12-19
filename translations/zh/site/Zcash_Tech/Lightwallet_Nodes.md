<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Lightwallet_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# Zcash 轻钱包节点

## 简要说明

* 大多数人通过轻钱包使用 Zcash，轻钱包不会下载整个 blockchain，而是连接到已经完成这项工作的服务器。
* 如今常见的轻钱包服务软件有 3 种：**lightwalletd**（最初的版本，使用 Go 编写）、**Zaino**（Rust 索引器）和 ztreamer（由 Zcash Labs 开发的高性能 Rust 索引器，为公开的 fastz.cash 网络提供支持）。
* 你的密钥不会离开设备，服务器无法花费你的资金，也无法读取完全屏蔽交易中的金额和备忘录。
* 服务器很容易获知的是你的 IP 地址和活动时间。屏蔽交易保护的是 blockchain 上发生的事情，不会隐藏你与服务器之间的连接。
* Tor 会隐藏你的 IP 标识；基于 `zcash_client_backend` 构建的钱包支持此功能，而在 ZODL 中，它是“高级设置”中的一个选项。
* ZODL for Android（3.20.0 及更高版本）默认也会通过 [Oblivious HTTP（OHTTP）](/zcash-tech/oblivious-http)建立隐私连接来隐藏你的 IP：中继能看到你的 IP，但看不到你的请求；ZODL 的网关能看到你的请求，但看不到你的 IP。
* 你可以更改钱包使用的服务器，也可以运行自己的服务器。lightwalletd、Zaino 和 ztreamer 都是开源软件。

## 核心说明

大多数人通过轻钱包使用 Zcash，轻钱包不会下载整个 blockchain，而是连接到已经完成这项工作的服务器。本页会介绍这些服务器是什么、它们能看到和不能看到你的哪些信息、如何通过 Tor 路由连接，以及如何更改钱包使用的服务器。

如今常见的轻钱包服务软件有 3 种。**lightwalletd** 是最初的服务，使用 Go 编写。**Zaino** 是较新的索引器，使用 Rust 编写，是 zcashd 弃用工作的一部分。**ztreamer** 是由 Zcash Labs 开发的高性能 Rust 索引器，为公开的 fastz.cash 网络提供支持。

### 轻钱包服务器的作用

轻钱包服务器位于你的钱包与 Zcash blockchain 之间，为钱包提供一种节省带宽的链数据视图。它会为你完成 3 项工作。

它会提供紧凑区块。它发送的不是完整区块，而是只包含钱包所需信息的紧凑形式，用于检测发往你屏蔽地址的支付、检测对你 notes 的花费，并更新你的见证数据。

它会转发你的交易。你发起交易时，钱包会把已完成的交易交给服务器，由服务器将其广播到网络。

它会回答链上查询，例如当前高度，以及钱包所需的手续费信息。

钱包仍会在本地完成隐私相关的工作。它保存你的密钥，在区块中尝试解密以查找你的 notes，并在你的设备上构建和签署交易。

### 服务器能看到和不能看到的内容

这部分很容易理解错。你的密钥不会离开设备，但这并不意味着服务器无法获知你的任何信息。

这里参考的是 [Zcash 钱包应用的威胁模型](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html)。如果你关心此事，值得从头到尾读一遍。该模型列出了几类对手。本页关注的是能够监视钱包与互联网之间、以及服务器与互联网之间流量的对手。服务器运营者必然能接触到其中一部分流量，因为你的钱包会直接连接到他们的服务器。

先看受到保护的内容。面对模型中的所有对手，包括已攻陷服务器的对手，服务器“无法获知用户的任何加密密钥材料（花费密钥、viewing key、助记词等）”，无法盗取你的资金，也无法让你发送自己不打算发送的资金。完全屏蔽交易中的金额和备忘录仍处于加密状态。

接下来是未受保护的内容。威胁模型将以下情况列为流量监视型对手可能利用的已知弱点：

| 弱点 | 方式 |
|:--|:--|
| 判断你的身份 | “对手知道用户的 IP 地址，这可能使其确定用户的真实身份” |
| 大致判断你的位置 | 在“地理位置数据库”中查询你的 IP，以估算你的位置 |
| 判断你是否发送或接收了屏蔽交易，以及发生的时间 | 发送交易“会使用更多带宽，即使连接已加密，这一点仍可被观察到”。模型还指出，服务器本身可以看到发送和接收行为 |
| 统计你随时间进行的交易数量 | 在更长时间内观察相同的带宽模式 |
| 发现重复出现的支付模式 | 观察活动发生的时间 |
| 判断某个地址是否属于你 | 已知某个地址的对手“可以向该地址发送资金，并观察钱包获取该地址时是否出现带宽峰值” |

模型还指出，通常情况下会假设“用户与 lightwalletd 服务器运营者之间存在信任关系”。

坦率地说，轻钱包服务器无法花费你的资金，也无法读取屏蔽交易中的金额或备忘录。它很容易获知的是你的 IP 地址和活动时间，而这两者结合起来可以透露很多个人信息。屏蔽交易保护的是 blockchain 上发生的事情，但它们本身不会隐藏你与服务器之间的连接。

## 视觉 / 类比

想象一座公共图书馆，里面收藏着所有曾经印刷过的报纸。全节点就像把整个档案带回家的读者。轻钱包则像向图书管理员索取每日摘要的读者：一张薄薄的纸，只包含判断是否有内容与自己相关所需的信息。

这份摘要是密封的：图书管理员负责整理，却无法看出哪些内容与你有关；你则在家中用自己的密钥打开它。这就是紧凑区块，而在你的设备上打开它的过程就是试解密。

但图书管理员仍能看到哪位读者进门、进门的时间，以及读者带走的文件有多厚。这对应 IP 地址和活动时间，工作人员从柜台就能看到，无论信封封得多严密。Tor 相当于派一名匿名信使：图书管理员仍会交出同一份文件，但不知道它会送到谁家。

## 深入探讨

### 通过 Tor 路由

Tor 会切断你的 IP 地址与钱包流量之间的关联，从而隐藏上表中最有力的身份标识。

许多 Zcash 钱包基于 Rust 库构建，这些库已经支持此功能。zcash_client_backend 包含一个基于 [Arti](https://tpo.pages.torproject.net/core/arti/) 的 Tor 模块；它是 Tor 的 Rust 实现，因此钱包无需附带独立的 Tor 客户端，就能通过 Tor 路由同步、交易广播和价格查询。

**Zaino** 开发者也提出了相同的理由，并直接引用威胁模型：“需要使用匿名传输协议（例如 Nym 或 Tor），以隐藏客户端身份，避免被 Zcash 索引服务器识别”。

在 **ZODL** 中，Tor 是“高级设置”中的一个选项。钱包的发布说明建议用户选择手动连接模式，“并在‘高级设置’中启用 Tor”，以便“减少元数据暴露”。在恢复钱包之前，应用还会提供启用 Tor 的选项；如果不这样做，一个新的 IP 地址就会在恢复时与整段钱包历史关联起来。

有 2 点需要注意。Tor 会向服务器隐藏你的 IP，但不会改变服务器从你发出的请求中获知的信息。洋葱路由会增加延迟，因此同步时间会更长。自己运行服务器则能以另一种方式解决信任问题，因为运营者就是你自己。

### 通过 OHTTP 建立隐私连接

从 3.20.0 版本起（2026 年 11 月），ZODL for Android 默认通过 [Oblivious HTTP](/zcash-tech/oblivious-http) 连接其服务器。钱包会为 ZODL 的 OHTTP 网关密封每个请求，并通过由独立运营者运行的中继发送。中继能看到你的 IP 地址，但看不到请求；网关及其背后的 lightwalletd 能看到请求，但只能看到中继的地址。只有在中继和网关运营者不合并各自记录的情况下，这种方式才能保护你；而且它只保护与 ZODL 自有服务器之间的连接，不保护你自行选择的自定义服务器。

### Zaino：Rust 索引器

[Zaino](/zcash-tech/zaino) 是 Zingo 团队使用 Rust 编写的索引器，旨在作为 zcashd 弃用工作的一部分取代 lightwalletd。它为轻客户端、全客户端和区块浏览器提供服务，并读取“由 Zebra 或 zcashd 全验证器”保存的链数据。

它仍在积极开发中，0.10.1 版本于 2026 年 9 月发布。在可行的情况下，它会尽量与 lightwalletd 保持向后兼容，因此钱包无需重写就能连接到它。

Zaino 有自己的页面，介绍其架构并配有示意图，因此本页只介绍它作为轻钱包服务器的作用。

### ztreamer 和 fastz.cash

[ztreamer](https://github.com/zcashlabs/ztreamer) 是由 Zcash Labs 使用 Rust 编写的高性能 Zcash 索引器和轻钱包服务器。它专为低延迟和高吞吐量而设计，为公开的 [fastz.cash](https://forum.zcashcommunity.com/t/announcing-fastz-cash-rpc-by-zcash-labs/59478) 索引器网络提供支持（该网络于 2026 年 11 月 19 日公布）。

fastz.cash 运行着多个区域边缘服务器（目前位于法兰克福、伦敦、弗吉尼亚州、俄勒冈州、圣保罗、新加坡和大阪）。每个区域都有自己的全节点和本地 ztreamer 索引。TLS 在节点处终止。测得的 GetLatestBlock 调用全球首次响应中位时间约为 35 毫秒。据报告，区块范围同步速度比近期的 lightwalletd 快约 3 倍；其索引占用空间较小（约 18 GB），因此可以实际部署更多边缘节点。

服务状态和最近的端点：[status.fastz.cash](https://status.fastz.cash)。

**隐私说明：** fastz.cash 也运行 Valar Group 的 wallet-pir 服务。Vizor 用户目前可以使用它进行隐私同步查询，减少服务器获知用户请求哪些 notes 或范围的元数据。这是在上文所述常见轻钱包威胁模型基础上增加的一层隐私保护；它不能取代 Tor，也不能取代对运营者的选择。

ztreamer 是开源软件，可以独立运行（嵌入式 Zakura 节点模式或远程模式）。与 lightwalletd 和 Zaino 一样，它通过 gRPC 提供轻钱包协议服务。它仍在积极开发中，既被定位为生产基础设施，也被用作试验未来轻钱包协议改进的基础。

### 自行运行

最好的选择是自己成为运营者，从而彻底消除信任问题。这 3 种服务器都是开源软件：Go 编写的 [lightwalletd](https://github.com/zcash/lightwalletd)、使用 Rust 编写的 [Zaino](https://github.com/zingolabs/zaino)，以及使用 Rust 编写的 [ztreamer](https://github.com/zcashlabs/ztreamer)。它们从全验证器读取数据，因此你还需要 [Zebra](/zcash-tech/zebra-full-node) 或 Zakura。zec.rocks 服务器通过 [Zcash Stack](/guides/zcash-stack) 部署。这是一个开源 Helm chart 和 Docker Compose 工具包，可将 Zebra 和 lightwalletd 一起运行。

## 实际应用

### 服务器列表

[hosh.zec.rocks](https://hosh.zec.rocks/zec) 仪表板会追踪公开服务器及其运行状况，可用于检查哪些服务器实际在线。[status.zec.rocks](https://status.zec.rocks/) 会显示服务状态。要查看 fastz.cash 网络，请访问 [status.fastz.cash](https://status.fastz.cash)。

编写本页时，该仪表板上列出的服务器：

| 服务器 | 说明 |
|:--|:--|
| zec.rocks:443 | 旁边还列出了区域端点：na.zec.rocks、eu.zec.rocks、ap.zec.rocks 和 sa.zec.rocks |
| zec-node.cakewallet.com:443 | 使用 Cake Wallet 的域名 |
| zec.0xrpc.io:443 | 由 0xRPC 运行，该服务为多个链提供免费公共端点，并征求捐款以满足容量需求 |
| zaino.unsafe.zec.rocks:443 | Zaino 实例。请留意主机名，并将其视为实验性服务 |
| testnet.zec.rocks:443 | 测试网；另有一个 Zaino 测试网实例，列于 zaino.testnet.unsafe.zec.rocks |
| rpc.fastz.cash | 由 Zcash Labs 提供的公开 ztreamer 网络。请查看 status.fastz.cash，了解区域端点和运行状况。 |
| zero.zec.rocks:443 | 运行 [zero-indexer](https://github.com/ShieldedLabs/zero-indexer)：照常同步；Orchard 交易会发送到一个共享 hub，由其发布。证明状态见 [ZecBlock](https://zecblock.com/network/attestations) |
| shield.fastz.cash:443 | Zcash Labs 的 zero-indexer 服务器，设计与 zero.zec.rocks 相同 |

请查看仪表板，而不要仅凭这份列表判断。运营者会来来去去，这样的页面也会逐渐过时。

### 更改钱包中的服务器

如果你想选择信任的运营者、在不同运营者之间分散活动，或连接到自己的服务器，这样做会很有用。

以下菜单路径在本页更新时是准确的，但钱包界面会变动，因此请将其作为提示，而非精确路径。查找“高级设置”或服务器选项。

#### ZODL

前身是 Zashi。点击右上角的齿轮图标，然后进入“高级设置”。Tor 位于同一页面。ZODL 还提供“切换服务器”快捷选项，当同步失败是由服务器版本过旧导致时，可以使用该选项。

自 3.20.0 版本起，Android 的服务器页面有 3 种连接模式：**隐私模式**（默认，通过 OHTTP 连接到 ZODL 的服务器）、**公开模式**（自动切换到速度最快的公共服务器）和**手动模式**（选择服务器，包括自定义服务器）。更新之前设置的自定义服务器会保持原样。

#### Zkool

它是 Ywallet 的后继产品，由同一位开发者开发（Ywallet 本身已停止维护，且在 Ironwood 之后无法跟进网络变化）。在账户页面顶部点击齿轮图标（“打开设置”），然后找到“轻节点服务器”字段。旁边的列表按钮可从已知服务器中进行选择，下方的“Direct / Tor / Nym / Proxy”开关用于设置钱包的连接方式。

#### Zingo

点击左上角的汉堡菜单，然后进入“设置”，再向下滚动。

![Zingo server settings](/content-images/ea8f7672-e644-41a5-a422-db131740404a-2626f5fa79.webp)

#### eZcash

点击左上角的汉堡菜单，然后进入“设置”，再进入“高级”。

![eZcash server settings](/content-images/655c0172-61a0-4322-b8cf-4eee4bb53b51-0b93df2e71.webp)

这些截图拍摄于 2025 年 3 月，此后应用已发布新版本，因此按钮位置可能有所变动。

## 常见误解

**以为服务器能读取你的交易**。它做不到。你的密钥保存在设备上，完全屏蔽交易中的金额和备忘录仍处于加密状态，即使服务器已被攻陷也一样。

**把“屏蔽”理解成“匿名连接”**。屏蔽交易保护的是 blockchain 上发生的事情。你的 IP 地址和活动时间属于另一个层面，而服务器看到的正是这些信息。

**以为 Tor 能抹去所有痕迹**。Tor 会向服务器隐藏你的 IP，但不会改变服务器从你发出的请求中获知的信息，也会增加同步延迟。

**相信 wiki 页面上的服务器列表**。运营者会来来去去。将钱包连接到任何服务器之前，请查看 [hosh.zec.rocks](https://hosh.zec.rocks/zec) 和 [status.fastz.cash](https://status.fastz.cash)，确认哪些服务器实际在运行。

## 总结

轻钱包让你无需占用大量磁盘空间，就能使用屏蔽 pool，这是一个不错的取舍。只要清楚自己交换的是什么即可。服务器无法拿走你的资金，也无法读取屏蔽金额，但很容易看到你的 IP 地址和交易时间。通过 Tor 路由，谨慎选择运营者，或自己运行服务器。

## 相关页面

- [谁能看到你的 Zcash Payment](/start-here/who-can-see-your-zcash-payment) — 从入门角度探讨同一个问题。
- [Oblivious HTTP（OHTTP）](/zcash-tech/oblivious-http) — 介绍 ZODL 的隐私连接如何向其服务器隐藏你的 IP 地址，以及它与 Tor 的比较。
- [区块浏览器能看到什么](/zcash-tech/what-a-block-explorer-can-see) — 介绍链上可见的内容，以及服务器端可见内容的区别。
- [Zaino](/zcash-tech/zaino) — 架构图，以及 Rust 索引器的更广泛作用。
- [Zinder](/zcash-tech/zinder) — Zcash Foundation 的 alpha 索引器，它通过兼容 lightwalletd 的适配器为轻钱包提供服务。
- [Zebra 全节点](/zcash-tech/zebra-full-node) — 轻钱包服务器读取数据所使用的验证器。
- [Zcash 钱包同步](/zcash-tech/zcash-wallet-syncing) — 介绍服务器发送的紧凑区块如何由钱包处理。
- [ztreamer](https://github.com/zcashlabs/ztreamer) — fastz.cash 网络使用的高性能 Rust 索引器。

**最后更新：**2026 年 11 月
