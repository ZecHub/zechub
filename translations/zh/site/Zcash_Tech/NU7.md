<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# NU7

NU7 于 2026 年 11 月 6 日（02:34 UTC；美国时区为 11 月 5 日晚间）在 Zcash Mainnet 的区块 3,543,405 激活，并自此开始运行。

> **历史记录。** 本页面描述的是 NU7 于 2026 年 11 月 6 日激活时的情况。后续网络升级可能已更改这些规则。如需了解当前状态，请参阅 [网络升级](/start-here/network-upgrades)。

NU7 是由 [ZIP 259](https://zips.z.cash/zip-0259) 部署的 Zcash [网络升级](../start-here/network-upgrades)。它将区块间隔从 75 秒缩短到 25 秒，限制了单个区块可容纳的屏蔽操作数量，并开始从流通中移除 60% 的交易手续费，以便之后重新发行给矿工；同时，它使第 4 版交易失效，淘汰了旧的 Sprout pool。它没有引入新的交易格式。其共识分支 ID 为 `0x77190ad9`。

## 概览

| | |
|---|---|
| **激活时间** | Mainnet 区块 3,543,405，2026 年 11 月 6 日 02:34 UTC。Testnet：区块 4,465,026，2026 年 10 月 4 日 |
| **部署方** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **共识分支 ID** | 77190ad9 |
| **主要变化** | 25 秒区块（[ZIP 218](https://zips.z.cash/zip-0218)）、屏蔽操作限制、网络可持续性机制（[ZIP 235](https://zips.z.cash/zip-0235)、[ZIP 237](https://zips.z.cash/zip-0237)）、禁止第 4 版交易（[ZIP 2003](https://zips.z.cash/zip-2003)） |
| **区块补贴** | 每个区块 0.52083333 ZEC，低于之前的 1.5625。每天仍会发行约 1,800 ZEC |
| **手续费** | 每个区块的手续费中有 60% 将退出流通，并从区块 8,939,664 起重新发行给矿工（预计约在 2031 年 2 月） |
| **Sprout** | 无法花费，因为只有第 4 版交易才能花费它 |
| **软件** | Zebra 7.0.0 或更高版本。没有支持 NU7 的 zcashd 版本 |

## 重要性

在 NU7 之前，平均要等待 75 秒才能获得首次确认；对于商店柜台、交易所存款或跨链兑换来说，这太慢了。NU7 将等待时间缩短到约 25 秒，同时没有增加 ZEC 的发行量：每个区块的奖励降至原来的三分之一，因此每日发行量保持不变。这也是首个引入相关机制的升级，旨在区块奖励缩减后为网络安全提供资金。

刚接触 Zcash？先阅读 [什么是 ZEC 和 Zcash](../start-here/what-is-zec-and-zcash) 与 [屏蔽池](../using-zcash/shielded-pools)，然后再回到这里。

## 形象类比

把链想象成一条火车线。在 NU7 之前，每 75 秒发出一班列车，每班最多可载运 2 MB 容量能装下的乘客。NU7 将列车间隔缩短到 25 秒，每位司机获得的车费是原来的三分之一，因此每日总额不变；同时限制每班列车能搭载的最重乘客（屏蔽操作）数量，避免任何一班列车花费过长时间进行检查。

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## NU7 的变更

### 25 秒区块目标间隔（ZIP 218）

- 难度调整现在以每 **25 秒** 产生一个区块为目标，而不是 75 秒，因此区块产生频率变为原来的 3 倍。
- 区块补贴缩减为三分之一：当前减半周期内每个区块为 **0.52083333 ZEC**（之前为 1.5625 ZEC）。每日发行量仍约为 1,800 ZEC（每天 3,456 个区块，而非 1,152 个）。
- 减半仍每 4 年发生一次。由于区块速度加快，下一次减半移至区块 **6,132,390**，按 25 秒间隔预计在 2028 年 11 月下旬发生（ZIP 259）。
- 难度均值计算窗口从 17 个区块扩大到 **102 个区块**，因此调整参考的时间跨度仍大致相同。
- 默认交易过期时间从 40 个区块延长到 **120 个区块**，因此仍约为 50 分钟。

### 屏蔽操作限制（ZIP 218）

现在每个区块有一个共享额度，并设有各 pool 的上限：

| 限制 | 每个区块 |
|---|---|
| 所有 pool 的屏蔽操作总数 | 330 |
| Orchard 操作 | 330 |
| Ironwood 操作 | 330 |
| Sapling 输入 + 输出 | 300 |
| Sprout JoinSplits | 不允许 |

在 NU7 之前，一个满载的 2 MB 区块可容纳约 617 个 Orchard 或 Ironwood 操作，或约 2,107 个 Sapling 输出，且没有各 pool 的限制。ZIP 218 设定了新的上限，因此即使区块数量变为 3 倍，节点和钱包同步的最坏情况负担也低于之前（例如，轻客户端屏蔽同步带宽上限从每天约 271 MB 降至 169 MB），与此同时，Orchard 协议的吞吐量增加一倍以上（对于每笔含 2 个操作的交易，每秒交易数从约 2.9 提高到 6.6）。

### 网络可持续性机制（ZIP 235 + ZIP 237）

- **移除手续费（ZIP 235）：** 每个区块的交易手续费中有 60% 会从流通中移除；其余 40% 像以前一样支付给矿工。与销毁不同，被移除的 ZEC 会被记录下来，以便日后重新发行。
- **重新发行（ZIP 237）：** 被移除的 ZEC 会保存在名为 NSM Value Balance 的公开共识状态中。它在 NU7 时以矿工过去未领取的价值作为初始余额。从区块 **8,939,664** 起（预计约在 2031 年 2 月），每个区块都会在正常的减半计划之外，发行该余额中的固定比例。
- 供应上限不会提高。当余额归零时，发行将完全遵循旧的减半计划。
- NU7 没有部署 [ZIP 233](https://zips.z.cash/zip-0233)（用户自愿移除）或 [ZIP 234](https://zips.z.cash/zip-0234)（以平滑曲线取代减半）。持币者投票在 ZIP 237 中选择了保留减半的设计。
- 具体数字（368.58 ZEC 初始余额、每区块重新发行比例、为何从区块 8,939,664 开始）见[网络可持续性机制](./Network_Sustainability_Mechanism.md)页面。

### 禁止第 4 版交易（ZIP 2003）

- 从 NU7 起，所有第 4 版交易均无效：不仅包括 Sprout 转账，也包括以 v4 格式构建的仅透明交易和 Sapling 交易。第 5 版（NU5）和第 6 版（[Ironwood](../zcash-tech/ironwood)）交易不受影响。
- Sprout 转账仅存在于 v4 格式中，因此 [Sprout](../zcash-tech/sprout) pool 无法再被花费。请参阅[资金恢复](../using-zcash/recovering-funds)。

### 其他较小变更

- 修订开发基金规则，使资金流适用于 25 秒区块（[ZIP 207](https://zips.z.cash/zip-0207) 修订版 2、[ZIP 214](https://zips.z.cash/zip-0214) 修订版 3），并更新资金流地址列表（[ZIP 2008](https://zips.z.cash/zip-2008)）。
- NU7 节点在 Mainnet 上通告网络协议版本 **170190**，并在激活后断开较旧的对等节点。

## NU7 未做的变更

- **没有新的交易格式。** NU7 刻意避免在 Ironwood 引入 v6 交易后立即再进行一次钱包和解析器迁移。
- **供应上限和 4 年减半节奏未变。**
- **Coinbase 成熟度未变。** 挖出的币仍需等待 100 个区块才能花费（现在约 42 分钟，而不是约 2 小时）。
- **没有新的屏蔽 pool。** Ironwood（NU6.3）仍是最新的 pool；Orchard 自 Ironwood 以来一直只能用于花费。

## 各群体需要采取的措施

- **节点运营者：** 运行 [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) 或更高版本。Zebra 7 会在首次启动时将数据库从 v28 格式迁移到 v29，而 Zebra 6.x 无法读取 v29，因此升级前请备份 `state/v28`。`zcashd` 没有 NU7 版本（其最新版本为 2026 年 6 月发布的 6.20.0）；Zebra 手册中的 [zcashd API 迁移指南](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html)列出了每个 `zcashd` RPC 对应的 Zebra、[Zallet](../zcash-tech/zallet) 或其替代项。请参阅[全节点](../zcash-tech/full-nodes)和[强化 Zebra指南](../guides/hardened-zebrad)。
- **钱包：** 停止构建 v4 交易，使用默认的 120 区块过期时间，保留 3 区块锚定深度（现在约 1.25 分钟），并遵守每区块操作限制。任何单独就会突破限制的交易都无法被挖出。
- **硬件钱包用户：** 签名设备本身也需要支持 NU7，手机或桌面应用支持还不够。激活后，Keystone 无法签署 Zcash 交易，直到固件 [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) 于 2026 年 11 月 11 日发布；请参阅[Keystone指南](../guides/keystone-zashi)。
- **交易所和支付服务：** 现在一次确认需要 25 秒，因此相同数量的确认所需时间只有原来的三分之一。请根据你实际需要的时间和安全性重新检查存款确认数，不要习惯性沿用旧数字。
- **矿工和 pools：** 挖矿软件和模板必须采用新的补贴、手续费分配方式和操作限制；按旧规则构建的区块会被拒绝。

## 常见误区

- **"旧节点还在运行，所以没问题。"** 仅对于 NU7，ZIP 259 豁免了通常在升级前要求软件于激活前自行关闭的规则。6.x Zebra 或 `zcashd` 节点可能会继续按旧规则在线运行，并在不知不觉中脱离真实链。请检查节点报告的高度是否超过 3,543,405，并确认它与区块浏览器一致。
- **"区块变快意味着会多发行 ZEC。"** 不会。每区块补贴降至三分之一，因此每日发行量不变。
- **"60% 的手续费会被永久销毁。"** 不会。它们会从流通中移除，之后由 NSM 重新发行给矿工；供应上限不变。
- **"只有 Sprout 用户会受 v4 变更影响。"** 任何仍在生成 v4 交易的钱包或脚本都会停止工作，包括仅透明交易和 Sapling 交易。激活时尚未确认的 v4 交易会失效，仅重新签名无法使其恢复有效。
- **"按区块数设置的参数可以直接沿用。"** 任何以区块计量的设置（确认数、过期时间、锁定时间、超时）现在在实际时间中都会快 3 倍。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 区块目标间隔 | 难度调整所追求的平均区块间隔：自 NU7 起为 25 秒 |
| 区块补贴 | 每个区块新创建的 ZEC，由矿工和开发基金资金流共同分配 |
| 屏蔽操作 | 交易中的一个单位屏蔽工作（Orchard 或 Ironwood 操作，或 Sapling 输入或输出） |
| 网络可持续性机制（NSM） | 将部分手续费移出流通并重新发行给未来矿工的规则 |
| NSM Value Balance | 已从流通中移除、等待重新发行的 ZEC 公开累计余额 |
| 第 4 版交易 | Sapling 的交易格式，由 NU7 宣布失效；v5 和 v6 仍然有效 |
| 共识分支 ID | 用于标识一组共识规则的编号；签名会绑定该编号，因此为旧规则签名的交易在新规则下无效 |

## 常见问题

<FaqItem q="NU7 在何时激活？">

它于 2026 年 11 月 6 日 02:34 UTC 在 Mainnet 区块 3,543,405 激活。Testnet 更早激活，于 2026 年 10 月 4 日到达区块 4,465,026。

</FaqItem>

<FaqItem q="区块奖励变了吗？">

每个区块的奖励变了：现在是 0.52083333 ZEC，而不是 1.5625 ZEC。每日总量没有变化：无论如何都是约 1,800 ZEC。

</FaqItem>

<FaqItem q="我的 Sprout ZEC 不见了吗？">

它无法再转移，因为 Sprout 的花费需要使用 v4 交易，而这些交易现在已失效。请参阅[资金恢复](../using-zcash/recovering-funds)，了解这在实际中意味着什么。

</FaqItem>

<FaqItem q="我需要新钱包吗？">

你需要使用支持 NU7 的钱包版本。ZecHub 的[钱包](../using-zcash/wallets)页面列出了哪些钱包与 NU7 兼容。

</FaqItem>

<FaqItem q="手续费何时开始重新发行？">

Mainnet 区块 8,939,664 起；如果区块平均间隔保持 25 秒，预计约在 2031 年 2 月。

</FaqItem>

<FaqItem q="NU7 为什么跳过新的交易格式？">

为了避免钱包和解析器在 Ironwood 的 v6 格式之后立即再次迁移；此外，手续费分配按区块计算，因此无需新增交易字段。

</FaqItem>

## 检查理解情况

1. 为什么 NU7 之后每日 ZEC 发行量保持不变？
2. 从流通中移除的 60% 手续费会如何处理？
3. 为什么 NU7 之后无法花费 Sprout 资金？
4. 为什么在这次升级中，从未升级过的节点尤其危险？

**答案：** (1) 每区块补贴降至三分之一，同时区块产生频率变为 3 倍；(2) 它们进入 NSM Value Balance，并从区块 8,939,664 起重新发行给矿工；(3) Sprout 的花费仅存在于 v4 格式，而 NU7 已使该格式失效；(4) ZIP 259 豁免了自动关闭机制，因此旧节点可能继续在错误的链上运行。

## 资源

- [ZIP 259：NU7网络升级](https://zips.z.cash/zip-0259)的部署
- [ZIP 218：25 秒区块目标间隔](https://zips.z.cash/zip-0218)
- [ZIP 235：将 60% 的交易手续费移出流通](https://zips.z.cash/zip-0235)
- [ZIP 237：网络可持续性机制：保留减半的发行方式](https://zips.z.cash/zip-0237)
- [ZIP 2003：禁止第 4 版交易](https://zips.z.cash/zip-2003)
- [Zebra 7.0.0 版本说明](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash 社区论坛：NU7时间线](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7 就绪情况看板](https://cryppit.github.io/nu7-readiness/)：根据公开证据（Cryppit；免费、无需密钥、只读），查看哪些钱包、库、桥和兑换服务可在 NU7 之后发送

## 相关页面

| 页面 | 相关原因 |
|---|---|
| [Ironwood](./Ironwood.md) | 系列中的上一次升级，引入了 v6 交易 |
| [25 秒区块究竟改变了什么](../research/what-25-second-blocks-actually-change) | 深入了解更快的区块时间 |
| [网络可持续性机制](./Network_Sustainability_Mechanism.md) | 手续费移除和重新发行如何在 NU7 激活后运行，以及相关数字 |
| [Sprout](./Sprout.md) | 被淘汰的 pool NU7 |
| [资金恢复](../using-zcash/recovering-funds) | Sprout 冻结对旧资金意味着什么 |
| [交易](../using-zcash/transactions) | NU7 之后的过期时间和确认数 |

---

---

系列：[网络升级索引](../start-here/network-upgrades) · 上一篇：[Ironwood](../zcash-tech/ironwood)
