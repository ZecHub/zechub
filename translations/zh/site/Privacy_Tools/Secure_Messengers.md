[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Secure_Messengers.md)

# 安全即时通讯应用

安全即时通讯应用会确保只有对话参与者才能阅读对话内容。本页介绍端到端加密[end-to-end encryption]（E2EE）能为你带来什么、它的局限在哪里，以及 4 种私密通讯方式，其中包括直接使用 Zcash 发送加密消息。

## 端到端加密的作用

使用 E2EE 时，消息会在发送方的设备上加密，并且只能在接收方的设备上解密。应用的服务提供商和任何监视网络的人都可以传递消息，却无法读取消息内容。

- **隐私[privacy]。** 只有预期的接收方能够读取内容，甚至连运营这项服务的公司也无法读取。
- **安全性。** 被截获的数据在传输过程中以及存储在服务提供商的服务器上时都无法读取，除非有人掌握了密钥。
- **控制权。** 你可以决定由谁保管你的消息、文件和密钥。

> **了解局限。** E2EE 保护的是内容，并非周围的一切。根据所用的应用，服务提供商仍可能看到谁与谁交谈、何时交谈以及交谈地点。它也无法保护已经遭到入侵的手机，或保存在未受保护备份中的消息。选择应用时，要看它能隐藏什么，而不只是看它是否标榜"加密"。

## 方案对比

| 方案 | 是否需要账号 | 适用场景 | 值得了解的信息 |
| --- | --- | --- | --- |
| Zcash 加密备忘录[memo] | 一个 Zcash 钱包[wallet] | 通过屏蔽[shielded]支付[payment]发送简短的私人 note | 每笔交易[transaction]限 512 字节，手续费[fee]较低，至少需要等待 1 个区块[block]才能送达 |
| Signal | 注册需要手机号 | 日常私人聊天和通话 | 免费；用户名让你可以不向联系人透露手机号 |
| Bison Relay | 无需账号 | 以最少的元数据进行无账号通讯 | 每条消息都需要通过 Decred Lightning Network 单独付费 |
| Session | 无需账号（不需要手机号或电子邮箱） | 以最少的元数据进行聊天，并使用洋葱路由 | 2026 年遇到资金困难；请参阅下方的 note |

## Zcash 加密备忘录

Zcash 桌面版和移动版钱包可以在发送屏蔽交易时附带加密消息。备忘录最多可达 512 字节，手续费不到 1 美分。由于屏蔽交易的检测方式以及区块的生成频率，消息可能需要 1 分钟或更久才能送达。

![Zcash Encrypted Memos](/content-images/Zcash-1177103374-7bca37eb4d.webp)

前往 [z.cash/wallets](https://z.cash/wallets) 获取钱包。

## Signal

Signal 是一款免费、易于使用且采用端到端加密的即时通讯应用。它不需要任何使用经验，是大多数想要私密聊天和通话的人都适用的默认选择。

![Signal App](/content-images/signal-app-logo-scaled-454032876-81b24a0421.webp)

[下载 Signal](https://signal.org/download/)

## Bison Relay

Bison Relay 于 2022 年推出，无需账号。每发送或接收一条消息，都需要通过 Decred Lightning Network 单独付费。它旨在取消账号、尽可能减少元数据，并让审查更难实施。

![Bison Relay](/content-images/ogimg-v1-1000556235-9390372d1e.webp)

[下载 Bison Relay](https://bisonrelay.org/download)

## Session

Session 是一款端到端加密即时通讯应用，旨在尽量减少敏感元数据。你无需手机号或电子邮箱地址[address]即可创建账号，消息会通过洋葱路由网络传输，因此没有任何中央服务器能同时看到你的 IP 地址和消息。

![Session App](/content-images/logo-black-9e799f2b06.webp)

> **状态。** 2026 年 4 月，Session Technology Foundation 表示，其受薪员工已停止工作，捐款只能维持关键服务至 2026 年 7 月 8 日，因此该应用将由志愿者维护（[It's FOSS](https://itsfoss.com/news/session-call-for-donations/)）。2026 年 10 月，该基金会发布了 Protocol v2 规范，新增前向保密和后量子加密功能，但 v2 尚未全面推出（[CyberInsider](https://cyberinsider.com/session-implements-quantum-resistant-encryption-in-protocol-v2/)）。在依赖该应用之前，请查看项目的当前状态。

[获取 Session](https://getsession.org)
