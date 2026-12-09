<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Improvement_Proposals.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 改进提案 [Improvement Proposals]

<img width="672" height="378" alt="1" src="/content-images/fbce4a28-585b-4caa-b306-4cf06bcb5977-0b61791008.webp" />



# 什么是 ZIP
Zcash 改进提案 (ZIP) 是一份设计文档，用于向 Zcash 社区提供信息，或描述 Zcash 的新功能及其流程或环境。ZIP 应提供简明的功能技术规范，并说明该功能的设计依据。

我们希望 ZIP 成为提议新功能、收集社区对某个问题的意见，以及记录 Zcash 设计决策的主要机制。ZIP 的所有者（通常是作者）负责在社区中建立共识，并记录不同意见。

由于 ZIP 以文本文件的形式保存在带版本控制的仓库中，其修订历史就是功能提案的历史记录。

-> [zips.z.cash](https://zips.z.cash)


## ZIP 编辑

每份提交的 ZIP 都必须经过审查流程。ZIP 编辑负责确保任何 ZIP 的格式和内容都充分描述术语、设计依据和所做的技术变更。

ZIP 编辑的当前名单发布于 [zips.z.cash](https://zips.z.cash)。

## 当前值得关注的 ZIP

ZIP 的状态会随时间变化，因此应以索引为准。

> 草案：[透明 [transparent] Zcash 扩展](https://zips.z.cash/zip-0222)

> 草案：[转移和销毁 Zcash 屏蔽资产](https://zips.z.cash/zip-0226)

> 草案：[发行 Zcash 屏蔽资产](https://zips.z.cash/zip-0227)

> 已撤回：[撤回的第 6 版交易 [transaction] 格式](https://zips.z.cash/zip-0230) — 已被 ZIP 229 取代，该提案现已定义第 6 版交易格式。请参阅下方的 NU6.3 列表。

> 草案：[透明 Zcash 扩展的交易标识符摘要和签名验证](https://zips.z.cash/zip-0245)

> 草案：[标准化备忘录字段格式](https://zips.z.cash/zip-0302)

> 草案：[Sapling 地址 [address] 签名](https://zips.z.cash/zip-0304)

> 草案：[用于支付检测的轻客户端 [light client] 协议](https://zips.z.cash/zip-0307)

> 草案：[Sapling Viewing Keys 的安全属性](https://zips.z.cash/zip-0310)

> 已启用：[定义一种只能从透明地址接收资金的地址类型](https://zips.z.cash/zip-0320)

> 草案：[钱包 [wallet].dat 格式](https://zips.z.cash/zip-0400)

## NU6.3（Ironwood）ZIP

NU6.3 在 ZIP 258 中进行了说明，并列出了此处所示的其他 ZIP。完整的候选提案集发布于 [ZIP 索引](https://zips.z.cash/#nu6-3-candidate-zips)。

> 最终版：[NU6.3 网络升级 [network upgrade] 的部署](https://zips.z.cash/zip-0258)

> 草案：[第 6 版交易格式](https://zips.z.cash/zip-0229)

> 草案：[从 Orchard 迁移至 Ironwood](https://zips.z.cash/zip-0318)

> 草案：[NU6.3 对钱包的影响](https://zips.z.cash/zip-0326)

> 提议中：[Ironwood 的量子可恢复性](https://zips.z.cash/zip-2005)

> 已预留：[限制向 Orchard pool 转入资产](https://zips.z.cash/zip-2006)

另外还有 3 份早期 ZIP 为 NU6.3 更新：[ZIP 209](https://zips.z.cash/zip-0209)、[ZIP 213](https://zips.z.cash/zip-0213) 和 [ZIP 317](https://zips.z.cash/zip-0317)。

## ZIP 阅读器

[zipreader](https://zipreader.org/) 是一款非官方的 Zcash 改进提案浏览器。它提供渲染后的 ZIP、未关闭的 pull request、实现参考资料以及网络升级时间线。

## NU7 ZIP

NU7 根据 [ZIP 259](https://zips.z.cash/zip-0259) 部署。它列出了以下 ZIP：

- [ZIP 207](https://zips.z.cash/zip-0207) 修订版 2：资金流
- [ZIP 214](https://zips.z.cash/zip-0214) 修订版 3：Zcash 发展基金的共识 [consensus] 规则
- [ZIP 218](https://zips.z.cash/zip-0218)：25 秒的区块 [block] 目标间隔
- [ZIP 235](https://zips.z.cash/zip-0235)：将 60% 的交易手续费 [fee] 移出流通
- [ZIP 237](https://zips.z.cash/zip-0237)：网络可持续性机制
- [ZIP 2003](https://zips.z.cash/zip-2003)：禁止第 4 版交易
- [ZIP 2008](https://zips.z.cash/zip-2008)：更新 Zcash Community Grants 资金流的地址列表

ZIP 259 指出，NU7 不会部署 ZIP 233 或 ZIP 234，也不会列出 ZIP 226 或 ZIP 227，因此 [Zcash 屏蔽资产](/zcash-tech/zcash-shielded-assets) 不属于其中。有关激活区块，请参阅[网络升级](/start-here/network-upgrades)。
