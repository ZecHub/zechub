<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# NU7

NU7 于 2026 年 11 月 6 日（02:34 UTC；美国时区为 11 月 5 日晚间）在 Zcash 主网上的区块 3,543,405 激活，并自此开始运行。

> **历史记录。** 本页面介绍 NU7 在 2026 年 11 月 6 日激活时的情况。后续网络升级可能已更改这些规则。有关当前状态，请参阅 [网络升级](/start-here/network-upgrades)。

NU7 是一项 Zcash [网络升级](../start-here/network-upgrades) [network upgrade]，由 [ZIP 259](https://zips.z.cash/zip-0259) 部署。它将区块间隔从 75 秒缩短至 25 秒，限制了单个区块可容纳的屏蔽操作数量，开始将 60% 的交易手续费移出流通，以便之后重新发放给矿工，并使第 4 版交易失效，从而淘汰旧的 Sprout pool。它没有引入新的交易格式。其共识分支 ID 为 `0x77190ad9`。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块 3,543,405，2026 年 11 月 6 日，02:34 UTC。测试网：区块 4,465,026，2026 年 10 月 4 日 |
| **部署者** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **共识分支 ID** | 77190ad9 |
| **主要变更** | 25 秒区块（[ZIP 218](https://zips.z.cash/zip-0218)）、屏蔽操作限制、网络可持续性机制（[ZIP 235](https://zips.z.cash/zip-0235)、[ZIP 237](https://zips.z.cash/zip-0237)）、禁止第 4 版交易（[ZIP 2003](https://zips.z.cash/zip-2003)） |
| **区块补贴** | 每个区块 0.52083333 ZEC，低于之前的 1.5625。每天仍会发行约 1,800 ZEC |
| **手续费** | 从区块 8,939,664 起（预计在 2031 年 2 月左右），每个区块 60% 的手续费将移出流通，并重新发放给矿工 |
| **Sprout** | 无法花费，因为只有第 4 版交易才能花费它 |
| **软件** | Zebra 7.0.0 或更高版本。没有支持 NU7 的 zcashd 版本 |

## 为什么这很重要

在 NU7 之前，首次确认平均要等 75 秒，对于商店柜台支付、交易所充值或跨链兑换来说太慢了。NU7 将等待时间缩短到约 25 秒，同时没有增加 ZEC 的发行量：每个区块的奖励降至三分之一，因此每日发行量保持不变。这也是首个加入相关机制的网络升级，旨在区块奖励减少后为网络安全提供资金。

刚接触 Zcash？请先阅读 [什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash) 以及 [屏蔽池](../using-zcash/shielded-pools)，然后再回到这里。

## 形象类比

把链想象成一条铁路。NU7 之前，每 75 秒发出一班列车，每班最多可搭载相当于 2 MB 的乘客。NU7 将列车发车间隔缩短到 25 秒，每位司机获得的车费降至旧标准的三分之一，因此每日总额保持不变；同时，它还限制了每班列车可搭载的最重乘客（屏蔽操作）数量，确保没有一班列车需要花太长时间检查。

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 带来的变更

### 25 秒的目标区块间隔（ZIP 218）

- 难度调整现在以每 **25 秒** 产生一个区块为目标，而不再是每 75 秒，因此区块产生频率提高到原来的 3 倍。
- 区块补贴减少到原来的三分之一：当前减半周期内每个区块为 **0.52083333 ZEC**（之前为 1.5625 ZEC）。每日发行量仍约为 1,800 ZEC（每天产生 3,456 个区块，而不是 1,152 个）。
- 减半仍每 4 年发生一次。由于区块产生速度加快，下一次减半提前至区块 **6,132,390**，按 25 秒的区块间隔预计将在 2028 年 11 月下旬发生（ZIP 259）。
- 难度平均窗口从 17 个区块扩大到 **102 个区块**，因此调整参考的时间跨度仍大致相同。
- 默认交易过期时间从 40 个区块延长至 **120 个区块**，因此仍约为 50 分钟。

### 屏蔽操作限制（ZIP 218）

每个区块现在设有共享预算和各 pool 的上限：

| 限制 | 每个区块 |
|---|---|
| 所有 pool 中的屏蔽操作总数 | 330 |
| Orchard 操作 | 330 |
| Ironwood 操作 | 330 |
| Sapling 输入 + 输出 | 300 |
| Sprout JoinSplits | 不允许 |

在 NU7 之前，一个满载的 2 MB 区块最多可容纳约 617 个 Orchard 或 Ironwood 操作，或约 2,107 个 Sapling 输出，且没有各 pool 的限制。ZIP 218 设定了新的上限，即使区块数量增至原来的 3 倍，节点和钱包同步的最坏情况负载也低于此前水平（例如，轻客户端屏蔽同步带宽上限从每天约 271 MB 降至 169 MB）；与此同时，Orchard 协议的吞吐量提高了一倍以上（对于 2 操作交易，每秒约从 2.9 笔增至 6.6 笔）。

### 网络可持续性机制（ZIP 235 + ZIP 237）

- **移除手续费（ZIP 235）：** 每个区块的交易手续费中有 60% 会移出流通；其余 40% 仍像以前一样支付给矿工。与销毁不同，被移出的 ZEC 会被记录下来，以便之后重新发行。
- **重新发行（ZIP 237）：** 被移出的 ZEC 会存放在称为 NSM Value Balance 的公开共识状态中。该余额在 NU7 时注入初始值，来源是矿工过去未领取的资金。从区块 **8,939,664** 起（预计在 2031 年 2 月左右），每个区块都会在正常减半计划之外，按固定比例发行该余额中的资金。
- 供应量上限不会提高。余额归零后，发行量将与旧的减半计划完全一致。
- NU7 **没有**部署 [ZIP 233](https://zips.z.cash/zip-0233)（由用户自愿移除）或 [ZIP 234](https://zips.z.cash/zip-0234)（以平滑曲线取代减半）。持币者投票选择了保留减半机制的设计，详见 ZIP 237。
- 具体数值（368.58 ZEC 的初始值、每个区块的重新发行比例，以及为何从区块 8,939,664 开始）请见 [网络可持续性机制](./Network_Sustainability_Mechanism.md)页面。

### 禁止第 4 版交易（ZIP 2003）

- 从 NU7 起，所有第 4 版交易都将失效：不仅包括 Sprout 转账，也包括以 v4 格式构建的仅透明交易和 Sapling 交易。第 5 版（NU5）和第 6 版（[Ironwood](../zcash-tech/ironwood)）交易不受影响。
- Sprout 转账仅存在于 v4 格式中，因此无法再花费 [Sprout](../zcash-tech/sprout) pool。请参阅 [恢复资金](../using-zcash/recovering-funds)。

### 其他较小变更

- 修订开发基金规则，使资金流适用于 25 秒区块（[ZIP 207](https://zips.z.cash/zip-0207) 修订版 2、[ZIP 214](https://zips.z.cash/zip-0214) 修订版 3），并更新资金流地址列表（[ZIP 2008](https://zips.z.cash/zip-2008)）。
- NU7 节点会在主网上公布网络协议版本 **170190**，并在激活后断开与旧版本节点的连接。

## NU7 没有做什么

- **没有新的交易格式。** NU7 有意避免在 Ironwood 引入 v6 交易后，立即再次进行钱包和解析器迁移。
- **没有更改供应量上限或 4 年减半周期。**
- **没有更改 coinbase 成熟时间。** 挖出的币仍需经过 100 个区块才能花费（现在约为 42 分钟，而不是约 2 小时）。
- **没有新的屏蔽池。** Ironwood（NU6.3）仍是最新的 pool；Orchard 仍只能用于花费，自 Ironwood 以来一直如此。

## 各方需要做什么

- **节点运营者：** 运行 [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) 或更高版本。Zebra 7 会在首次启动时将数据库从 v28 格式迁移到 v29 格式，而 Zebra 6.x 无法读取 v29，因此升级前请备份 `state/v28`。`zcashd` 没有 NU7 版本（其最新版本是 6.20.0，于 2026 年 6 月发布）；Zebra 手册中的 [zcashd API 迁移指南](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) 列出了每个 `zcashd` RPC 对应的 Zebra、[Zallet](../zcash-tech/zallet) 或其替代项。请参阅 [全节点](../zcash-tech/full-nodes)和 [强化 Zebra指南](../guides/hardened-zebrad)。
- **钱包：** 停止构建 v4 交易，使用 120 个区块的默认过期时间，保持 3 个区块的锚点深度（现在约为 1.25 分钟），并遵守每个区块的操作限制。单笔交易如果超出限制，就永远无法被挖出。
- **硬件钱包用户：** 签名设备本身也需要支持 NU7，不能只有手机或桌面应用支持。激活后，Keystone 在固件 [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) 发布前（2026 年 11 月 11 日）无法为 Zcash 交易签名；请参阅 [Keystone指南](../guides/keystone-zashi)。
- **交易所和支付服务：** 现在一次确认需要 25 秒，因此相同数量的确认所需时间缩短到原来的三分之一。请根据实际需要的时间和安全性，重新检查充值所需的确认数，而不要习惯性地沿用旧数字。
- **矿工和 pool：** 挖矿软件和模板必须采用新的补贴、手续费分配方式和操作限制；按旧规则构建的区块会被拒绝。

## 常见误区

- **"我的旧节点还在运行，所以没问题。"** 仅对于 NU7，ZIP 259 豁免了升级前软件通常会在激活前自动关闭的规则。6.x Zebra 或 `zcashd` 节点可能会继续按旧规则运行，并在不知不觉中脱离真实的链。请检查节点报告的区块高度是否高于 3,543,405，并确认是否与区块浏览器一致。
- **"区块更快意味着发行更多 ZEC。"** 不是。每个区块的补贴降至三分之一，因此每日发行量不变。
- **"60% 的手续费会被永久销毁。"** 不是。它们会被移出流通，之后通过 NSM 重新发放给矿工；供应量上限不变。
- **"只有 Sprout 用户会受到 v4 变更的影响。"** 任何仍在生成 v4 交易的钱包或脚本都会停止工作，包括仅透明交易和 Sapling 交易。待处理的 v4 交易会在激活时失效，单纯重新签名也无法让它们恢复有效。
- **"按区块数设定的设置不会变化。"** 任何以区块计量的设置（确认数、过期时间、锁定时间、超时）现在在实际时间中的流逝速度都提高到原来的 3 倍。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 目标区块间隔 | 难度调整所设定的区块平均间隔：自 NU7 起为 25 秒 |
| 区块补贴 | 每个区块中新创建的 ZEC，由矿工和开发基金资金流共享 |
| 屏蔽操作 | 一笔交易中的一个屏蔽操作单位（Orchard 或 Ironwood 操作，或 Sapling 输入或输出） |
| 网络可持续性机制（NSM） | 将部分手续费移出流通并重新发放给未来矿工的规则 |
| NSM Value Balance | 被移出流通、等待重新发行的 ZEC 公开累计余额 |
| 第 4 版交易 | Sapling 的交易格式，由 NU7 宣布失效；v5 和 v6 仍然有效 |
| 共识分支 ID | 用于标识一组共识规则的编号；签名会将该编号纳入承诺，因此按旧规则签署的交易在新规则下无效 |

## 常见问题

<FaqItem q="NU7 何时激活？">

在 2026 年 11 月 6 日 02:34 UTC 的主网区块 3,543,405 处。测试网更早激活，于 2026 年 10 月 4 日在区块 4,465,026 处激活。

</FaqItem>

<FaqItem q="区块奖励有变化吗？">

每个区块的奖励有变化：从 1.5625 ZEC 降至 0.52083333 ZEC。每日奖励没有变化：无论如何，每天约为 1,800 ZEC。

</FaqItem>

<FaqItem q="我的 Sprout ZEC 不见了吗？">

它再也无法转移，因为花费 Sprout 需要 v4 交易，而这些交易现在都已失效。请参阅 [恢复资金](../using-zcash/recovering-funds)，了解这在实际中意味着什么。

</FaqItem>

<FaqItem q="我需要换一个新钱包吗？">

你需要使用支持 NU7 的钱包版本。ZecHub 的 [钱包](../using-zcash/wallets) 页面列出了哪些钱包与 NU7 兼容。

</FaqItem>

<FaqItem q="手续费何时开始重新发行？">

主网区块 8,939,664；如果区块平均间隔保持在 25 秒，预计将在 2031 年 2 月左右到达。

</FaqItem>

<FaqItem q="NU7 为什么跳过了新的交易格式？">

为了避免钱包和解析器在 Ironwood 推出 v6 格式后立刻再次迁移；而且手续费分配是按区块计算的，因此不需要新增交易字段。

</FaqItem>

## 检查你是否理解

1. 为什么 NU7 之后每日 ZEC 发行量保持不变？
2. 被移出流通的 60% 手续费会如何处理？
3. 为什么 NU7 之后无法花费 Sprout 资金？
4. 为什么从未升级的节点在这次升级中特别危险？

**答案：** (1) 每个区块的补贴降至三分之一，而区块产生频率提高到原来的 3 倍；(2) 手续费会进入 NSM Value Balance，并从区块 8,939,664 起重新发放给矿工；(3) Sprout 的花费操作仅存在于 v4 格式，而 NU7 已将该格式设为无效；(4) ZIP 259 豁免了自动关闭机制，因此旧节点可能继续运行在错误的链上。

## 资源

- [ZIP 259：部署 NU7 网络升级](https://zips.z.cash/zip-0259)
- [ZIP 218：25 秒目标区块间隔](https://zips.z.cash/zip-0218)
- [ZIP 235：将 60% 的交易手续费移出流通](https://zips.z.cash/zip-0235)
- [ZIP 237：网络可持续性机制：保留减半机制的发行方式](https://zips.z.cash/zip-0237)
- [ZIP 2003：禁止第 4 版交易](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0 版本说明](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash 社区论坛：NU7 时间线](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## 相关页面

| 页面 | 相关原因 |
|---|---|
| [Ironwood](./Ironwood.md) | 系列中的上一次升级，引入了 v6 交易 |
| [25 秒区块实际上会带来哪些变化](../research/what-25-second-blocks-actually-change) | 深入了解更快的区块时间 |
| [网络可持续性机制](./Network_Sustainability_Mechanism.md) | 了解已激活的手续费移除和重新发行NU7机制及相关数值 |
| [Sprout](./Sprout.md) | 已淘汰的 pool NU7 |
| [恢复资金](../using-zcash/recovering-funds) | 了解 Sprout 冻结对旧资金意味着什么 |
| [交易](../using-zcash/transactions) | NU7 之后的过期时间和确认数 |

---

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[Ironwood](../zcash-tech/ironwood)
