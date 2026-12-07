<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Bonsai，简单解读

## 摘要

- **Bonsai** 是一套新签名方案，旨在用于 Zcash **透明**地址，即 Zcash 面向公开的一侧，其运作方式与 Bitcoin 类似。
- 它仅由 SHA-2 哈希函数构成。研究人员尚未发现能快速破解优质哈希函数的量子方法。
- 在一台 Ledger Nano S Plus 上，它大约需要 24 秒来签名，每个签名占用 7,812 字节。
- Zakura 团队于 3 2026 发布了该方案，目标是在几周内推出。目前尚未确定启用日期。
- 屏蔽 ZEC 有自己的计划：Ironwood pool 会创建可迁移到未来后量子协议中的 note。

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## 适合哪些人阅读

- 看到新闻里提到""量子安全 Zcash""，想快速了解相关信息的新手
- 在透明地址或硬件钱包中存有 ZEC 的人
- 需要一个页面链接的作者和版主

<br/>

## 钥匙孔可见的锁

每笔加密货币支付都带有数字签名。它能证明币的所有者批准了这笔支付。

透明 Zcash 地址存储的是公钥的哈希值。公钥本身会一直隐藏，直到你从该地址支出。支出时，公钥就会上链，供所有人查看。

目前，透明地址使用椭圆曲线数学来生成签名。普通计算机需要极长时间，才能从公钥反推出私钥。大型量子计算机则能用一种名为 Shor 算法的方法更快地完成这项工作。目前还不存在这样的机器。如果未来出现，已经公开公钥的地址将首先成为目标。

<br/>

## 单向搅拌机

Bonsai 只使用哈希函数作为构建模块。哈希就像一台搅拌机：水果放进去，转眼就变成冰沙。没人能把冰沙还原成相同的水果。

基于哈希的签名是一种经过深入研究的构想。2024 年 8 月，美国标准机构 NIST 批准了一种名为 SLH-DSA（FIPS 205）的方案。它属于一种名为 SPHINCS 的设计家族，Bonsai 也是这个家族的一员。具体来说，Bonsai 签名由一组小型哈希树构成，这也正是其名称的由来。

<br/>

## 小树强根

在硬件钱包上，标准 SLH-DSA 设置要么速度慢，要么占用资源多。Zakura 针对 blockchain 使用调整了参数：160 位安全级别，可在数十年内保持安全；签名较小；签名速度适合硬件钱包；并且节点验证成本低。

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| 签名大小 | 7,812 字节 | 16,224 字节 |
| 在 Ledger Nano S Plus 上签名（9 次尝试，共 10 次） | 约 24 秒 | 近 11 分钟 |
| 节点验证所需工作量 | 少 4 倍 | 基准 |

### 两种配置，一种格式

- 常规配置适用于手机和硬件钱包。一个密钥可处理约 2.9 百万个签名。
- 高吞吐量配置适用于交易所、挖矿 pool 和其他繁忙的服务器。一个密钥可处理约 462 百万个签名，服务器签名耗时约 0.14 秒。

两种配置都会生成相同的 7,812 字节签名。每个密钥都有签名额度，在额度内生成的每个签名都能保持完整的 160 位安全级别。对个人而言，2.9 百万个签名足以支付一辈子。

<br/>

## 屏蔽 ZEC 怎么办？

Bonsai 仅适用于透明地址。屏蔽 ZEC 有单独的方案。

[Ironwood](/zcash-tech/ironwood) 升级于 28 年 7 月 2026 日启用。进入 Ironwood pool 的新资金会以可抵御量子攻击的 note 形式创建。如果当前椭圆曲线协议将来必须停用，这些 note 可以转入未来的后量子协议。

<br/>

## 为什么是现在

Bonsai 在美国国家安全局呼吁加快转向后量子密码学的次日发布。Zakura 计划在几周内推出它，让透明地址用户能在大型量子计算机出现很久之前就获得量子安全选项。

<br/>

## 常见误解

- **"Bonsai让所有Zcash都具备后量子安全性。"**它涵盖透明地址。屏蔽ZEC有自己的计划，将通过Ironwood实现。
- **"量子计算机今天就能窃取ZEC。"**目前还不存在能做到这一点的机器。Bonsai是一种准备措施。
- **"Bonsai已经上线。"**它于3月2026日提出。请留意激活日期以及钱包支持情况。
- **"这是 Commonware 的Bonsai论文。"**一篇2026研究论文名为"Bonsai：可扩展的隐私支付"，与之同名，描述的是另一种系统。
- **"签名预算意味着密钥强度较弱。"**预算是设计的一部分。在该预算下的每个签名都保持160位安全性。

<br/>

## 实际应用

1。长期储蓄请保持[屏蔽](/using-zcash/shielded-pools)。进入 Ironwood pool 的新资金已经采用可抵御量子攻击的格式。
2。如果你使用透明地址，请选择一个能在每次支出后将找零发送到新地址的钱包。一个从未支出过的地址会一直隐藏其公钥。
3。Bonsai 启用后，请更新钱包和硬件钱包固件，并按照钱包的升级步骤操作。

<br/>

## 资源

- [Zakura：Bonsai，适用于 Zcash 透明地址的后量子签名](https://bonsai.zakura.com/)
- [CoinDesk：Zcash 开发者着手升级抗量子能力Bonsai（12 月 2026 日）](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing：Zcash 开发者发布 Bonsai（12 月 2026 日）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwood 著作：量子可恢复性](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205：无状态哈希数字签名标准（8 月 2024 日）](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## 相关页面

- [Zcash中的后量子安全性](/zcash-tech/post-quantum-security)
- [Zcash是后量子的吗？](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakura 节点](/zcash-tech/zakura-node)
- [项目 Tachyon](/zcash-tech/project-tachyon)
- [屏蔽池](/using-zcash/shielded-pools)
