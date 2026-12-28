# Zcash 网络升级

Zcash通过网络升级不断改进：这些升级是对所有节点一致同意的规则进行协调更改，并在设定的区块高度激活。下面的大多数升级都有自己的页面，用通俗语言解释了它更改了什么以及原因。刚接触Zcash？请按顺序阅读，从Sprout到NU8。

如需了解Zcash的隐私如何随着这些升级逐步演进的直观介绍，请参阅[隐私的演进](https://zechub.wiki/zcash-evolution)。本页是索引，另一页是时间线。

<div className="hidden md:block">

| 升级 | 激活时间（UTC） | 区块 | 分支 ID | 变更内容 |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 2016 年 10 月 28 日 | 创世区块 | 00000000 | 网络启动：首个屏蔽 pool 和 zk-SNARK 隐私交易 |
| [Overwinter](../zcash-tech/overwinter) | 2018 年 6 月 26 日 | 347,500 | 5ba81b19 | 重放保护、交易版本控制和过期机制，使安全升级成为可能 |
| [Sapling](../zcash-tech/sapling) | 2018 年 10 月 29 日 | 419,200 | 76b809bb | 高效的屏蔽交易，速度足以满足手机和硬件钱包的使用需求 |
| [Blossom](../zcash-tech/blossom) | 2019 年 12 月 11 日 | 653,600 | 2bb40e60 | 区块生成更快，约 75 秒一个区块，吞吐量也更高 |
| [Heartwood](../zcash-tech/heartwood) | 2020 年 7 月 16 日 | 903,000 | f5b9230b | 屏蔽挖矿奖励和更轻量的客户端（FlyClient） |
| [Canopy](../zcash-tech/canopy) | 2020 年 11 月 18 日 | 1,046,400 | e9ff75a6 | 开发基金、首次减半，以及逐步关闭 Sprout pool |
| [NU5](../zcash-tech/nu5) | 2022 年 5 月 31 日 | 1,687,104 | c2d6d0b4 | Orchard pool、Halo 2（无需可信设置）、统一地址和 v5 交易 |
| [NU6](../zcash-tech/nu6) | 2024 年 11 月 23 日 | 2,726,400 | c8e71055 | 延期开发基金锁箱，以及新的开发资金分配方案 |
| [NU6.1](../zcash-tech/nu6-1) | 2025 年 11 月 24 日 | 3,146,400 | 4dec4df0 | 社区和币持有者对该资金进行治理 |
| [NU6.2](../zcash-tech/nu6-2) | 2026 年 6 月 3 日 | 3,364,600 | 5437f330 | 紧急修复，纠正了 Orchard 电路 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 2026 年 7 月 28 日 | 3,428,143 | 37a5165b | Ironwood pool，以及允许任何人审计供应量的公开 turnstile |
| [NU7](../zcash-tech/nu7) | 2026 年 11 月 6 日 | 3,543,405 | 77190ad9 | 25 秒区块（ZIP 218）、NSM 手续费回收（ZIP 235+237）、Sprout 退役（ZIP 2003） |
| [NU8](../zcash-tech/nu8) | 2026 年 12 月 17 日 | 3,685,000 | 42e13092 | 后量子透明地址与 Bonsai 签名（ZIP 273+274）、不再向 Sapling 存入新资金（ZIP 219）、v7 交易（ZIP 248） |

</div>

<div className="md:hidden">

| 升级 | 激活时间（UTC） |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />启航：首个屏蔽 pool 和 zk-SNARK 私密交易 | 2016 年 10 月 28 日<br />创世区块 |
| [Overwinter](../zcash-tech/overwinter)<br />重放保护、交易版本控制和过期机制，让安全升级成为可能 | 2018 年 6 月 26 日<br />区块 347,500 |
| [Sapling](../zcash-tech/sapling)<br />高效的屏蔽交易，速度快到足以在手机和硬件钱包上使用 | 2018 年 10 月 29 日<br />区块 419,200 |
| [Blossom](../zcash-tech/blossom)<br />更快的区块，约 75 秒一个，以及更高的吞吐量 | 2019 年 12 月 11 日<br />区块 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />屏蔽挖矿奖励和更轻量的客户端（FlyClient） | 2020 年 7 月 16 日<br />区块 903,000 |
| [Canopy](../zcash-tech/canopy)<br />开发基金、首次减半，以及逐步停用 Sprout pool | 2020 年 11 月 18 日<br />区块 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />Orchard 2 上的 Halo pool（无需可信设置）、统一地址和 v5 交易 | 2022 年 5 月 31 日<br />区块 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />递延开发基金锁箱和新的开发资金分配方案 | 2024 年 11 月 23 日<br />区块 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />社区和币持有者对该资金的治理 | 2025 年 11 月 24 日<br />区块 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />紧急修复，纠正了 Orchard 电路 | 2026 年 6 月 3 日<br />区块 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Ironwood pool 和公开 turnstile，让任何人都能审计供应量 | 2026 年 7 月 28 日<br />区块 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />25 秒区块（ZIP 218）、NSM 手续费回收（ZIP 235+237）、Sprout 退役（ZIP 2003） | 2026 年 11 月 6 日<br />区块 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />采用 Bonsai 签名的后量子透明地址（ZIP 273+274）、不再向 Sapling 新增存款（ZIP 219）、v7 交易（ZIP 248） | 2026 年 12 月 17 日<br />区块 3,685,000 |

</div>

日期以 UTC 显示。一些仪表板会以当地时间显示日期，但对应的区块和时刻相同。每次升级的固定触发条件都是其激活区块高度，而不是日历日期。

### NU8状态

NU8于**2026年12月17日**（03:33 UTC；美国时区为12月16日晚间）在主网上以高度 **3,685,000** 激活（[ZIP 280](https://zips.z.cash/zip-0280)，仍处于草案状态）。它此前已在公共测试网上线，激活高度为 **4,726,000**。不支持NU8主网的节点版本在激活高度到来前已停止使用；如需了解更改内容和升级方式，请参阅[NU8页面](../zcash-tech/nu8)。共识分支 ID：`0x42E13092`。

## 网络升级如何运作

- **激活高度。** 每次升级都会在特定区块高度启用，因此所有节点会在同一个区块切换规则。日历日期只是对该区块到达时间的估算。
- **分支 ID。** 每次升级都有一个共识分支 ID，交易会针对该 ID 签名，因此为某次升级创建的交易在另一次升级下无效（[ZIP 200](https://zips.z.cash/zip-0200)）。
- **节点运营者必须升级。** 未在激活前升级的节点会继续遵循旧规则，并从网络中掉线。请参阅[全节点](/zcash-tech/full-nodes)。
- **大多数用户只需更新钱包。** 钱包应用会处理新的交易规则。你的资金和地址保持不变。
## NU7

NU7于2026年11月6日在主网上以区块 **3,543,405** 激活（[ZIP 259](https://zips.z.cash/zip-0259)）。其共识分支 ID 为`0x77190ad9`。激活后要继续跟随链，节点需要运行Zebra 7.0.0 或更高版本，或Zakura 1.7.0 或更高版本。

NU7部署的内容（ZIP 259）：

- **25秒区块**（[ZIP 218](https://zips.z.cash/zip-0218)）：区块间隔从75秒缩短至25秒，每个区块的奖励降至三分之一。每日发行量基本保持不变。
- **移除手续费和网络可持续机制**（[ZIP 235](https://zips.z.cash/zip-0235)，[ZIP 237](https://zips.z.cash/zip-0237)）：每个区块中60%的交易手续费退出流通，并记录在余额中；从区块 8,939,664 起，这部分余额将通过区块奖励重新发行。
- **不再支持 v4 交易**（[ZIP 2003](https://zips.z.cash/zip-2003)）。区块也将停止接受Sprout JoinSplits（ZIP 218）。
- **资金流**（[ZIP 214](https://zips.z.cash/zip-0214)修订版 3，[ZIP 2008](https://zips.z.cash/zip-2008)）：两个开发资金流将延续至NU7之后的第三次减半，并在Zcash Community Grants资金流中增加一名新受款方。
- 每个区块的屏蔽操作上限，以及更宽的难度平均窗口（从17个区块增至102个区块）。

NU7不包含[Zcash屏蔽资产](/zcash-tech/zcash-shielded-assets)：ZIP 259 未列出ZIP 226 或ZIP 227。要了解新区块安排背后的数字，请参阅[Zcash货币政策](/start-here/zcash-monetary-policy)。
## NU8

NU8于2026年12月17日在主网上以区块 **3,685,000** 激活（[ZIP 280](https://zips.z.cash/zip-0280)）。其共识分支 ID 为`0x42E13092`。它此前已在公共测试网上线，激活高度为 **4,726,000**（2026年12月11日）。

NU8部署的内容（ZIP 280）：

- **Bonsai透明地址**（[ZIP 273](https://zips.z.cash/zip-0273)，[ZIP 274](https://zips.z.cash/zip-0274)）：发送至新地址类型的透明币通过基于哈希的签名进行花费，已知的量子攻击无法破解这种签名。旧的透明地址仍按现有方式继续使用。
- **禁止向Sapling新增资金**（[ZIP 219](https://zips.z.cash/zip-0219)）：该 pool 将只允许退出。现有的Sapling币仍可花费。
- **可扩展交易格式 v7**（[ZIP 248](https://zips.z.cash/zip-0248)），采用显式手续费（[ZIP 2002](https://zips.z.cash/zip-2002)）；v5 和 v6 格式仍然有效。
- **资金**（[ZIP 1018](https://zips.z.cash/zip-1018)）：Zcash Community Grants资金流将转入锁箱，用于未来的开发和法律辩护基金。

如需完整介绍，请参阅[NU8，简单解读](/zcash-tech/nu8)。
如需完整详情，请参阅[隐私演进](https://zechub.wiki/zcash-evolution)时间线和[ZIP 259](https://zips.z.cash/zip-0259)。论坛时间线：[NU7时间线](https://forum.zcashcommunity.com/t/nu7-timeline/57655)。

## 相关页面

- [Zcash改进提案](/guides/zcash-improvement-proposals)：定义每次升级的 ZIP
- [Zcash货币政策](/start-here/zcash-monetary-policy)：区块安排、发行量和NU7的更改
- [全节点](/zcash-tech/full-nodes)：运行节点并保持升级
- [Zcash治理](/zcash-community/zcash-governance)：升级的提议和决策方式
