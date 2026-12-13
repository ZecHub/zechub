# Zero to Zero Knowledge：透明 [Transparent] 与屏蔽 [Shielded] 交易 [Transactions] 及统一地址 [Unified Address]

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash 有两种交易：透明交易和屏蔽交易，并提供一种组合这些地址的方式，即统一地址。这一页面将介绍两者的区别、统一地址的构成方式，以及选择钱包时需要注意的事项。

## 透明交易和屏蔽交易

| | 透明 | 屏蔽 |
|---|---|---|
| 地址 | t-address（Base58Check） | 屏蔽池 [shielded pool] 的地址（Sapling、Orchard及之后的 pool） |
| 公开的信息 | 发送方、接收方和金额，与 Bitcoin 一样 | 除了证明 [proof] 交易有效之外，没有其他信息 |
| 隐私 [privacy] 如何实现 | 无 | 零知识证明 |

"屏蔽交易"指地址属于屏蔽池的任何交易。在不同 pool 之间转移价值，可能会向外部观察者暴露金额，因此需要跟踪 pool 的余额（参见[turnstile](/zcash-tech/the-turnstile)）。

## 地址类型

| 类型 | 编码 | 说明 |
|---|---|---|
| 透明 | Base58Check | 公开，与 Bitcoin 类似 |
| Sapling | Bech32 | 屏蔽 |
| 统一地址（UA） | Bech32m | 将多个接收地址打包到一个地址中 |

每种类型都比上一种更长，因此二维码也会随之增大。

## 统一地址的工作原理

UA 是一个单一地址，其中包含所有者支持的每个 pool 对应的一个接收地址。发送方的钱包会选择可用的最佳接收地址，因此发送方无需选择 pool。

在底层（ZIP 316）：

- 每个接收地址都编码为一个**类型码**、一个**长度**和**地址数据**。
- 类型码分别为：`0x00` 透明（P2PKH）、`0x01` 透明（P2SH）、`0x02` Sapling、`0x03` Orchard。
- 接收地址会先合并，再用 Bech32m 编码。
- UA 必须至少包含一个屏蔽接收地址，因此始终可以使用隐私保护功能。Sprout 地址不能成为 UA 的一部分。

完整规范：[ZIP 316：统一地址](https://zips.z.cash/zip-0316)。另请参阅[统一地址](/zcash-tech/unified-addresses)。

## 统一地址为何重要

- **让交易所和商户更易使用。** 一个地址即可安全接收屏蔽存款，无需针对每个 pool 设置单独的流程。
- **面向未来。** 新 pool 可以作为新的接收地址添加，不会破坏现有钱包，也不会导致用户已在使用的地址失效。
- **默认采用屏蔽方式。** 每个 UA 都包含一个屏蔽接收地址，因此使用 UA 会将价值转向屏蔽池。

## Orchard和操作 [Actions]

Orchard pool 引入了**操作**。一个操作会将 Sapling 中作为独立 Spend 和 Output 处理的内容合并为一个价值 commitment。这样做有两项好处：

- 一笔交易中的所有操作共享一个**锚点**，从而减少元数据泄露。
- 合并后的结构使 Halo 2 证明系统能够得到优化。

Daira-Emma Hopwood 在[讲解Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY)的安全性（Zcon3）时，解释了锚点的位置。

自 NU6.3 网络升级后，Orchard pool 已停止接收新的流入资金，钱包可以将资金转入 Ironwood pool。有关各 pool 的状态，请参阅[屏蔽池](/using-zcash/shielded-pools)。

## 价值余额与隐私

在某些情况下，例如 pool 之间的交易，外部观察者可能会看到金额。每个 pool 都有一个由同态 commitment 构成的价值余额，用于证明该 pool 中的总价值并防止伪造。请参阅[ZIP 209：禁止超出范围的链上价值池余额](https://zips.z.cash/zip-0209)。

## 选择钱包

优先选择维护中的钱包，并在发送交易前查看交易会暴露哪些信息。[钱包](/wallets)页面上的钱包对比列出了哪些钱包仍在维护，以及哪些钱包支持最新的 pool。已停止维护的钱包无法跟进网络升级，不应再用于存入新资金。

## 延伸阅读

- [统一地址](/zcash-tech/unified-addresses)
- [屏蔽池](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
