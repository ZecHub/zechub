# Zero to Zero Knowledge：哈希函数

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

本系列介绍隐私保护协议背后的构建模块。第 1 部分介绍哈希函数，它是密码学中的基础工具，blockchain 使用它来连接区块、为数据生成 commitment 并推导密钥。本系列后续页面会用到这里介绍的属性。

## 哈希函数的作用

哈希函数接收任意长度的输入，并生成固定长度的输出。

| 术语 | 含义 |
|---|---|
| 消息 | 要进行哈希运算的输入 |
| 哈希函数 | 处理输入的算法 |
| 哈希值（摘要） | 固定长度的输出 |

输入中的一个字符发生变化，输出就会完全不同。你可以使用[在线哈希工具](https://cryptii.com/pipes/hash-function)试试看：输入任意文本，然后比较不同算法的输出。

## 密码学哈希函数的属性

| 属性 | 含义 |
|---|---|
| 确定性 | 相同的输入总会得到相同的输出 |
| 抗原像（单向） | 给定一个哈希值，几乎不可能找到能生成该哈希值的输入 |
| 抗第二原像 | 给定一个输入，几乎不可能找到另一个哈希值相同的输入 |
| 抗碰撞 | 几乎不可能找到任意两个哈希值相同的不同输入 |

实际应用中，人们会依据这些属性评估哈希函数。如果某个函数在实践中不再具备其中一项属性，就不应将其用于安全用途。

## 常见哈希函数

| 函数 | 说明 |
|---|---|
| SHA-256（SHA-2 系列） | Bitcoin 使用；应用广泛 |
| SHA-3（Keccak） | 最新的 NIST 标准，其构造方式与 SHA-2 不同 |
| BLAKE2b | 快速且安全。例如，Zcash会使用它来进行[ZIP 32](https://zips.z.cash/zip-0032)密钥推导，以及生成[ZIP 244](https://zips.z.cash/zip-0244)交易标识符。参见[blake2.net](https://www.blake2.net) |
| MD5 | **已破解。** 已存在实际可行的碰撞，因此不得将其用于安全用途。它仅作为快速的非安全校验和继续使用 |

## 哈希函数的用途

### 完整性检查

校验和可以帮助你确认文件是否被篡改或损坏。下载钱包软件时，将公布的哈希值与你的文件哈希值进行比较，即可确认二者是否匹配。

### Merkle树

Merkle（哈希）树会为每个叶节点标记其数据区块的哈希值，并为每个分支标记其子节点的哈希值。根是对所有数据的简短 commitment：通过一条简短的哈希路径，即可证明任意叶节点属于该树。Merkle树让网络中的节点能够检查收到的数据是否未经篡改。

### Zcash note commitment 树

屏蔽池会将其 note commitment 保存在Merkle树中。花费者通过零知识证明证明自己的 note 是树中的一个叶节点，但不会透露具体是哪一个。该树由专为降低证明内部检查成本而设计的哈希构建：Pedersen中的哈希和Sapling，以及Orchard中的 Sinsemilla。隐私来自 commitment 和证明；这棵树则是验证证明的依据。

### 区块哈希

在 Bitcoin 风格的链中，每个区块头都包含前一个区块的哈希值、该区块交易的Merkle根、时间戳、难度目标和 nonce。区块头使用双重 SHA-256 进行哈希运算。修改任何较早的区块都会改变其后所有区块的哈希值，这正是链在实践中不可篡改的原因。

### 工作量证明：Equihash

Zcash挖矿使用Equihash，这是一种基于广义生日问题构建的内存困难型工作量证明算法。参见[Equihash：基于广义生日问题的非对称工作量证明](https://eprint.iacr.org/2015/946)。

## 延伸阅读

- [哈希函数（Wikipedia）](https://en.wikipedia.org/wiki/Hash_function)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
