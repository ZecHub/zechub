[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# 安全即时通讯工具

安全即时通讯工具能够确保只有对话参与者才能读懂对话内容。本页将介绍端到端加密（end-to-end encryption，E2EE）能为你带来什么、它的保护范围到哪里为止，以及 4 种私密通讯方式，包括直接使用 Zcash 发送加密消息。

## 端到端加密的作用

使用 E2EE 时，消息会在发送方设备上加密，并且只有在接收方设备上才能解密。应用服务提供商和任何监视网络的人都可以传递消息，但无法读取消息内容。

- **隐私。** 只有预期的接收方才能读取内容，连运营该服务的公司也不例外。
- **安全性。** 被拦截的数据在传输过程中以及服务提供商的服务器上都无法读取，除非有人掌握密钥。
- **控制权。** 由你决定谁持有你的消息、文件和密钥。

> **了解其局限。** E2EE 保护的是内容，而非周围的一切。服务提供商仍可能看到谁与谁交谈、何时交谈以及交谈地点，具体取决于应用。它也无法保护已经遭到入侵的手机，或保存在未受保护备份中的消息。选择应用时，应根据它能隐藏什么，而不仅仅看它是否标榜"加密"。

## 选项对比

| 选项 | 是否需要账户 | 适用场景 | 值得了解的信息 |
| --- | --- | --- | --- |
| Zcash 加密备忘录 | 一个 Zcash 钱包 | 随屏蔽支付发送简短的私密 note | 每笔交易最多 512 字节，手续费较低，至少需要等待 1 个区块才能送达 |
| Signal | 注册需要电话号码 | 日常私密聊天和通话 | 免费；用户名让你无需向联系人透露电话号码 |
| Bison Relay | 无 | 几乎不留元数据的无账户通讯 | 每条消息都通过 Decred Lightning Network 单独付费 |
| Session | 无（无需电话或电子邮件） | 几乎不留元数据并使用洋葱路由的聊天 | 2026 年资金遇到困难；见下方说明 |

## Zcash 加密备忘录

Zcash 桌面端和移动端钱包可以在发送屏蔽交易时附带加密消息。备忘录最长可达 512 字节，手续费不到 1 美分。由于屏蔽交易的检测方式以及区块的生成频率，消息可能需要 1 分钟或更久才能送达。

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

在 [z.cash/wallets](https://z.cash/wallets) 获取钱包。

## Signal

Signal 是一款免费、易用且采用端到端加密的即时通讯工具。无需任何使用经验，对于大多数想要私密聊天和通话的人来说，它都是不错的默认选择。

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[下载 Signal](https://signal.org/download/)

## Bison Relay

Bison Relay 于 2022 年推出，无需账户。每条发送和接收的消息都通过 Decred Lightning Network 单独付费。它旨在取消账户、尽量减少元数据，并提高审查的难度。

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[下载 Bison Relay](https://bisonrelay.org/download)

## Session

Session 是一款端到端加密的即时通讯工具，旨在尽量减少敏感元数据。你无需电话号码或电子邮件地址即可创建账户，消息会通过洋葱路由网络传输，因此没有任何中央服务器会同时看到你的 IP 地址和消息内容。

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **状态。** 2026 年 4 月，Session Technology Foundation 表示其受薪员工已停止工作，捐款仅能支撑关键服务至 2026 年 7 月 8 日，应用将由志愿者维护（[It's FOSS](https://itsfoss.com/news/session-call-for-donations/)）。2026 年 10 月，该基金会发布了 Protocol v2 规范，新增前向保密和后量子加密功能，但 v2 尚未完全推出（[CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)）。依赖它之前，请先查看项目的当前状态。

[获取 Session](https://getsession.org)
