# Zero to Zero Knowledge：哈希函数

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

本系列介绍隐私保护协议背后的基础构件。第 1 部分介绍哈希函数，这是一种密码学的基本工具，blockchain 用它来链接区块、对数据进行 commitment 并派生密钥。本系列后续页面会用到这里介绍的性质。

## 哈希函数的作用

哈希函数接收任意长度的输入，并生成固定长度的输出。

| 术语 | 含义 |
|---|---|
| 消息 | 要进行哈希运算的输入 |
| 哈希函数 | 处理输入的算法 |
| 哈希值（摘要） | 固定长度的输出 |

只要更改输入中的一个字符，输出就会完全改变。你可以使用 [在线哈希工具](https://cryptii.com/pipes/hash-function)试一试：输入任意文本，然后比较不同算法的输出。

## 加密哈希函数的性质

| 性质 | 含义 |
|---|---|
| 确定性 | 相同的输入始终产生相同的输出 |
| 原像抗性（单向） | 给定一个哈希值，找到能生成它的输入在计算上不可行 |
| 第二原像抗性 | 给定一个输入，找到另一个具有相同哈希值的输入在计算上不可行 |
| 抗碰撞性 | 找到任意两个具有相同哈希值的不同输入在计算上不可行 |

现实中的哈希函数会依据这些性质进行评估。如果某个函数在实践中失去了其中任何一项性质，就不应将其用于安全场景。

## 常见哈希函数

| 函数 | 说明 |
|---|---|
| SHA-256（SHA-2 系列） | Bitcoin 使用；应用广泛 |
| SHA-3（Keccak） | 最新的 NIST 标准，其构造方式与 SHA-2 不同 |
| BLAKE2b | 快速且安全。例如，Zcash 会使用它来进行 [ZIP 32](https://zips.z.cash/zip-0032) 密钥派生和 [ZIP 244](https://zips.z.cash/zip-0244) 交易标识符生成。参见 [blake2.net](https://www.blake2.net) |
| MD5 | **已破解。** 已出现实际可行的碰撞，因此不得用于安全场景。它仅作为快速的非安全校验和而保留下来 |

## 哈希函数的用途

### 完整性校验

校验和可以帮助你确认文件是否遭到篡改或损坏。下载钱包软件时，将公布的哈希值与你文件的哈希值进行比较，即可查看两者是否匹配。

### Merkle树

Merkle（哈希）树会为每个叶节点标记对应数据区块的哈希值，并为每个分支标记其子节点的哈希值。根节点是对所有数据的简短 commitment：通过一条简短的哈希路径，即可证明任意叶节点属于该树。Merkle树让网络上的对等节点能够检查所接收的数据是否遭到篡改。

### Zcash note commitment 树

屏蔽池会将 note commitment 保存在 Merkle 树中。花费者通过零知识证明证明自己的 note 是树中的一个叶节点，同时不透露具体是哪一个。该树由经过专门设计、可在证明中低成本校验的哈希构建而成：Sapling 中的 Pedersen 哈希，以及 Orchard 中的 Sinsemilla。隐私来自 commitment 和证明；该树则是用来验证证明的依据。

### 区块哈希

在 Bitcoin 式的链中，每个区块头都包含前一个区块的哈希、该区块交易的 Merkle 根、时间戳、难度目标和一个 nonce。区块头使用双重 SHA-256 进行哈希运算。更改任何较早的区块都会改变其后所有区块的哈希值，这正是链在实践中不可篡改的原因。

### 工作量证明：Equihash

Zcash 挖矿使用 Equihash，这是一种基于广义生日问题、内存困难的工作量证明算法。参见 [Equihash](/zcash-tech/equihash)，了解这个谜题的工作原理以及 Zcash 如何使用它。另请参见 [Equihash：基于广义生日问题的非对称工作量证明](https://eprint.iacr.org/2015/946)。

## 延伸阅读

- [哈希函数（Wikipedia）](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
