[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# 统一地址（Unified Address，UA）(ZIP 316) 验证

## 简而言之

- 统一地址（Unified Address，UA）是一个字符串，其中包含一个或多个接收方：透明（transparent）、Sapling 或 Orchard。
- 解码分为4个步骤：Bech32m、逆向 F4Jumble、填充检查，以及解析接收方。
- 即使字符串可以解码，也仍可能无效。ZIP 316 列出了每个使用方都必须执行的规则。
- 以 `u1` 开头的地址遵循 Revision 0 的 ZIP 316，该版本已生效。Revision 2 新增了 `zu` 和 `tu` 前缀；截至2026年12月，该版本仍是草案。
- 不存在 Ironwood 接收方类型。自 NU6.3 起，钱包（wallet）会将发往 Orchard 接收方的支付（payment）发送到 Ironwood pool。

## 核心说明

这是一份学习指南，不包含解码器或支付库。对于任何处理真实资金的程序，请遵循 [ZIP 316](https://zips.z.cash/zip-0316)，并使用下方链接的维护中实现。

### 为什么仅解码 Bech32m 还不够

统一地址使用 Bech32m 编写，但其中的字节经过了打乱。编码之前，ZIP 316 会对整个载荷应用一种名为 **F4Jumble** 的可逆变换。载荷的任何变化都会影响整个载荷。

这可以防范两种攻击。一种攻击中，攻击者会创建一个地址，使其开头和结尾的字符与你的地址相同。另一种攻击中，攻击者会修改你的地址，使其仍然可以解码，但丢失其中的屏蔽（shielded）接收方。F4Jumble 会大幅提高这两种攻击的成本。

只有软件执行所有解码步骤和检查，这种保护才有效。

### 第1步：解码 Bech32m 并检查网络

- 读取人类可读部分（HRP），即最后一个 `1` 之前的文本。对于 Revision 0，主网上是 `u`，测试网上是 `utest`。主网地址以 `u1` 开头。
- 验证 Bech32m 校验和。如果字符串仅作为 Bech32 校验和有效，则拒绝。
- 拒绝包含大小写混用字母的字符串。
- 取消原始 Bech32 标准的90字符限制，因为统一地址通常更长。
- 将5位值转换为8位字节。剩余位必须为0，且最多有4位。

### 第2步：逆向 F4Jumble

F4Jumble 是一种基于 BLAKE2b 哈希函数构建的4轮 Feistel 结构。

- **输入长度：**ZIP 316 接受38至4,194,368字节。Revision 0 最初将最小长度设为48字节；对于 Revision 0 地址，两种最小长度都允许。
- **拆分：**左侧部分为 `min(64, floor(length / 2))` 字节；右侧部分为其余字节。
- **哈希函数：**G 和 H 使用个性化前缀 `UA_F4Jumble_G` 和 `UA_F4Jumble_H`，后接轮数；对于 G，还要后接区块（block）计数器。
- **顺序：**编码依次执行 G(0)、H(0)、G(1)、H(1)。解码依次执行 H(1)、G(1)、H(0)、G(0)。

### 第3步：检查并移除填充

打乱之前，编码器会在末尾添加16字节：HRP 的小写 ASCII 字符，后面用零字节填充。

- 将最后16字节与根据第1步中的 HRP 计算出的预期填充进行比较。
- 如果两者不同，则拒绝该地址；如果相同，则移除填充。

### 第4步：解析条目

剩余字节是一组 `(typecode, length, content)` 条目。类型码和长度都是 compactSize 整数；对于较小的值，它们各占1字节。两者都不得超过 `0x2000000`。拒绝更大的值。

| 类型码 | 接收方 | 内容长度 |
|---|---|---|
| `0x00` | 透明（P2PKH） | 20字节 |
| `0x01` | 透明（P2SH） | 20字节 |
| `0x02` | Sapling | 43字节 |
| `0x03` | Orchard | 43字节 |

检查每个已知接收方的长度是否与表格一致。拒绝被截断的条目以及末尾多出的字节。

### 应向哪个接收方付款

发送方必须使用其支持的优先级最高的接收方类型，依次为：Orchard、Sapling，然后是透明接收方。ZIP 316 不允许用户更改此顺序，除非他们选择参与实验。

有两次网络升级（network upgrade）会影响接下来的处理方式：

- **NU6.3（2026年7月28日）。**向外部 Orchard 接收方付款时，必须将款项发送到 Ironwood pool（[ZIP 326](https://zips.z.cash/zip-0326)）。地址格式没有变化。
- **NU8（2026年12月17日）。**不能再有新价值进入 Sapling pool，因此钱包只能使用 Sapling notes 为 Sapling 输出提供资金。钱包还应停止在新的统一地址中加入 Sapling 接收方（[ZIP 219](https://zips.z.cash/zip-0219)）。

### `u1` 地址的拒绝规则

如果符合以下任意一项，则拒绝整个地址：

- **没有屏蔽接收方。**Revision 0 地址至少需要一个 Sapling 或 Orchard 接收方。无法识别的条目不计入。
- **类型码重复。**每个类型码只能出现一次。
- **顺序错误。**条目必须按类型码升序排列。
- **有两个透明接收方。**一个地址可以包含 P2PKH 或 P2SH，但不能同时包含两者。
- **内容无效。**每个已识别的接收方都必须符合其自身的编码规则。
- **结构错误。**包括填充错误、长度错误、条目被截断以及末尾多余字节。
- **包含必须理解的类型码。**在 Revision 0 地址中，不允许出现从 `0xE0` 到 `0xFC` 的条目，即使你的软件知道它们的含义也不行。

忽略其他无法识别的条目。此规则让较旧的钱包也能读取包含较新接收方类型的地址。

### 元数据条目

从 `0xC0` 到 `0xFC` 的类型码保留给元数据使用；元数据是指不属于接收方的信息。发送方绝不能选择元数据条目作为付款目标。

| 类型码 | 含义 | 地址中的处理方式 |
|---|---|---|
| `0xC0` | 生日区块高度，仅供 viewing key 使用 | 忽略 |
| `0xC1`、`0xC2` | 密钥派生数据，仅供完整 viewing key 使用 | 忽略 |
| `0xC3` 至 `0xDF` | 未分配 | 忽略 |
| `0xE0` | 地址到期区块高度 | 仅限 Revision 2：应用此规则，否则拒绝该地址 |
| `0xE1` | 地址到期时间 | 仅限 Revision 2：应用此规则，否则拒绝该地址 |
| `0xE2` | 后量子索引映射，仅供 viewing key 使用 | 地址中不允许出现 |
| `0xE3` 至 `0xFC` | 未分配 | 拒绝该地址 |

### Revision 2 的变化

Revision 2 of ZIP 316 仍是草案，因此细节可能会有变化。Revision 1 已撤回。

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| 主网前缀 | `u1` | `zu1` | `tu1` |
| 透明接收方 | 可选 | 不允许 | 允许 |
| 是否必须包含屏蔽接收方 | 是 | 实际上是 | 否 |
| 到期元数据 | 不允许 | 允许 | 允许 |

新前缀让人们可以从地址的前几个字母判断它能否接收透明资金。

NU8 还引入了由后量子（PQ）签名（signature）保护的透明输出。[ZIP 273](https://zips.z.cash/zip-0273) 也仍是草案，它为这些输出指定了临时接收方类型码 `0x04`，内容长度为33字节。生成方只能将其放入 `tu` 地址中，可以单独使用，也可以与 Orchard 接收方一起使用。对于 ZIP 48 阈值（多重签名）地址，PQ 接收方必须是唯一的接收方。

### 给开发者（developer）的建议

- **处理真实资金时，请使用维护中的库。**对于 Web 应用，可以考虑将 Rust crate `zcash_address` 编译为 WebAssembly，而不是用 JavaScript 自行编写解码器。
- **比较解码后的接收方。**两个不同的统一地址字符串可能包含相同的接收方，因此仅比较字符串可能会漏掉匹配项。
- **显示足够长的地址。**如果在屏幕上缩短统一地址，ZIP 316 要求至少显示前20个字符。
- **使用官方测试向量进行测试。**在通过这些测试向量之前，应将自己编写的解析器视为学习项目。

### 术语表

| 术语 | 含义 |
|---|---|
| Unified address (UA) | 包含一个或多个接收方的地址字符串 |
| Receiver | 使用特定协议向某人付款所需的数据 |
| Item | 统一地址中的一个条目：接收方或一段元数据 |
| Typecode | 用于标识条目类型的数字 |
| Consumer | 读取地址的软件，例如发送款项的钱包 |
| Producer | 创建地址的软件 |
| HRP | 人类可读部分，用于标识地址类型和网络的前缀 |
| Bech32m | 统一地址字符串使用的文本编码 |
| F4Jumble | 可逆的打乱步骤，用于保护统一地址免受篡改 |
| Malleability | 无需地址所有者的密钥就能将地址更改为另一个有效地址的能力 |

## 视觉化 / 类比

可以把统一地址想象成一个密封的信封，里面有几张写着标签的卡片。每张卡片都是向同一个人付款的不同方式。

要使用它，你需要打开信封（Bech32m）、将打乱的内容恢复原序（F4Jumble）、检查封口（填充），再读取卡片（接收方）。如果封口破损或有卡片重复出现，就拒绝整个信封。

## 常见错误

- **在 Bech32m 后就停止。**校验和有效并不能说明其中的接收方有效。
- **把类型码顺序当成付款顺序。**条目按类型码从低到高存储。付款优先级是单独的列表，Orchard 排在首位。
- **查找 Ironwood 接收方。**Orchard 接收方（`0x03`）涵盖两个 pool，因为接收方属于协议。
- **将 Revision 2 的规则用于 `u1` 地址。**到期元数据仅适用于带有 `zu` 和 `tu` 前缀的地址。

## 资源

- [ZIP 316：统一地址和统一查看密钥](https://zips.z.cash/zip-0316)
- [`zcash_address` crate](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) 及其[统一地址测试向量](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- [`f4jumble` crate](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) 及其[测试向量](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326：NU6.3 对钱包的影响](https://zips.z.cash/zip-0326)（草案）
- [ZIP 219：禁止向 Sapling 链价值 pool 添加新价值](https://zips.z.cash/zip-0219)（草案状态，自 NU8 起在主网上生效）
- [ZIP 273：后量子透明协议](https://zips.z.cash/zip-0273)（草案状态，自 NU8 起在主网上生效）

## 相关页面

- [统一地址](/using-zcash/unified-addresses)：面向用户的指南，不涉及编码细节。
- [Zcash 地址](/zero-to-zero-knowledge/zcash-addresses)：地址类型入门介绍。
- [可视化 Zcash 地址](/guides/visualizing-zcash-addresses)：包含不同接收方的统一地址示例。
- [查看密钥](/zcash-tech/viewing-keys)：使用 ZIP 316 编码的密钥。
- [Orchard](/zcash-tech/orchard)：`0x03` 接收方背后的协议。
- [Ironwood](/zcash-tech/ironwood)：现在接收这些款项的 pool。
- [NU8](/zcash-tech/nu8)：禁止向 Sapling 添加新价值的升级。
