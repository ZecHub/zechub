<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Canopy

Canopy 于 Zcash 主网上线，区块高度为 1,046,400（2020 年 11 月 18 日 UTC）。

> **历史记录。**本页描述的是 Canopy 于 2020 年 11 月 18 日激活时的情况。后续网络升级可能已经更改了这些规则。如需了解当前状态，请参阅[网络升级](/start-here/network-upgrades)。

Canopy是Zcash的第 5 次网络升级（network upgrade），也称为网络升级 4（NU4）。它由[ZIP 251](https://zips.z.cash/zip-0251)部署，并于 2020 年 11 月 18 日（UTC）在主网区块高度 1,046,400 激活，恰好与Zcash首次区块奖励减半（halving）同时发生。Canopy主要是一次治理和货币政策升级。它终止了最初的创始人奖励，并启动了新的Zcash开发基金，为Electric Coin Company、Zcash Foundation以及独立拨款获得者提供资金。该基金背后的政策源自 2019 年一场历时较长的社区治理进程。

## 概览

| | |
|---|---|
| **激活时间** | 主网区块高度 1,046,400，2020 年 11 月 18 日（UTC） |
| **别称** | 网络升级 4（NU4），Zcash的第 5 次网络升级 |
| **部署方式** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **主要变化** | 创始人奖励由开发基金取代 |
| **基金份额** | 每个区块奖励的 20%；矿工保留 80% |
| **基金分配** | 35% Bootstrap（ECC），25% Zcash Foundation，40% 重大拨款 |
| **Sprout pool** | 从该区块开始，不能再加入新价值。自NU7（2026 年 11 月 6 日）起，其中仍有的ZEC已无法花费 |

## 重要性

Zcash通过区块奖励为自身发展提供资金，因为它背后没有公司。为早期发展提供资金的创始人奖励原定于首次减半时结束。Canopy就是替代方案：它将每个区块奖励中的固定份额划入开发基金，并规定基金的接收方。后续网络升级对这一模式进行了完善，直到[NU6.1](/zcash-tech/nu6-1)。

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## 开发基金

Canopy终止了最初的创始人奖励，并以Zcash开发基金取而代之。这一变化与Zcash首次减半发生在同一区块，区块奖励从 6.25 ZEC降至 3.125 ZEC。因此，矿工的奖励减半当天，一部分较小的奖励也开始流向开发工作。

该基金计划运行 4 年，从 2020 年 11 月首次减半开始，到 2024 年第二次减半为止。商定的政策记录在[ZIP 1014](https://zips.z.cash/zip-1014)中。实际转移资金的共识机制称为资金流机制：[ZIP 207](https://zips.z.cash/zip-0207)引入了将部分区块补贴分配给指定接收方的一般方法，而[ZIP 214](https://zips.z.cash/zip-0214)则规定了开发基金的具体规则和接收地址。

## 资金如何分配

开发基金从每个区块奖励中提取 20%。矿工保留其余 80%。这 20% 随后按照ZIP 1014 的规定分为 3 份。

1. 35% 分配给Bootstrap项目，即Electric Coin Company的母组织。
2. 25% 分配给Zcash Foundation。
3. 40% 分配给重大拨款，用于资助独立工作，并由Zcash Foundation管理。重大拨款后来成为Zcash Community Grants（ZCG）。

如果以整个区块奖励而非基金本身为基准计算，这些份额分别相当于Electric Coin Company的 7%、Zcash Foundation的 5% 和重大拨款的 8%。两种表述的数字相同。

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Sprout pool 的变化

Canopy还开始逐步停用最早的屏蔽 pool（shielded pool）。Sprout是Zcash的首个屏蔽 pool，而Canopy通过[ZIP 211](https://zips.z.cash/zip-0211)开始逐步淘汰它。

从Canopy激活起，就不能再向Sprout pool 中加入新价值。具体来说，每笔JoinSplit的 vpub_old 字段都必须为零。Sprout中已有的资金仍可提取，因此不会有人被锁在其中，但这个 pool 从此只能缩小。这是逐步弃用旧版Sprout pool、转而采用较新的屏蔽 pool 的第一步。NU7后来使Sprout中的ZEC无法花费；详见[Sprout](/zcash-tech/sprout)。

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## 技术补充

除了资金分配方面的变化，Canopy还纳入了另外 2 个规模较小的技术 ZIP。[ZIP 212](https://zips.z.cash/zip-0212)更改了接收方推导Sapling临时密钥的方式，改为从 note 明文中推导。[ZIP 215](https://zips.z.cash/zip-0215)明确规定了验证 Ed25519 签名的规则，让每个节点对哪些签名有效达成一致。

## 核心说明

Zcash通过区块奖励为自身发展提供资金，因为没有公司支持它。创始人奖励为早期发展提供了资金，并计划在首次减半时结束，因此必须在此之前准备好替代方案。Canopy就是这个替代方案：ZIP 207 引入了资金流机制的一般规则，将部分区块补贴分配给指定接收地址；ZIP 214 则规定了开发基金的具体规则和地址。若以整个区块奖励而非基金本身为基准计算，这些份额分别为 7% ECC、5% Zcash Foundation和 8% 重大拨款——只是采用了不同的基准来表述同一组数字。

Canopy还开始逐步停用Sprout，也就是Zcash最早的屏蔽 pool：从激活时起，每笔JoinSplit的 vpub_old 字段都必须为零，因此价值可以离开Sprout，但不能再转入其中。

## 形象类比

Canopy就像一家初创公司的创始人薪酬阶段结束，由一部章程接管：从该区块起，网络铸造的每 1 美元中就有 20 美分专门用于维护，并按 35/25/40 的比例分配给 3 个部门。同时，旧仓库（Sprout）不再接受新物品——任何人仍可取走自己的物品，但不能再存入新物品。

## 深入探讨

资金流由共识规则强制执行，而非依赖信任：如果 coinbase 没有按规定向指定接收方支付相应份额，节点就会拒绝该区块。Canopy特意在减半区块激活，因此矿工的奖励减半之际，一部分较小的奖励也开始流向开发工作。ZIP 212 更改了推导Sapling临时密钥的方式（改为从 note 明文推导），而ZIP 215 明确规定了 Ed25519 签名的接受规则，让每个节点都能以相同方式验证签名——这些虽是小改动，却消除了多类共识歧义。

## 常见误解

- **认为Canopy就是减半本身。**两者在同一区块激活，但属于不同变化：ZIP 251（Canopy）与发行计划。
- **误以为 20% 是从矿工新获得的份额中扣除。**矿工保留 80%；基金获得区块奖励的 20%。
- **以为Sprout中的资金被冻结或销毁。**仍然可以提取资金——停止的只是新存款。
- **把“基金的 35/25/40”和“区块奖励的 7/5/8”当成不同的分配比例。**它们是以不同基准计算的同一组数字。
- **称Canopy为密码学升级。**它主要涉及治理和货币政策；技术 ZIP 只是小幅调整。


## 术语表

| 术语 | 通俗解释 |
|---|---|
| 创始人奖励 | 最初的资金模式，用于资助Zcash的早期发展，计划在首次减半时结束 |
| 开发基金 | Canopy划拨区块奖励 20% 用于发展的安排，持续到第二次减半 |
| 区块奖励（补贴） | 挖出每个区块时新创建并支付的ZEC |
| 减半 | 区块奖励按计划减半的事件 |
| 资金流 | 共识机制（ZIP 207），用于将部分区块补贴分配给指定接收地址 |
| Sprout pool | Zcash最初的屏蔽 pool，Canopy已停止接受新价值 |

## 常见问题

<FaqItem q="Canopy会改变我的ZEC或隐私吗？">

不会。Canopy涉及开发资金的来源以及少数技术规则，不会影响你的余额和屏蔽交易。

</FaqItem>

<FaqItem q="Canopy会削减区块奖励吗？">

Canopy与Zcash首次减半在同一区块激活，减半使奖励从 6.25 ZEC降至 3.125 ZEC。减半是Zcash货币政策的一部分。Canopy的作用是决定如何使用这笔较小奖励中的一部分。

</FaqItem>

<FaqItem q="开发基金有什么用途？">

它用于资助建设Zcash的人员。资金流向Electric Coin Company（通过Bootstrap项目）、Zcash Foundation以及支持独立工作的重大拨款。

</FaqItem>

<FaqItem q="我还能使用Sprout pool 中的资金吗？">

不能了。Canopy之后，你仍可提取Sprout中已有的资金，但不能再加入新价值。NU7于 2026 年 11 月 6 日激活，并拒绝版本 4 交易；这是唯一能够花费Sprout的交易格式，因此 pool 中剩余的ZEC现在已无法花费。详见[Sprout](/zcash-tech/sprout)。

</FaqItem>

<FaqItem q="开发基金是永久的吗？">

不是。它计划运行 4 年，从 2020 年 11 月首次减半开始，到 2024 年第二次减半为止，让社区有时间了解其运作情况，再决定是否重新审议。

</FaqItem>

<FaqItem q="Canopy与NU6和NU6.1有什么关系？">

Canopy确立了三方资金分配方案和资金流机制。包括NU6和NU6.1在内的后续升级，重新审议并调整了以此为基础建立的开发基金。

</FaqItem>

## 检查你的理解

**Canopy与Zcash首次减半在同一区块激活。为何选择这个时间点？如果没有Canopy，开发资金会怎样？**

最初的创始人奖励计划在首次减半时结束。如果没有Canopy，减半后较小的区块奖励就会全部归矿工所有，协议层面将没有资金用于开发。Canopy恰好在该区块以开发基金取代创始人奖励，使资金供给得以无缝延续。

## 资源

- [ZIP 251：Canopy网络升级](https://zips.z.cash/zip-0251)的部署
- [ZIP 1014：为ECC、ZF 和重大拨款设立开发基金](https://zips.z.cash/zip-1014)
- [ZIP 207：资金流](https://zips.z.cash/zip-0207)
- [ZIP 214：Zcash开发基金的共识规则](https://zips.z.cash/zip-0214)
- [ZIP 211：禁止向Sprout链价值 pool 添加新价值](https://zips.z.cash/zip-0211)
- [Canopy网络升级](https://z.cash/upgrade/canopy/)

## 另请参阅

- [Zcash网络升级](/start-here/network-upgrades)
- [开发基金](/start-here/development-fund)
- [Zcash货币政策](/start-here/zcash-monetary-policy)
- [屏蔽池](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcash治理](/zcash-community/zcash-governance)

## 相关页面

- [Sprout](./Sprout.md) — 已停止接受新存款的 pool Canopy
- [Heartwood](./Heartwood.md) — 该系列的上一次升级
- [NU5](./NU5.md) — 下一次升级，于 Orchard 启动
- [NU6.1](./NU6_1.md) — 开发拨款的最新改进

---

系列：[网络升级索引](/start-here/network-upgrades) · 上一项：[Heartwood](/zcash-tech/heartwood) · 下一项：[NU5](/zcash-tech/nu5)
