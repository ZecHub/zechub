# Zingo Labs

**Zingo Labs** 是一个开源团队，致力于为钱包和基础设施构建Zcash软件。该团队开发了适用于移动端和桌面端的 **Zingo** 钱包、**Zingolib** 钱包库，以及 **Zaino**——一种索引器，可从 Zebra 节点为钱包和区块浏览器提供服务。

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## 概览

| | |
|---|---|
| **产品** | Zingo 钱包（移动端和桌面端）、Zingolib、Zaino、zingo-cli |
| **其他项目** | Z3 stack 工作、ZeWIF、ZExCavator、Chasqui、zcash-local-net |
| **资金来源** | Zcash Community Grants 和其他生态系统资金 |
| **合作方** | Zcash Foundation、Shielded Labs、Blockchain Commons、Nym |

## Zingo 钱包

Zingo 是一款适用于 Android、iOS 和桌面端的 Zcash 钱包。它基于 Zingolib 构建，提供地址簿、屏蔽备忘录和多种语言。可从 [zingolabs.org](https://zingolabs.org/) 下载。

- **Ironwood。** Zingo 在 2026 年 7 月 28 日网络升级激活时加入了 Ironwood 支持。你发送的资金会进入 Ironwood，找零则会留在 Orchard。iOS 版本因 Apple 审核而延迟发布。Zingo 表示，该版本尚未包含 Nym mixnet 隐私功能。
- **Zingo 3.0（10 月 31 日）。** 移动应用新增了对 NU7 的支持，并加入兑换选项卡，提供报价、存款、实时跟踪和历史记录，并与 SwapKit Explorer 相连。主屏幕也经过重新设计。

如需了解它与其他钱包的比较，请参阅[钱包列表](/wallets)。请务必从官方网站或应用商店页面下载应用，并在更新前阅读发行说明。

## Zingolib 和 zingo-cli

**Zingolib** 是 Zingo 背后的 Rust 库。它向其他应用提供钱包功能；**zingo-cli** 则是一款命令行轻钱包，可连接到 Zaino 等索引器。请参阅[Zingolib和Zaino教程](/guides/zingolib-and-zaino-tutorial)。

## Zaino

**Zaino** 是用于 Zcash blockchain 的 Rust 索引器。它从 [Zebra](/zcash-tech/zebra-full-node) 验证器读取链数据，并为钱包、浏览器和其他客户端提供服务，涵盖已最终确定的链和内存池。它是[Z3 stack](/zcash-tech/z3-stack)的一部分，也是替代 lightwalletd 的方案，因为 zcashd 已于 2026 年 7 月 18 日停止支持。请参阅[Zaino](/zcash-tech/zaino)。

Zaino 的资金来自 Zcash Community Grants。一项为期 1 年的维护拨款于 2026 年 5 月提出，但在 2026 年 6 月被推迟，直到 Zaino 准备好投入生产使用。请查看该项目的发行说明，了解当前状态。

## 其他项目

| 项目 | 简介 |
|---|---|
| Z3 | 用 Zebra、Zaino 和 Zallet 替代 zcashd 的工作。Zingo 团队表示，他们将大部分 Rust 开发时间投入其中 |
| ZeWIF | 一种钱包互操作格式，与 Blockchain Commons 合作开发 |
| ZExCavator | 一个旧钱包文件恢复项目，由 James Katz 与 Zcash Brasil 社区共同发起。目前仍在开发中。如需恢复资金，请参阅[恢复资金](/using-zcash/recovering-funds) |
| Chasqui | 一个汇总并完善 Zcash 统计数据的项目 |
| zcash-local-net | 用于启动和管理 Zcash 节点、索引器和轻客户端的工具，可用于集成测试 |

## 罗马 Hackfest

一笔于 2026 年 2 月批准的 Zcash Community Grants 拨款，用于资助 5 月在罗马举办的为期 2 周的 Zingo Labs Hackfest。据后续博文介绍，参与者将 Nym mixnet 集成到 Zingolib 中，使基于 Zingolib 的钱包能够通过 Nym 向网络发送交易；他们还参加了 Zcash Dev Summit、ZKProof 和 Eurocrypt。

## 相关页面

- [Zaino](/zcash-tech/zaino)：详细介绍该索引器
- [Z3 stack](/zcash-tech/z3-stack)：Zebra、Zaino 和 Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation)：负责维护 Zebra，并与 Zingo Labs 合作开发 Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants)：为 Zingo Labs 项目提供资金
- [恢复资金](/using-zcash/recovering-funds)：用于旧钱包的工具

## 来源

- [Ironwood，发表于 Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833)，Zcash Community Forum，2026 年 7 月 28 日
- [Zingo 3.0.0 版本发布](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324)，GitHub
- [Zingo Labs：Zcash由所有人打造，服务所有人](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698)，Zcash Community Forum
- [Zingo Labs Hackfest、拨款提案](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602)和[Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849)，Zcash Community Forum
