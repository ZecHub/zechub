# Zero to Zero Knowledge：可信执行环境 [Trusted Execution Environments (TEEs)]

**系列：** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

可信执行环境（TEE）是处理器中的一个受保护区域，代码可以在其中处理数据，而机器的其他部分（包括机器所有者和操作系统）都无法读取这些数据。一些 blockchain 使用 TEE 来实现隐私。Zcash 则不使用 TEE，而是依赖零知识证明。本页介绍 TEE 的工作原理、blockchain 对它们的应用，以及其中的权衡。

## 为什么 blockchain 会与 TEE 搭配使用

这两种技术的优势正好相反：

| | Blockchain | TEE |
|---|---|---|
| 可用性和状态持久性 | 是 | 否：enclave 不保存自身状态 |
| 对整个状态进行公开验证 | 是 | 否 |
| 私密的密集计算 | 有限 | 是 |

将两者结合起来的设计，可以在 enclave 内执行私密计算，同时由链保存状态和公开记录。

## TEE 的工作原理

- **Enclave。** Enclave 内的代码和数据会在内存中加密，且只有在处理器内部才会解密。
- **远程证明 [remote attestation]。** Enclave 可以向远程方证明自己是真实的安全硬件、正在运行预期的应用程序，并且未遭篡改。远程证明依赖硬件持有的私钥，这些密钥无法从外部读取。
- **数据封存 [data sealing]。** 由于 enclave 没有持久性存储，它会先使用由 CPU 派生的密钥加密数据，再将数据存储在外部。只有同一系统才能解封这些数据。

## blockchain 中的示例

**Secret Network** 是一条基于 Cosmos SDK 的链，其验证者在 Intel SGX enclave 中运行。交易在 enclave 内处理，数据也只有在那里才会解密，因此合约可以处理加密的输入、输出和状态。每个验证者的 TEE 内都保存着一个共识加密种子，合约则使用唯一的加密密钥。

**Oasis Network** 通过其 Sapphire ParaTime 提供机密智能合约。加密数据与合约一同进入 TEE，在其中解密并处理，随后在离开前重新加密。

## TEE 与验证者密钥

权益证明验证者必须对签名密钥保密、保持在线，并避免对相互冲突的消息签名，否则可能遭到削减质押。TEE 可以在不以明文形式暴露这些密钥的情况下持有并使用它们，这也是 TEE 会出现在权益证明设计中的原因之一。

## 局限性和风险

依赖 TEE 的隐私取决于对芯片供应商和硬件的信任。这种信任曾受到考验：

- **侧信道和物理攻击。** 研究人员曾多次从 TEE 中提取秘密。2025 年 10 月，*TEE.Fail* 攻击表明，攻击者只要拥有物理访问权限，并将定制设备放置在处理器和 DDR5 内存之间，就能从 Intel SGX 和 TDX 以及 AMD SEV-SNP 中提取密钥。提取出的证明密钥可能使攻击者冒充真实的安全硬件。请参阅 [The Hacker News 报道](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)。
- **供应商立场。** Intel 和 AMD 表示，物理攻击不在这些产品的防护范围内。研究人员报告称，没有证据表明此类攻击已在现实环境中发生。
- **这意味着什么。** TEE 最能防御远程攻击者。拥有机器物理访问权限的节点运营者则属于另一种威胁模型。

## 与 Zcash 的比较

| | 基于 TEE 的隐私 | Zcash 屏蔽池 |
|---|---|---|
| 隐私的来源 | 硬件隔离 | 零知识证明 |
| 必须信任什么 | 芯片供应商、证明机制以及节点的物理安全性 | 密码学和协议实现 |
| 验证者可见的数据 | 在 enclave 内解密 | 不可获取：验证者只检查证明 |
| 硬件遭到破解时 | 数据可能暴露 | 不适用 |

在 Zcash 中，屏蔽交易会被广播并公开验证，且证明不会泄露有效性以外的任何信息。Zcash 屏蔽资产遵循相同的模式。

## Zcash 与权益证明

Zcash 关于权益证明的研究催生了 [Crosslink](/zcash-tech/crosslink-protocol)，这是一种拟议中的混合协议，旨在为 Zcash 的工作量证明链增加一层权益证明最终性机制。有关该设计及其状态，请参阅该页面。

## 延伸阅读

- [Crosslink 协议](/zcash-tech/crosslink-protocol)
- [The Hacker News：TEE.Fail 侧信道攻击](https://thehackernews.com/2025/10/new-teefail-side-channel-attack.html)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)：完整系列
