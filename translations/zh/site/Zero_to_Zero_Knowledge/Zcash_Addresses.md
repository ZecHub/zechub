# Zero to Zero Knowledge：透明交易与屏蔽交易及统一地址

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash有两种交易：透明交易和屏蔽交易；还提供了一种组合这些地址的方式，即统一地址。本页介绍两者的区别、统一地址的构成方式，以及选择钱包时需要注意的事项。

## 透明交易与屏蔽交易

| | 透明 | 屏蔽 |
|---|---|---|
| 地址 | t-addresses (Base58Check) | 屏蔽池的地址（Sapling、Orchard及后续的池） |
| 公开信息 | 发送方、接收方和金额，与 Bitcoin 一样 | 除证明交易有效之外，没有其他信息 |
| 隐私如何实现 | 无 | 零知识证明 |

“屏蔽交易”指地址属于屏蔽池的任何交易。在不同池之间转移价值可能会让外部观察者得知金额，因此需要跟踪各池余额（参见[turnstile](/zcash-tech/the-turnstile)）。

## 地址类型

| 类型 | 编码 | 说明 |
|---|---|---|
| 透明 | Base58Check | 公开，与 Bitcoin 类似 |
| Sapling | Bech32 | 屏蔽 |
| 统一地址（UA） | Bech32m | 在一个地址中包含多个接收方 |

每种类型都比前一种更长，因此二维码也会更大。

## 统一地址的工作原理

UA 是一个单一地址，其中包含所有者支持的每个池对应的一个接收方。发送方的钱包会选择可用的最佳接收方，因此发送方无需选择池。

其底层原理（ZIP 316）：

- 每个接收方都编码为**类型码**、**长度**和**地址数据**。
- 类型码包括：`0x00` 透明（P2PKH）、`0x01` 透明（P2SH）、`0x02` Sapling、`0x03` Orchard。
- 接收方会合并在一起，然后使用 Bech32m 编码。
- UA 必须至少包含一个屏蔽接收方，因此始终可以使用隐私功能。Sprout地址不能包含在 UA 中。

完整规范：[ZIP 316：统一地址](https://zips.z.cash/zip-0316)。另请参阅[统一地址](/zcash-tech/unified-addresses)。

## 统一地址为何重要

- **让交易所和商户更容易使用。** 一个地址即可安全接收屏蔽存款，无需为每个池单独设置流程。
- **面向未来。** 可以将新池作为新的接收方添加，而不会破坏现有钱包，也不会使人们已经在使用的地址失效。
- **默认屏蔽。** 由于每个 UA 都包含一个屏蔽接收方，使用 UA 会将价值转向屏蔽池。

## Orchard与操作

Orchard池引入了**操作**。一个操作会将Sapling此前分别处理的 Spend 和 Output 合并为一个价值 commitment。由此带来两项好处：

- 一笔交易中的所有操作共用一个**锚点**，从而减少元数据泄漏。
- 合并后的结构使Halo 2 证明系统能够得到优化。

Daira-Emma Hopwood 在[解释Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY)的安全性（Zcon3）一文中介绍了锚点位置。

自NU6.3 网络升级以来，Orchard池已停止接收新的流入资金，钱包可以将资金转入Ironwood池。各池的状态请参阅[屏蔽池](/using-zcash/shielded-pools)。

## 价值余额与隐私

在某些情况下，例如池之间的交易，外部观察者可能会看到金额。每个池都包含一个由同态 commitment 构成的价值余额，用于证明池中的总价值并防止伪造。参阅[ZIP 209：禁止超出范围的链价值池余额](https://zips.z.cash/zip-0209)。

## 选择钱包

优先选择有维护的钱包，并且在发送交易前会显示该交易将公开哪些信息。[钱包](/wallets)页面上的钱包比较列出了哪些钱包仍在维护，以及哪些钱包支持最新的池。已停止维护的钱包无法跟进网络升级，不应用于存放新资金。

## 延伸阅读

- [统一地址](/zcash-tech/unified-addresses)
- [屏蔽池](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
