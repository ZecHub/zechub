<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# NU7

NU7于2026年11月6日（02:34 UTC；美国时区为11月5日晚间）在Zcash Mainnet 的区块3,543,405激活，并已上线运行。

> **历史记录。** 本页描述的是NU7于2026年11月6日激活时的状态。后续网络升级可能已更改这些规则。当前状态请参见[网络升级](/start-here/network-upgrades)。

NU7是一次Zcash[网络升级](../start-here/network-upgrades)，由[ZIP 259](https://zips.z.cash/zip-0259)部署。它将区块间隔从75秒缩短到25秒，限制每个区块可容纳的屏蔽操作数量，开始将60%的交易手续费移出流通，以便之后重新发行给矿工，并使第4版交易失效，从而退役旧的Sprout pool。它没有引入新的交易格式。其共识分支 ID 为`0x77190ad9`。

## 概览

| | |
|---|---|
| **激活时间** | Mainnet 区块3,543,405，2026年11月6日，02:34 UTC。Testnet：区块4,465,026，2026年10月4日 |
| **部署方** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **共识分支 ID** | 77190ad9 |
| **主要变化** | 25秒区块（[ZIP 218](https://zips.z.cash/zip-0218)）、屏蔽操作限额、网络可持续机制（[ZIP 235](https://zips.z.cash/zip-0235)、[ZIP 237](https://zips.z.cash/zip-0237)）、禁止第4版交易（[ZIP 2003](https://zips.z.cash/zip-2003)） |
| **区块补贴** | 每个区块0.52083333 ZEC，低于此前的1.5625。每天仍会发行约1,800 ZEC |
| **手续费** | 从区块8,939,664开始（预计在2031年2月左右），每个区块60%的手续费将移出流通并重新发行给矿工 |
| **Sprout** | 无法花费，因为只有第4版交易才能花费它 |
| **软件** | Zebra 7.0.0或更高版本。没有支持NU7的zcashd版本 |

## 为什么这很重要

在NU7之前，首次确认平均需要等待75秒，对于商店柜台、交易所存款或跨链兑换来说都太慢。NU7将等待时间缩短到约25秒，同时没有增发更多ZEC：每个区块的奖励降至三分之一，因此每日发行量保持不变。这也是首次加入旨在区块奖励减少后为网络安全提供资金的机制。

刚接触Zcash？先阅读[什么是ZEC和Zcash](../start-here/what-is-zec-and-zcash)以及[屏蔽池](../using-zcash/shielded-pools)，然后再回到这里。

## 形象类比

把链想象成一条火车线路。在NU7之前，每75秒发一班车，每班最多可载入2 MB能容纳的乘客。NU7每25秒发一班车，每位司机获得的报酬是旧标准的三分之一，因此每日总额相同；同时，它限制每班车可搭载的最重乘客（屏蔽操作）数量，避免任何一班车耗时过久而无法完成检查。

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7的变化

### 25秒区块目标间隔（ZIP 218）

- 难度调整现在以每**25秒**产生一个区块为目标，而非75秒，因此区块产生频率提高到原来的3倍。
- 区块补贴除以3：当前减半周期内，每个区块为**0.52083333 ZEC**（此前为1.5625 ZEC）。每日发行量仍约为1,800 ZEC（每天3,456个区块，而非1,152个）。
- 减半仍每4年发生一次。由于区块生成更快，下次减半移至区块**6,132,390**，按25秒间隔预计在2028年11月下旬发生（ZIP 259）。
- 难度均值窗口从17个区块增至**102个区块**，因此调整参考的时间跨度仍大致相同。
- 默认交易过期时间从40个区块增至**120个区块**，仍约为50分钟。

### 屏蔽操作限额（ZIP 218）

现在每个区块都有共享预算和按 pool 设定的上限：

| 限额 | 每个区块 |
|---|---|
| 所有 pool 中的屏蔽操作总数 | 330 |
| Orchard操作 | 330 |
| Ironwood操作 | 330 |
| Sapling输入 + 输出 | 300 |
| Sprout JoinSplits | 不允许 |

在NU7之前，一个完整的2 MB区块可容纳约617个Orchard或Ironwood操作，或约2,107个Sapling输出，且没有按 pool 设定的限额。ZIP 218设定了新的上限，因此即使区块数量增加到3倍，对节点和钱包同步而言，最坏情况下的负担也低于此前（例如，轻客户端屏蔽同步带宽上限从每天约271 MB降至169 MB）；与此同时，Orchard协议吞吐量增加了一倍以上（对于双操作交易，每秒约从2.9笔增至6.6笔）。

### 网络可持续机制（ZIP 235 + ZIP 237）

- **移除手续费（ZIP 235）：** 每个区块中60%的交易手续费会移出流通；其余40%仍像以前一样给矿工。与销毁不同，被移除的ZEC会被记录，以便日后重新发行。
- **重新发行（ZIP 237）：** 被移除的ZEC保存在名为 NSM Value Balance 的公开共识状态中。其初始值来自NU7，为矿工过去未领取的资金。从区块**8,939,664**开始（预计在2031年2月左右），每个区块都会在正常减半计划之外，按固定比例发行这笔余额。
- 供应上限不会提高。余额归零后，发行量将与旧的减半计划完全一致。
- NU7**没有**部署[ZIP 233](https://zips.z.cash/zip-0233)（由用户自愿移除）或[ZIP 234](https://zips.z.cash/zip-0234)（以平滑曲线取代减半）。在ZIP 237中，持币者投票选择了保留减半的设计。
- 具体数字（368.58 ZEC初始值、每区块重新发行比例、为何从区块8,939,664开始）请参见[网络可持续机制](./Network_Sustainability_Mechanism.md)页面。

### 禁止第4版交易（ZIP 2003）

- 从NU7起，所有第4版交易均无效：不仅包括Sprout转账，也包括以 v4 格式构建的仅透明交易和Sapling交易。第5版（NU5）和第6版（[Ironwood](../zcash-tech/ironwood)）交易不受影响。
- Sprout转账仅存在于 v4 格式中，因此[Sprout](../zcash-tech/sprout) pool 已无法花费。参见[恢复资金](../using-zcash/recovering-funds)。

### 其他较小变化

- 修订开发基金规则，使资金流适用于25秒区块（[ZIP 207](https://zips.z.cash/zip-0207)修订版2、[ZIP 214](https://zips.z.cash/zip-0214)修订版3），并更新资金流地址列表（[ZIP 2008](https://zips.z.cash/zip-2008)）。
- NU7节点在 Mainnet 上公布网络协议版本**170190**，并在激活后断开与旧版本节点的连接。

## NU7没有做什么

- **没有新的交易格式。** NU7有意避免在Ironwood引入 v6 交易后，紧接着又让钱包和解析器迁移一次。
- **没有改变供应上限或4年一次的减半节奏。**
- **没有改变 coinbase 成熟度。** 挖出的币仍需等待100个区块才能花费（现在约42分钟，而非约2小时）。
- **没有新增屏蔽池。** Ironwood（NU6.3）仍是最新的 pool；Orchard仍只能用于花费，这一情况自Ironwood以来一直如此。

## 各方需要做什么

- **节点运营者：**运行 [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) 或更高版本。Zebra 7 会在首次启动时将数据库从格式 v28 升级到 v29，而 Zebra 6.x 无法读取 v29，因此升级前请备份 `state/v28`。`zcashd` 没有 NU7 版本（其最新版本是 2026 年 6 月发布的 6.20.0）；Zebra 之书中的 [zcashd API 迁移指南](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html)将每个 `zcashd` RPC 映射到 Zebra、[Zallet](../zcash-tech/zallet) 或其替代项。请参阅 [全节点](../zcash-tech/full-nodes)和 [强化 Zebra指南](../guides/hardened-zebrad)。
- **钱包：**停止构建 v4 交易，使用 120 区块的默认过期时间，保持 3 区块的锚定深度（现在约为 1.25 分钟），并遵守每个区块的操作限额。单笔交易如果就会突破限额，则永远无法被挖出。
- **硬件钱包用户：**签名设备也需要支持 NU7，不能只靠手机或桌面应用。激活后，Keystone 无法为 Zcash 交易签名，直到固件 [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2)（2026 年 11 月 11 日）；请参阅 [Keystone指南](../guides/keystone-zashi)。
- **交易所和支付服务：**现在一次确认需要 25 秒，因此相同数量的确认所需时间缩短为三分之一。请根据您实际需要的时间和安全性重新检查存款确认数，不要因习惯而沿用旧数量。
- **矿工和 pool：**挖矿软件和模板必须采用新的补贴、手续费分配和操作限额；按照旧规则构建的区块会被拒绝。

## 常见误区

- **"我的旧节点还在运行，所以没问题。"** 仅对NU7而言，ZIP 259豁免了通常要求升级前软件在激活前自行关闭的规则。6.x版Zebra或`zcashd`节点可能仍按旧规则在线运行，却悄然脱离主链。请确认节点报告的区块高度超过3,543,405，并且与区块浏览器一致。
- **"区块变快意味着会发行更多ZEC。"** 不会。每个区块的补贴降至三分之一，因此每日发行量没有变化。
- **"60%的手续费会被永久销毁。"** 不会。手续费会先被移除，之后由 NSM 重新发行给矿工；供应上限没有变化。
- **"v4变更只影响Sprout用户。"** 任何仍在生成 v4 交易的钱包或脚本都停止了工作，包括仅透明交易和Sapling交易。待处理的 v4 交易在激活时失效，仅重新签名无法使其恢复有效。
- **"按区块数设置的参数会保持不变。"** 所有按区块数衡量的设置（确认数、过期时间、锁定时间、超时）在现实时间中的推进速度都变为原来的3倍。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 区块目标间隔 | 难度调整所设定的区块平均间隔：自NU7起为25秒 |
| 区块补贴 | 每个区块中新生成的ZEC，由矿工和开发基金资金流共同分配 |
| 屏蔽操作 | 一笔交易中的一个单位屏蔽操作（Orchard或Ironwood操作，或Sapling输入或输出） |
| 网络可持续机制（NSM） | 将部分手续费移出流通并重新发行给未来矿工的规则 |
| NSM Value Balance | 从流通中移除、等待重新发行的ZEC公开累计余额 |
| 第4版交易 | 来自Sapling的交易格式，由NU7设为无效；v5和v6仍然有效 |
| 共识分支 ID | 用于标识一组共识规则的编号；签名会绑定该编号，因此针对旧规则签名的交易在新规则下无效 |

## 常见问题

<FaqItem q="NU7何时激活？">

在2026年11月6日02:34 UTC，于 Mainnet 区块3,543,405激活。Testnet 更早激活，于2026年10月4日在区块4,465,026激活。

</FaqItem>

<FaqItem q="区块奖励有变化吗？">

每个区块有变化：0.52083333 ZEC，而非1.5625 ZEC。每日没有变化：无论如何，每天约1,800 ZEC。

</FaqItem>

<FaqItem q="我的SproutZEC没了吗？">

它已无法转移，因为Sprout的花费需要 v4 交易，而这些交易现在都无效。实际影响请参见[恢复资金](../using-zcash/recovering-funds)。

</FaqItem>

<FaqItem q="我需要新的钱包吗？">

你需要支持NU7的钱包版本。ZecHub的[钱包](../using-zcash/wallets)页面列出了哪些钱包与NU7兼容。

</FaqItem>

<FaqItem q="手续费何时开始重新发行？">

Mainnet 区块8,939,664，若区块平均间隔保持25秒，预计在2031年2月左右。

</FaqItem>

<FaqItem q="为什么NU7跳过了新的交易格式？">

为了避免钱包和解析器在Ironwood的 v6 格式推出后马上再次迁移；此外，手续费分配按区块计算，因此无需新增交易字段。

</FaqItem>

## 检查理解情况

1. 为什么NU7之后每日ZEC发行量保持不变？
2. 从流通中移除的60%手续费会如何处理？
3. 为什么NU7之后Sprout资金无法花费？
4. 在这次升级中，从未升级的节点为何尤其危险？

**答案：** (1) 每个区块的补贴减少到三分之一，同时区块生成频率提高到3倍；(2) 手续费进入 NSM Value Balance，并从区块8,939,664开始重新发行给矿工；(3) Sprout花费仅存在于 v4 格式中，而NU7将其设为无效；(4) ZIP 259豁免了自动关闭规则，因此旧节点可能继续在错误的链上运行。

## 资源

- [ZIP 259：部署NU7网络升级](https://zips.z.cash/zip-0259)
- [ZIP 218：25秒区块目标间隔](https://zips.z.cash/zip-0218)
- [ZIP 235：将60%的交易手续费移出流通](https://zips.z.cash/zip-0235)
- [ZIP 237：网络可持续机制：保留减半的发行方式](https://zips.z.cash/zip-0237)
- [ZIP 2003：禁止第4版交易](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0发布说明](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash社区论坛：NU7时间线](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## 相关页面

| 页面 | 相关原因 |
|---|---|
| [Ironwood](./Ironwood.md) | 系列中的上一次升级，引入了 v6 交易 |
| [25秒区块究竟带来了哪些变化](../research/what-25-second-blocks-actually-change) | 深入了解更快的区块时间 |
| [网络可持续机制](./Network_Sustainability_Mechanism.md) | 了解激活的手续费移除和重新发行机制NU7及具体数字 |
| [Sprout](./Sprout.md) | 已退役的 pool NU7 |
| [恢复资金](../using-zcash/recovering-funds) | Sprout冻结对旧资金意味着什么 |
| [交易](../using-zcash/transactions) | NU7之后的过期时间和确认 |

---

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一页：[Ironwood](../zcash-tech/ironwood)
