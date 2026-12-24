<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# NU8，简单解读

*为 Zcash 这栋房子换新锁*

> **截至 2026 年 12 月 19 日的状态：**NU8 已于 2026 年 12 月 17 日 03:33 UTC（美国时区为 12 月 16 日晚上）在主网区块 **3,685,000** 激活。[ZIP 280](https://zips.z.cash/zip-0280) 于 2026 年 12 月 13 日确定了这一高度，目前仍处于草案状态。NU8 在测试网的激活高度为区块 4,726,000。

## 简要说明

- NU8 是最新的 Zcash [网络升级](/start-here/network-upgrades)，目的是让 Zcash 为量子计算机做好准备。
- 透明 ZEC 新增了一种地址。发送到这类地址的币，只能用 **Bonsai** 花费，这是一种基于哈希函数构建的签名。
- **Sapling** pool 变为只出不进。你仍然可以花费和转移 Sapling 币，但新的币无法再进入。
- 交易新增了一种格式 **v7**，旧格式仍然可用。
- 区块时间仍为 25 秒。NU8 已于 2026 年 12 月 17 日在主网区块 3,685,000 激活。

---

![信息图：一栋有三扇门的房子。玻璃橱窗门标注为透明 ZEC，上面画着一棵盆景树，旁边写着“Bonsai 基于哈希的签名”和“公钥可见”。带有“出口”标志的侧门是 Sapling pool，它允许币离开，但阻止新的币进入。保险库是 Ironwood，也就是私密 ZEC 的归属地，其 note 可迁移到抗量子协议。底部一行写着：区块时间仍为 25 秒，交易格式 v7（ZIP 248），已于 2026 年 12 月 17 日在主网区块 3,685,000 激活。页脚列出 ZIP 280、ZIP 273、ZIP 274 和 ZIP 219](/content-images/nu8-explained.webp)

## 适合哪些人阅读

- 在新闻中看到“NU8”或“抗量子 Zcash”，想快速了解的新手
- 在透明地址、Sapling 地址或硬件钱包中持有 ZEC 的任何人
- 需要一个页面来贴链接的作者和版主

<br/>

## Zcash 这栋房子

把 Zcash 想象成一栋有三扇门的房子。

- **玻璃店面**是透明的一侧。透明 `t` 地址的运作方式与 Bitcoin 相同，任何人都能看到里面。据媒体估算，那里约有 745 万 ZEC 的公钥已经暴露（[Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)）。
- **侧门**是 [Sapling](/zcash-tech/sapling)，也就是较早的屏蔽池。
- **保险库**是 [Ironwood](/zcash-tech/ironwood)，也就是较新的屏蔽池。它的 note 将来可以迁移到后量子协议中。

大型量子计算机有朝一日可能撬开这些旧锁，因为它们依赖椭圆曲线数学。目前还不存在这样的机器。Zcash 开发者选择趁还没有人来拧门把手的时候，提前把锁换掉。

<br/>

## NU8 改变了什么

### 给店面换一把新锁

目前，透明币通过 ECDSA 签名来花费，而量子计算机可能伪造这种签名。NU8 新增了一种地址，发送到这类地址的币要用 **Bonsai** 来花费（[ZIP 274](https://zips.z.cash/zip-0274)）。Bonsai 完全基于哈希函数构建，研究人员目前还不知道有什么量子方法能快速攻破一个好的哈希函数。硬件钱包用它签名只需几秒。把它纳入 Zcash 的规则见 [ZIP 273](https://zips.z.cash/zip-0273)。

旧的透明币仍然有效，花费方式也和现在一样。只有发送到新类型地址的币才会获得新的保护，所以等钱包支持后，用户需要把自己的币转移一次。

Bonsai 的设计仍在审查中，尚未经过独立的安全审计。

### Sapling 变为只出不进

NU8 之后，Sapling pool 不再接受任何新转入的币（[ZIP 219](https://zips.z.cash/zip-0219)）。你仍然可以花费 Sapling 币、在 Sapling 地址之间转账，或者把它们转到 Ironwood 或其他地方。矿工不能再通过 Sapling 接收区块奖励。

原因在于，一旦量子计算攻破了现有密码学，Sapling note 将无法恢复。关闭入口可以阻止这个 pool 继续增长，让开发者把精力集中在 Ironwood 上。Zcash 以前也这样做过：Sprout 在 Canopy 升级时停止接收新币，Orchard 则在 NU6.3 时停止接收。

你的 Sapling 币并没有被冻结。

### 新的交易格式 v7

一笔交易就像一个带隔层的运输箱。v7 格式（[ZIP 248](https://zips.z.cash/zip-0248)）规定了一套约定好的隔层，开发者以后可以添加新的隔层，而不必重新设计整个箱子。v5 和 v6 格式仍然有效，节点会接受这三种格式。

### 其他较小的改动

- ZIP 280 还列出了网络可持续性机制的移除规则（[ZIP 233](https://zips.z.cash/zip-0233)）、显式手续费（[ZIP 2002](https://zips.z.cash/zip-2002)），以及一项资金变更（[ZIP 1018](https://zips.z.cash/zip-1018)）：为未来的开发和法律辩护基金设立新的锁仓箱，并把 Zcash Community Grants 资金中的 50,000 ZEC 转入网络可持续性机制。
- 开发者通过共识分支 ID `0x42E13092` 来识别这次升级。

<br/>

## NU8 不会做什么

- 它不会让屏蔽池完全具备后量子安全性。完全后量子的屏蔽池会在后续步骤中推出，NU8 是在为它做准备。
- 区块时间保持 25 秒，这是 [NU7](/zcash-tech/nu7) 在 2026 年 11 月 6 日设定的速度。把区块时间缩短到 20 秒的想法已被放弃。

<br/>

## 你需要做什么

### 如果你持有 ZEC

目前什么都不用做。等你的钱包发布支持 NU8 的更新后：

1. 更新你的钱包。
2. 把透明币转到你新的后量子地址。
3. 用钱包提供的迁移工具，把 Sapling 币转到 Ironwood。

旧币仍然可以花费，所以不用着急。

### 如果你在开发钱包

NU8 已在主网激活，因此分支 ID 和激活高度都已固定。请加入对新地址收款、余额显示、签名、Ledger 和 Keystone 固件、迁移工具的支持，以及防止重复使用一次性密钥的保护措施。

### 如果你运行节点

NU8 自区块 3,685,000 起已经生效。不支持 NU8 主网的节点版本在到达这一高度之前就已停止，并与网络断开，所以如果你还没升级，请尽快升级。

- **Zebra**：建议使用 [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（或 8.0.0）。两者都遵循 NU8，支持到区块 3,777,123（约 2027 年 1 月 12 日）。
- **Zakura**：建议使用 [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（或 1.10.1 / 1.10.0）。三者都支持主网 NU8。支持期在区块 3,728,739 左右结束（2026 年 12 月下旬）。
- **lightwalletd**：请升级到 [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)。v0.6.3 及更早版本无法解析 v7 交易，会在区块 3,685,000 停止同步。

### 如果你运营交易所或矿池

区块奖励不能再支付到 Sapling，把新币屏蔽进 Sapling 也不再可行。请为 Ironwood 或透明收款地址以及新的地址类型做好准备。

<br/>

## 持币者投票

一项独立的持币者投票从 12 月 5 日开始，到 2026 年 12 月 8 日美国东部时间上午 8 点结束（[公告](https://x.com/ZakuraZcash/status/2129364079995478024)由 Zakura 发布）。投票提出了三个问题：透明交易采用基于哈希的签名；如果漏洞得到证实，暂时暂停 Ironwood；关闭向 Sapling 的存入。约有 163 万 ZEC 参与投票，每个问题的赞成票都超过 99.5%（[The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)、[CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)）。

这项投票不具约束力。ZODL 支持这三项措施的目标，但没有为投票本身背书，并指出向 Sapling 存入的限制已经在 NU8 草案范围内（[ZODL 在 Zcash 社区论坛上的立场](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)）。开发者通过 ZIP 协调升级。暂停 Ironwood 只是为紧急情况准备的投票问题，NU8 并没有这样的开关。参见[屏蔽持币者投票](/zcash-tech/shielded-coinholder-voting)。

<br/>

## 常见误解

- **“NU8 让整个 Zcash 都能抗量子。”**它覆盖的是透明的一侧，并开始关闭 Sapling。完全后量子的屏蔽池是后续步骤。
- **“我的旧 t 地址会自动变安全。”**只有转到新的后量子地址的币才会获得保护。
- **“我的 Sapling 币会被冻结。”**NU8 之后仍然可以花费和迁移。
- **“投票决定了 NU8。”**投票不具约束力，升级由 ZIP 和开发者决定。
- **“Bonsai 就是 ZIP 248。”**Bonsai 是 ZIP 274，ZIP 248 是交易格式。
- **“区块又会变快。”**区块时间仍为 25 秒。

<br/>

## 术语表

| 术语 | 通俗解释 |
|---|---|
| NU8 | 最新的 Zcash 网络升级（已在主网区块 3,685,000 激活），由 ZIP 280 定义 |
| Post-quantum | 设计上能够抵御大型量子计算机的攻击 |
| Bonsai | 一种基于哈希函数构建、用于透明币的签名方案（ZIP 274） |
| Transparent address | 一种公开地址，以 `t` 开头，运作方式类似 Bitcoin 地址 |
| Sapling | 较早的屏蔽池，正在变为只出不进 |
| Ironwood | 较新的屏蔽池，私密 ZEC 的归属地 |
| v7 transaction | ZIP 248 定义的新交易格式 |
| Consensus branch ID | 用来标识一组网络规则的编号 |

<br/>

## 资源

- [ZIP 280：NU8 网络升级的部署](https://zips.z.cash/zip-0280)
- [ZIP 273：后量子透明协议](https://zips.z.cash/zip-0273)
- [ZIP 274：Bonsai，一种后量子透明签名方案](https://zips.z.cash/zip-0274)
- [ZIP 219：禁止向 Sapling 链价值池添加新价值](https://zips.z.cash/zip-0219)
- [ZIP 248：可扩展交易格式](https://zips.z.cash/zip-0248)
- [Zcash 社区论坛：ZODL 对独立持币者投票的立场](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura：X 上的持币者投票公告（2026 年 12 月 5 日）](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block：Zcash 持有者以近乎全票支持后量子升级（2026 年 12 月 8 日）](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy：Zcash 持有者支持三项量子安全措施](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing：Zcash 开发者公布 Bonsai（2026 年 12 月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 相关页面

- [NU7](/zcash-tech/nu7)
- [Bonsai，简单解读](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcash 是否具备后量子安全性？](/zcash-tech/is-zcash-post-quantum)
- [后量子安全性](/zcash-tech/post-quantum-security)
- [屏蔽持币者投票](/zcash-tech/shielded-coinholder-voting)
- [Zcash 网络升级](/start-here/network-upgrades)

_由 [Olly Okeev](https://x.com/OllyOkeev) 为 ZecHub 撰写。_
