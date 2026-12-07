[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# 安全即时通讯工具

## 简而言之

* 端到端加密（End-to-end encryption，E2EE）意味着只有发送方和接收方能读取消息。应用提供商无法读取。
* E2EE 保护隐私，让数据在传输和存储期间保持安全，并让用户掌控自己的信息。
* 本页介绍 Zcash 加密备忘录、Signal、BisonRelay 和 Session。它们隐藏的元数据各不相同。
* Signal 和 iMessage 已加入后量子密钥交换，以抵御"现在收集，以后解密"攻击。
* Zcash 备忘录通过屏蔽支付传输：每个屏蔽输出最多可容纳 512 字节；交易确认且接收方钱包完成同步后，备忘录才会送达。

## 核心说明

### 端到端加密

在安全即时通讯工具中，端到端加密是一种保护对话安全的方法。消息从一台设备传到另一台设备时，任何人都无法读取符合条件的消息，其中包括你用来发送消息的通讯应用，以及第三方。此外，许多具有开创性且知名的消息服务提供商，例如 Facebook、WhatsApp 和 Zoom，已经在使用端到端加密技术。

### 为什么需要 E2EE？

端到端加密技术能带来诸多益处，在金融、通讯和医疗等需要数据安全的领域尤为重要。它能帮助组织顺利遵守数据隐私与安全法规以及相关法律。

**数据隐私**：端到端加密意味着只有消息或数据的预期接收方才能访问并解密。也就是说，即使是 Facebook 和 WhatsApp 这样的消息服务提供商，也无法读取内容。这种强有力的数据隐私保护对不希望敏感信息泄露的用户和组织十分重要；这些信息可能是金融交易、业务通讯，或需要防止未经授权访问的私人聊天内容。

**数据安全**：这项技术能有效保护数据，避免数据在传输或存储期间遭遇潜在泄露。
数据经由服务器或互联网传输时，会面临多种因素，使其容易被黑客等未授权用户拦截。采用端到端加密技术后，传输中的数据即使遭到拦截，只要发送方和接收方之外的人没有加密密钥，就仍然无法读取。这有助于降低数据泄露风险，同时确保个人和组织的通讯安全。

**信任与用户控制权**：端到端加密让个人和组织能够放心地自由通讯，因为他们知道自己的消息、文件和其他敏感信息不会遭到未授权访问。这项技术也有助于保护个人和组织免受政府干预和监控。

### 后量子保护

足够强大的量子计算机可能破解如今大多数即时通讯工具使用的密钥交换。攻击者可以现在保存加密消息，等待量子计算机出现的那一天。这种风险称为"现在收集，以后解密"。

即时通讯团队已经开始在经典加密方法之上加入后量子密码技术。Signal 在 2023 加入了 [PQXDH](https://signal.org/blog/pqxdh/) 握手协议。2025 年 10 月，它又加入了 [稀疏后量子棘轮（SPQR）](https://signal.org/blog/spqr/)，与现有的双棘轮并行运行。二者共同组成三棘轮，因此即使其中一层被破解，消息仍能受到保护。Apple 在 iOS 17.4 中为 iMessage 加入了 [PQ3](https://security.apple.com/blog/imessage-pq3/)。

Zcash 备忘录也面临同样的问题。屏蔽 note 密文会公开在链上。知道接收地址的人也可以现在保存这些密文，之后再尝试解密。[Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum) 介绍了当前受到保护的内容，以及正在推进的工作。

### 一些热门的安全即时通讯工具

**Zcash 加密备忘录**

Zcash 支持屏蔽备忘录的钱包允许用户在屏蔽支付中附加加密消息。每个屏蔽输出都有自己的 512 字节备忘录字段；这不是整笔交易共用的 512 字节额度。有关文本格式和钱包支持，请参阅 [备忘录](/using-zcash/memos)。交易手续费以 ZEC 支付，而 [ZIP 317](https://zips.z.cash/zip-0317) 定义了根据交易复杂度计算的常规手续费。美元成本也会随 ZEC 汇率变化，因此无法保证手续费低于 1 美分。发送前请查看钱包给出的手续费报价。消息送达取决于交易传播、确认策略以及接收方钱包同步；这不是即时聊天。

试用：https://z.cash/wallets 

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

**Signal 应用**

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

Signal 私密即时通讯工具是一款安全的消息应用，能最大限度地保护数据隐私。Signal 私密即时通讯应用免费且易于使用，用户无需任何使用经验。Signal 应用采用端到端加密技术，确保通讯完全私密。任何想要安全发送私人消息的人都可以考虑使用 Signal 私密即时通讯应用，因为它能大幅减少网络安全漏洞和数据足迹。

试用：[https://signal.org/download/](https://signal.org/download/)

**BisonRelay**

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

Bison Relay 应用于 2022 首次亮相。Bison Relay 不依赖用户账号——简直令人难以置信！在这里，每条发送和接收的消息都通过 Decred Lightning Network 单独付费。这款应用的唯一目的，是彻底消除账号需求，同时尽量减少元数据。另一方面，Bison Relay 也阻止了传统的审查方式。

试用：[https://bisonrelay.org/download](https://bisonrelay.org/download)

**Session 应用**

![Session App](/content-images/logo-black-9e799f2b06.webp)

如果你还不知道 Session 应用是什么，也别担心！简单来说：Session 是众多端到端加密即时通讯工具之一。这款应用旨在尽量减少敏感元数据。Session 应用面向追求绝对隐私、希望摆脱任何形式监控的人士。用户无需电话号码或电子邮件地址即可在 Session 应用中创建账号，这意味着它完全匿名。用户可以通过其网络安全地发送消息，不留下任何痕迹，因此没有信息会泄露。

试用：[https://getsession.org](https://getsession.org)

### 总结

端到端加密十分重要，因为它能提供强有力的隐私保护、从根本上增强数据安全，并让用户在信息经由网络和设备传输时始终掌控自己的信息，从而应对数字时代的关键问题。

## 视觉类比

普通即时通讯工具就像明信片。沿途的每个邮局都能读到内容。端到端加密即时通讯工具就像一只上锁的盒子，只有接收方持有钥匙。邮局负责运送盒子，却无法将它打开。

后量子保护就像再加一道新型锁。窃贼必须破解两道锁才能打开盒子。

Zcash 备忘录就像放在屏蔽支付这只上锁盒子里的 note。

## 常见错误

- **把 E2EE 当作完全匿名。** E2EE 会隐藏消息内容。根据应用的不同，谁和谁在何时交谈等元数据仍可能可见。Session 和 BisonRelay 致力于减少这类信息。
- **把 Zcash 备忘录当作即时聊天。** 备忘录要等交易传播并确认、且接收方钱包完成同步后才会送达。
- **认为每笔交易只有一条备忘录。** 每个屏蔽输出都有自己的 512 字节备忘录字段。
- **期待透明支付附带备忘录。** 备忘录随屏蔽输出传输。请发送到屏蔽地址或统一地址。
- **把"后量子"理解为"已经完成"。** Signal 的后量子层保护消息密钥。链上的 Zcash 屏蔽密文目前还不具备后量子保护。请参阅 [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)。

## 相关页面

- [备忘录](/using-zcash/memos)：Zcash 备忘录的文本格式和钱包支持。
- [Is Zcash Post-Quantum?](/zcash-tech/is-zcash-post-quantum)：Zcash 当前如何抵御量子攻击。
- [后量子安全](/zcash-tech/post-quantum-security)：量子风险的原理，以及 Zcash 如何为此做好准备。
- [PGP 加密](/privacy-tools/pgp-encryption)：使用你自己的密钥加密电子邮件。
- [Tor 和 I2P](/privacy-tools/tor-and-i2p)：隐藏你的 IP 地址和网络元数据。
- [网页浏览器](/privacy-tools/web-browsers)：注重隐私的浏览器和后量子 HTTPS。
