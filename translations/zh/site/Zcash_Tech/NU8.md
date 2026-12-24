<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8，简单解读

*为Zcash这栋房子换新锁*

<<<<<<< HEAD
> **截至 2026 年 12 月 19 日的状态：**NU8于 2026 年 12 月 17 日 03:33 UTC 在主网区块 **3,685,000** 激活（美国时区为 12 月 16 日晚上）。[ZIP 280](https://zips.z.cash/zip-0280)于 2026 年 12 月 13 日设定了此高度；其状态仍为草案。NU8于测试网区块 4,726,000 激活。
=======
> **截至 2026 年 12 月 19 日的状态：**NU8已于 2026 年 12 月 17 日 03:33 UTC（美国各时区的 12 月 16 日晚间）在主网（Mainnet）区块（block）**3,685,000** 激活。[ZIP 280](https://zips.z.cash/zip-0280)于 2026 年 12 月 13 日确定了这一高度；其状态仍为草案。NU8已在测试网（Testnet）区块 4,726,000 激活。
>>>>>>> i18n/sync-4defef01-win6-shard1

## 简要说明

- NU8是最新的 Zcash [网络升级](/start-here/network-upgrades)，旨在让Zcash为量子计算机做好准备。
- 透明ZEC将新增一种地址。发送到该地址的币只能通过**Bonsai**消费，这是一种基于哈希函数构建的签名。
- **Sapling** pool 将变为只出不进。你仍可消费和转移Sapling币，但新币将无法再进入。
- 交易将采用一种新格式：**v7**。旧格式仍可使用。
<<<<<<< HEAD
- 区块仍为 25 秒。NU8于 2026 年 12 月 17 日在 Mainnet 的区块高度 3,685,000 处激活。
=======
- 区块仍为 25 秒。NU8已于 2026 年 12 月 17 日在 Mainnet 的第 3,685,000 个区块激活。
>>>>>>> i18n/sync-4defef01-win6-shard1

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 适合哪些人阅读

- 在新闻中看到"NU8"或"抗量子Zcash"，想快速了解相关内容的新手
- 在透明地址、Sapling地址或硬件钱包中持有ZEC的任何人
- 需要一个页面链接的撰稿人和版主

<br/>

## Zcash这栋房子

把Zcash想象成一栋有 3 扇门的房子。

- **玻璃店面**代表透明一侧。透明 `t` 地址的运作方式与 Bitcoin 相同，任何人都能查看其中内容。媒体估算，那里约有 745 万ZEC的公钥已经暴露（[Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)）。
- **侧门**是[Sapling](/zcash-tech/sapling)，也就是较早的屏蔽 pool。
- **保险箱**是[Ironwood](/zcash-tech/ironwood)，也就是较新的屏蔽 pool。其 note 可以转入未来的后量子协议。

大型量子计算机有朝一日可能破解旧锁，因为它们依赖椭圆曲线数学。目前还不存在这样的机器。Zcash开发者倾向于提前换锁，以免有人尝试开门。

<br/>

## NU8有哪些变化

### 为店面换新锁

目前，透明币通过ECDSA签名进行消费。量子计算机可能伪造这种签名。NU8新增了一种地址，其中的币通过**Bonsai**（[ZIP 274](https://zips.z.cash/zip-0274)）进行消费。Bonsai仅由哈希函数构建，研究人员尚未发现能快速攻击优质哈希函数的量子方法。硬件钱包可在几秒内完成签名。将其纳入Zcash的规则见[ZIP 273](https://zips.z.cash/zip-0273)。

旧的透明币仍可照常使用和消费。只有发送到新地址的币才会获得新的保护，因此钱包支持后，用户需要转移一次自己的币。

Bonsai的设计仍在审查中，尚未接受独立安全审计。

### Sapling将变为只出不进

NU8之后，将无法再向Sapling pool（[ZIP 219](https://zips.z.cash/zip-0219)）转入任何新币。你仍可消费Sapling币，在Sapling地址之间发送，并将其转出到Ironwood或其他地方。矿工将无法再从Sapling获得区块奖励。

原因是量子攻击成功后，Sapling note 将无法找回。关闭入口可以阻止 pool 继续扩大，让开发者专注于Ironwood。Zcash以前也采取过这种做法。Sprout已于Canopy停止接收新币，Orchard则于NU6停止接收。3。

你的Sapling币并未被冻结。

### 新的交易格式 v7

交易就像一个带隔层的运输箱。v7 格式（[ZIP 248](https://zips.z.cash/zip-0248)）采用一份商定好的隔层清单，开发者以后可以添加新隔层，无需重新设计箱子。v5 和 v6 格式仍然有效，节点会接受这 3 种格式。

### 其他小项

- ZIP 280 还列出了网络可持续性机制的移除规则（[ZIP 233](https://zips.z.cash/zip-0233)）、明确的手续费（[ZIP 2002](https://zips.z.cash/zip-2002)）以及一项资金变更（[ZIP 1018](https://zips.z.cash/zip-1018)）：设立新的锁箱，用于未来的开发和法律辩护基金，并将Zcash Community Grants资金中的 50,000 ZEC转入网络可持续性机制。
- 开发者通过共识分支 ID `0x42E13092`识别此次升级。

<br/>

## NU8不会做什么

- 它不会让屏蔽池完全具备后量子安全性。该 pool 将在后续步骤推出，而NU8会为其做好准备。
- 区块仍为 25 秒，这是[NU7](/zcash-tech/nu7)于 2026 年 11 月 6 日设定的速度。将区块缩短至 20 秒的想法已被放弃。

<br/>

## 你需要做什么

### 如果你持有ZEC

目前什么都不用做。等你的钱包发布支持NU8的更新后：

1. 更新你的钱包。
2. 将透明币转到新的后量子地址。
3. 使用钱包提供的迁移工具，将Sapling币转到Ironwood。

旧币仍可消费，因此无需着急。

### 如果你在开发钱包

<<<<<<< HEAD
NU8已在 Mainnet 上激活，因此分支 ID 和激活高度已确定。添加对新地址收款、余额显示、签名、Ledger和Keystone固件、迁移工具，以及防止重复使用一次性密钥的保护机制的支持。

### 如果你运行节点

NU8自区块高度3,685,000起已激活。不支持NU8主网的节点版本在达到该高度前就已停止发布，且已被网络切断连接；如果你还没有升级，请尽快升级。

- **Zebra**：优先使用 [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（或 8.0.0）。两者均遵循 NU8。支持至区块 3,777,123（约为 2027 年 1 月 12 日）。
- **Zakura**：优先使用 [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（或 1.10.1 / 1.10.0）。所有版本均支持 Mainnet NU8。支持窗口约在区块 3,728,739 结束（2026 年 12 月下旬）。
- **lightwalletd**：升级至 [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)。v0.6.3 及更早版本无法解析 V7 交易，并会在区块 3,685,000 停止同步。

### 如果你运营交易所或挖矿 pool

区块奖励不再能够支付到Sapling，将新币屏蔽到Sapling的功能也会停止。请规划使用Ironwood或透明的收款地址，以及新的地址类型。
=======
NU8已在主网（Mainnet）上激活，因此分支 ID 和激活高度已经确定。新增对新地址（addresses）收款、余额显示、签名（signing）、Ledger和Keystone固件、迁移工具（migration tools）以及防止重复使用一次性密钥的保护机制的支持。

### 如果你运行节点 (node)

NU8 自区块 3,685,000 起已激活。不支持 NU8 主网的节点版本已在该高度之前停止运行，并与网络断开连接，因此如果尚未升级，请立即升级。

- **Zebra**：优先使用 [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（或 8.0.0）。两个版本均遵循 NU8。支持持续至区块（block）3,777,123（约 2027 年 1 月 12 日）。
- **Zakura**：优先使用 [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（或 1.10.1 / 1.10.0）。所有版本均支持主网（Mainnet）NU8。支持期限在区块 3,728,739 附近结束（2026 年 12 月下旬）。
- **lightwalletd**：升级至 [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)。v0.6.3 及更早版本无法解析 V7 交易（transactions），并会在区块 3,685,000 停止同步。

### 如果你运营交易所或挖矿 pool

区块（Block）奖励将无法再支付到Sapling，将新币屏蔽（Shielding）并存入Sapling的功能也将停止运作。请为使用Ironwood或透明（Transparent）收款地址（Address）以及新地址类型做好准备。
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## 持币者投票

一项独立的持币者投票于 12 月 5 日开始，并于 2026 年 12 月 8 日美国东部时间上午 8 点结束（[公告](https://x.com/ZakuraZcash/status/2129364079995478024)由Zakura发布）。投票提出了 3 个问题：透明交易采用基于哈希的签名；如果漏洞得到证实，则暂时暂停Ironwood；以及关闭向Sapling存入资金的功能。约有 163 万ZEC参与，每个问题的赞成票都超过 99.5%（[The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)、[CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)）。

这项投票不具约束力。ZODL支持这 3 项措施的目标，但没有为投票本身背书；该组织还指出，Sapling存款已纳入草案NU8范围（[ZODL在Zcash社区论坛](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)上阐述的立场）。开发者通过 ZIP 协调升级。Ironwood暂停仅作为紧急情况下的投票问题提出，NU8并没有这样的开关。请参阅[屏蔽持币者投票](/zcash-tech/shielded-coinholder-voting)。

<br/>

## 常见误解

- **"NU8能让Zcash全部具备抗量子能力。"**它涵盖透明一侧，并开始关闭Sapling。完全后量子安全的屏蔽 pool 将在后续步骤推出。
- **"我的旧 t 地址会自动变安全。"**只有转到新的后量子地址的币才能获得保护。
- **"我的Sapling币会被冻结。"**NU8之后仍可消费和迁移。
- **"投票决定了NU8。"**投票不具约束力。升级由 ZIP 和开发者决定。
- **"Bonsai就是ZIP 248。"**Bonsai是ZIP 274。ZIP 248 是交易格式。
- **"区块会再次加快。"**区块仍为 25 秒。

<br/>

## 术语表

<<<<<<< HEAD
| 术语 | 通俗含义 |
|---|---|
| NU8 | 最新的 Zcash网络升级（在主网上于区块 3,685,000 激活），定义见 ZIP 280 |
| Post-quantum | 旨在抵御大型量子计算机发起的攻击 |
| Bonsai | 一种由哈希函数构建、用于透明币的签名方案（ZIP 274） |
| Transparent address | 一种公开地址，以 `t` 开头，作用类似 Bitcoin 地址 |
| Sapling | 较旧的屏蔽池，将转为仅允许退出 |
| Ironwood | 较新的屏蔽池，是私密 ZEC 的归属地 |
| v7 transaction | 来自 ZIP 248 的新交易格式 |
| Consensus branch ID | 用于标识一组网络规则的数字 |
=======
| 术语 | 通俗释义 |
|---|---|
| NU8 | 最新的 Zcash 网络升级（network upgrade），由 ZIP 280 定义，已在主网（Mainnet）区块（block）3,685,000 激活 |
| Post-quantum | 旨在抵御大型量子计算机的攻击 |
| Bonsai | 一种基于哈希函数构建的签名（signature）方案，用于透明（transparent）币（ZIP 274） |
| Transparent address | 以 `t` 开头的公开地址，工作方式类似 Bitcoin 地址 |
| Sapling | 较早的屏蔽池（shielded pool），将变为只允许转出 |
| Ironwood | 较新的屏蔽池，用于存放私密的 ZEC |
| v7 transaction | ZIP 248 引入的新交易格式 |
| Consensus branch ID | 用于标识一组网络规则的编号 |
>>>>>>> i18n/sync-4defef01-win6-shard1

<br/>

## 资源

- [ZIP 280：NU8网络升级](https://zips.z.cash/zip-0280)的部署
- [ZIP 273：后量子透明协议](https://zips.z.cash/zip-0273)
- [ZIP 274：Bonsai，一种后量子透明签名方案](https://zips.z.cash/zip-0274)
- [ZIP 219：禁止向Sapling链价值 pool 添加新价值](https://zips.z.cash/zip-0219)
- [ZIP 248：可扩展交易格式](https://zips.z.cash/zip-0248)
- [Zcash社区论坛：ZODL对独立持币者投票的立场](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura：X 上的持币者投票公告（2026 年 12 月 5 日）](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block：Zcash持有者以近乎全票通过的投票支持后量子升级（2026 年 12 月 8 日）](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy：Zcash持有者支持 3 项量子安全措施](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing：Zcash开发者公布Bonsai（2026 年 12 月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 相关页面

- [NU7](/zcash-tech/nu7)
- [Bonsai，简单解读](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash是否具备后量子安全性？](/zcash-tech/is-zcash-post-quantum)
- [后量子安全性](/zcash-tech/post-quantum-security)
- [屏蔽持币者投票](/zcash-tech/shielded-coinholder-voting)
- [Zcash网络升级](/start-here/network-upgrades)

_由[Olly Okeev](https://x.com/OllyOkeev)为ZecHub撰写。_
