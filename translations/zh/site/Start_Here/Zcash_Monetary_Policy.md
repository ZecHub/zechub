<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Zcash_Monetary_Policy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash货币政策

## 简要说明

- 供应量上限为 **2100 万 ZEC**，与 Bitcoin 的上限相同。
- 区块奖励大约每 4 年减半一次。目前已在 2020 年和 2024 年减半，下一次预计在 2028 年。
- **网络升级 7（NU7）**在区块 3,543,405 处调整了时间表：现在每 **25 秒**产生一个区块，而不是每 75 秒；每个区块的奖励为此前的三分之一。每日发行量大致保持不变。
- 自 NU7 起，**60% 的交易手续费**会从流通中移除，而不再支付给矿工。这些手续费并不会被永久销毁：协议设计为在之后通过区块奖励重新发行。
- **每个区块奖励的 20%**用于生态系统发展，其余 80%支付给矿工。

---

## Zcash的经济机制是什么？

Zcash的最大供应量固定为 2100 万 ZEC。新币仅通过区块奖励进入流通，奖励按照固定时间表减半，直至供应量耗尽。通胀率会随每次减半而下降，与 Bitcoin 的情况相同。

[区块](https://zcash.readthedocs.io/en/latest/rtd_pages/glossary.html#:~:text=Block,mempool%20in%20an%20unconfirmed%20state.)是由矿工添加到链上的一批交易，矿工会获得区块奖励以及部分交易手续费作为报酬。

## NU7带来了哪些变化

| | NU7之前 | NU7之后 |
|--|--|--|
| 区块间隔 | 75 秒 | 25 秒 |
| 每日区块数 | 1,152 | 3,456 |
| 每个区块的奖励 | 1.5625 ZEC | 0.52083333 ZEC |
| 每日新增 ZEC | 约 1,800 | 约 1,800 |
| 交易手续费 | 全部支付给矿工 | 40%支付给矿工，60%从流通中移除 |

区块产生的频率提高到原来的 3 倍，因此每个区块的奖励降为原来的三分之一。按照实际时间计算，减半仍大约每 4 年发生一次，因为两次减半之间的区块数增加到了 5,040,000（[ZIP 218](https://zips.z.cash/zip-0218)）。向下取整会使总量略低于之前的水平：最终有效上限约比 2100 万少 0.68 ZEC。

### 手续费与网络可持续性机制

[ZIP 235](https://zips.z.cash/zip-0235)会将每个区块中 60% 的手续费从流通中移除。网络可持续性机制（[ZIP 237](https://zips.z.cash/zip-0237)）会持续记录被移除价值的余额，并在重新发行开始后，将其中一小部分加入每个区块奖励中。重新发行的起始区块定得很远，为区块 8,939,664，因此目前不会影响发行量。其目标是使长期发行量与减半时间表保持关联，而不是让被移除的手续费消失。

## 区块奖励的去向

| 比例 | 接收方 |
|--|--|
| 80% | 矿工 |
| 8% | Zcash Community Grants（ZCG） |
| 12% | 由 Coinholder 控制的基金 |

这两项资金分配会持续到第三次减半（[ZIP 214](https://zips.z.cash/zip-0214)，[ZIP 1016](https://zips.z.cash/zip-1016)）。在 2024 年 11 月之前，原有的发展基金依据 [ZIP 1014](https://zips.z.cash/zip-1014)获得 20% 的资金，由 3 个组织分配。有关基金用途，请参阅 [Zcash发展基金](/start-here/development-fund)。

## 资源

[ZIP 259：网络升级 7](https://zips.z.cash/zip-0259)

[ZIP 218：25 秒区块目标间隔](https://zips.z.cash/zip-0218)

[ZIP 237：网络可持续性机制](https://zips.z.cash/zip-0237)

[Zcash的经济机制是什么？](https://z.cash/support/faq/)
