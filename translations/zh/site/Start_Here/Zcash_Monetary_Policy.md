<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash货币政策 [Monetary Policy]

## TL;DR

- 供应 [supply] 上限为 **2,100 万 ZEC**，与 Bitcoin 的上限相同。
- 区块奖励 [block reward] 大约每 4 年减半 [halving] 一次。截至目前，减半分别发生在 2020 年和 2024 年，下一次预计在 2028 年。
- **网络升级 [Network Upgrade] 7（NU7）**在区块高度 3,543,405 处改变了发行计划：现在每 **25 秒**产生一个区块，而不是每 75 秒；每个区块的奖励也降为此前的三分之一。每日发行量基本保持不变。
- 自 NU7起，每笔交易手续费 [transaction fees] 中的 **60%** 会退出流通，而不再支付给矿工 [miners]。这些手续费并不会永久销毁：协议设计为在之后通过区块奖励重新发行。
- **每个区块奖励的 20%** 用于生态系统发展，其余 80% 支付给矿工。

---

## Zcash的经济机制是什么？

Zcash的最大供应量固定为 2,100 万 ZEC。新币仅通过区块奖励进入流通，并且奖励会按固定计划减半，直到供应量耗尽。通胀率会随着每次减半而下降，这与 Bitcoin 相同。

[区块](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.)是添加到链 [chain] 上的一批交易，由矿工打包；矿工会获得区块奖励以及部分交易手续费。

## NU7带来了哪些变化？

| | NU7之前 | NU7之后 |
|--|--|--|
| 区块间隔 | 75 秒 | 25 秒 |
| 每日区块数 | 1,152 | 3,456 |
| 每个区块的奖励 | 1.5625 ZEC | 0.52083333 ZEC |
| 每日新增 ZEC | 约 1,800 | 约 1,800 |
| 交易手续费 | 全部支付给矿工 | 40% 支付给矿工，60% 退出流通 |

区块产生的频率变为原来的 3 倍，因此每个区块的奖励降为旧奖励的三分之一。由于两次减半之间的区块数增加到 5,040,000（[ZIP 218](https://zips.z.cash/zip-0218)），按实际时间计算，减半仍大约每 4 年发生一次。向下取整会使总量略低于之前的水平：最终有效上限约比 2,100 万少 0.68 ZEC。

### 手续费与网络可持续性机制

[ZIP 235](https://zips.z.cash/zip-0235)会将每个区块中 60% 的手续费移出流通。网络可持续性机制 [Network Sustainability Mechanism]（[ZIP 237](https://zips.z.cash/zip-0237)）会持续记录移出流通的价值，并在重新发行开始后，将其中一小部分计入每个区块的奖励。重新发行的起始时间设定得很远，在区块高度 8,939,664，因此目前不会影响发行量。这样做的目的是让长期发行量与减半计划保持一致，而不是让移出的手续费消失。

## 区块奖励的去向

| 占比 | 接收方 |
|--|--|
| 80% | 矿工 |
| 8% | Zcash Community Grants（ZCG） |
| 12% | 持币者控制基金 |

这两项拨款会持续到第三次减半（[ZIP 214](https://zips.z.cash/zip-0214)，[ZIP 1016](https://zips.z.cash/zip-1016)）。在 2024 年 11 月之前，根据 [ZIP 1014](https://zips.z.cash/zip-1014)，原有开发基金获得 20% 的区块奖励，并由 3 个组织分配。请参阅[Zcash开发基金](/start-here/development-fund)，了解基金的用途。

## 资源

[ZIP 259：网络升级 7](https://zips.z.cash/zip-0259)

[ZIP 218：25 秒的区块目标间隔](https://zips.z.cash/zip-0218)

[ZIP 237：网络可持续性机制](https://zips.z.cash/zip-0237)

[Zcash的经济机制是什么？](https://z.cash/support/faq/)
