[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# 可视化 Zcash 地址

## 简要说明

- 前缀会告诉你地址类型：`t1` 是透明地址，`zs` 是 Sapling 地址，`u1` 是统一地址。
- 统一地址（UA）包含一个或多个接收方。接收方越多，地址越长，二维码也越密。
- 本页展示的 5 个统一地址看起来毫不相关，但它们使用的是相同 3 种接收方的不同组合。
- 你无法仅凭外观判断 `u1` 地址包含哪些接收方。必须由软件解码。
- 没有单独的 Ironwood 地址。钱包现在会将发往 Orchard 接收方的付款发送到 Ironwood pool，现有统一地址仍可使用。
- 这里的地址仅为示例。请勿向这些地址发送 ZEC。

## 核心说明

Zcash 支持透明、屏蔽和混合 [交易](/using-zcash/transactions)。在同一个 pool 内进行的完全屏蔽交易会隐藏发送方、接收方和金额。涉及透明地址的交易会泄露部分或全部这些信息，而在不同屏蔽 pool 之间转移资金会泄露金额。

统一地址由 [ZIP 316](https://zips.z.cash/zip-0316) 定义，可以同时包含透明和屏蔽接收方。接收方是地址中的一部分，它会告诉钱包如何通过特定协议向你付款。

### 3 种主要地址类型

#### 透明地址

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 个字符：

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 个字符：

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### 包含全部 3 种接收方的统一地址

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 个字符：

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

较长的地址需要更多模块（小方块）来存入二维码。同样的印刷尺寸下，每个方块会更小。

Orchard 和 Ironwood 没有各自独立的地址格式。Orchard 接收方始终位于统一地址内，发往该接收方的付款现在会进入 Ironwood pool。

### 同一组接收方的不同组合

钱包可以选择要包含哪些接收方。下面 4 个地址使用了上方 213 个字符地址中的接收方。

#### 透明接收方和 Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 个字符：

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### 透明接收方和 Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 个字符：

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling 和 Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 个字符：

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### 仅包含 Orchard

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 个字符：

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### 对比全部 7 种地址

| 地址类型 | 透明接收方 | Sapling | Orchard | 字符数 |
|---|---|---|---|---|
| 透明地址 | 是 | 否 | 否 | 35 |
| Sapling | 否 | 是 | 否 | 78 |
| 统一地址 | 是 | 是 | 是 | 213 |
| 统一地址 | 是 | 是 | 否 | 141 |
| 统一地址 | 是 | 否 | 是 | 141 |
| 统一地址 | 否 | 是 | 是 | 178 |
| 统一地址 | 否 | 否 | 是 | 106 |

其中 2 个统一地址长度相同，因为 Sapling 和 Orchard 接收方大小相同，都是 43 字节。透明接收方占 20 字节。

独立地址也能对应上。解码 213 个字符的地址后，你会发现它包含的透明和 Sapling 接收方，与 `t1` 和 `zs1` 地址编码的接收方相同。

### 自 Ironwood 起，付款会进入哪里

发送方的钱包会使用其支持的最佳接收方：优先 Orchard，其次 Sapling，最后是透明接收方。2026 年的 2 次升级改变了资金进入的 pool：

| 接收方 | 新付款的到账位置 |
|---|---|
| Orchard | 自 2026 年 7 月 28 日 NU6.3 [ZIP 326](https://zips.z.cash/zip-0326) 起，进入 Ironwood pool |
| Sapling | 自 2026 年 12 月 17 日 NU8 [ZIP 219](https://zips.z.cash/zip-0219) 起，进入 Sapling pool，但只能使用已在其中的资金 |
| 透明接收方 | 进入透明 pool，付款内容公开 |

[Ironwood](/zcash-tech/ironwood) 是当前主要的屏蔽 pool。它没有更改地址格式（[ZIP 229](https://zips.z.cash/zip-0229)），因此本页中升级前制作的示例仍然有效。

- **如果你的统一地址包含 Orchard 接收方，**可以继续使用。请及时更新钱包，以便它能找到进入 Ironwood 的付款。
- **如果地址只包含透明和 Sapling 接收方，**它就无法接收来自 Ironwood 资金的屏蔽付款。请使用已更新的钱包获取包含 Orchard 接收方的新地址。ZIP 219 还建议钱包在新建统一地址时省略 Sapling 接收方。

较旧的 Orchard pool 只能用于支出。如果钱包仍显示其中有资金，请使用迁移选项将其转移到 Ironwood。转移的金额是公开的。

### 为什么相似地址看起来差异很大

统一地址被写成文本之前，其内容会经过称为 F4Jumble 的扰乱步骤。内容稍有变化，整个字符串就会改变。这就是为什么 5 个示例在 `u1` 之后看起来毫无共同之处，尽管它们有相同的接收方。

这种扰乱不会隐藏任何信息。任何人都可以解码统一地址并读取其接收方。如果你给两个人的地址包含相同接收方，他们就能比较地址并得知这两个地址都属于你。请让钱包为每个人生成包含新接收方的新地址。

解码步骤请参阅 [统一地址（ZIP 316）验证](/zcash-tech/unified-addresses)。

## 视觉类比

想象一个钥匙圈，最多挂着 3 把钥匙，并密封在一个不透明盒子里。你可以根据盒子的大小猜里面有几把钥匙，但看不到具体是哪几把。两个盒子看起来可能完全不同，里面却有同一把钥匙的副本。

盒子就是统一地址，钥匙就是其中的接收方。

## 常见误解

- **根据 `u1` 前缀判断隐私性。** 地址可能包含透明接收方，发往该接收方的付款是公开的。
- **认为字符串不同就代表钱包不同。** 看起来毫不相关的统一地址可能包含相同的接收方。
- **寻找 Ironwood 地址。** Ironwood 在统一地址中使用 Orchard 接收方。升级前后的 `u1` 地址看起来相同。

## 资源

- [ZIP 316：统一地址和统一 viewing key](https://zips.z.cash/zip-0316)
- [ZIP 229：版本 6 交易格式](https://zips.z.cash/zip-0229)，关于 Ironwood 和地址格式
- [ZIP 326：NU6.3 对钱包的影响](https://zips.z.cash/zip-0326)（草案）
- [ZIP 219：停止向 Sapling 链价值 pool 添加新价值](https://zips.z.cash/zip-0219)（草案状态，自 NU8 起在主网上生效）
- [Orchard 设计说明：密钥和地址](https://zcash.github.io/orchard/design/keys.html)
- [交易隐私](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e)，作者 Hanh Huynh Huu，2022 年

## 相关页面

- [统一地址](/using-zcash/unified-addresses)：介绍如何在日常使用中使用统一地址。
- [统一地址（技术说明）](/zcash-tech/unified-addresses)：介绍该格式的编码和校验方式。
- [Zcash 地址](/zero-to-zero-knowledge/zcash-addresses)：地址类型入门介绍。
- [Ironwood](/zcash-tech/ironwood)：当前主要的屏蔽 pool，以及创建它的原因。
- [屏蔽池](/using-zcash/shielded-pools)：介绍各个 pool 的用途和当前状态。
- [Orchard](/zcash-tech/orchard)：Orchard 接收方背后的协议。
