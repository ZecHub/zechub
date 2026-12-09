[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol 是一个构建于 Secret Network 之上的隐私保护型 DeFi 生态系统。它提供治理和金库代币、注重隐私的稳定币、借贷和兑换服务，并对余额和交易进行加密。

> **状态：逐步停止运营。** 2026 年 6 月，Shade 团队宣布该协议进入维护模式：ShadeX、SILK 铸造、bond、分析服务和 SHD 质押正在逐步停止，团队将专注于 Feather，这是一款独立的借贷产品（[通往 Feather 之路](https://forum.shadeprotocol.io/t/the-road-to-feather/593)）。SHD 持有者可以销毁其代币，以登记获得未来 Feather 分配的资格，但分配数量不作保证；之后登记窗口提前开放并已关闭（[CryptoSlate，2026 年 8 月 21 日](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)）。另外，SCRT Labs 表示将于 2026 年 9 月 1 日结束其自身对 Secret L1 的开发。本页面留存作为Shade昔日情况的记录。请勿将其用作了解现行隐私工具的指南。

## Shade是什么

Shade运行于 Secret Network，这是一个基于Cosmos的 layer 1，具备**加密智能合约**。合约输入、输出和状态均经过加密，因此数据不会出现在公开账本上。开发者可以在 Secret 上利用加密数据构建应用，并通过跨链消息传递在其他 blockchain 上构建应用。

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

它还使用了两种标准的Cosmos组件：

- **Cosmos SDK**，一个用于构建可互操作 blockchain 的模块化框架。
- **Tendermint Core**，提供拜占庭容错（BFT）共识和快速最终确定性。

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

这些组件共同使Shade能够提供加密交易、私密资产管理和选择性披露，同时融入更广泛的Cosmos生态系统。

## 两种代币

| 代币 | 作用 |
| --- | --- |
| **Shade (SHD)** | 金库、治理和收益共享代币。用于质押、治理提案、提供流动性和 bond。 |
| **Silk (SILK)** | 一种注重隐私的稳定币。它并不追踪单一货币，而是锚定于加权货币篮子（美元、加元、欧元、日元，以及黄金和 Bitcoin），以避免依赖单一锚定对象。 |

两者都使用**viewing key**，因此除非所有者选择分享，否则余额均处于隐藏状态。

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 它提供的功能

- **隐私。** 加密的输入、输出和状态使余额及交易历史不会出现在公开账本上。
- **价值稳定。** Silk旨在不依赖美元来维持价值，而是采用Silk货币篮子。团队认为，黄金和 Bitcoin 比传统货币更能保值。
- **去中心化治理。** 代币持有者可以提出变更并对协议的发展方向进行投票。
- **互操作性。** 身处Cosmos生态系统，使Shade能够与其他链交互，同时确保这些转账保密。

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## 此处列出它的原因

Shade是一个独立于Zcash的项目。它与其他隐私工具一同列出，是因为它将类似的理念——加密状态和选择性披露——应用于 DeFi。如果你正在寻找如今能够私密兑换或持有价值的方式，请在使用前确认任何项目的当前状态，并优先选择可验证的工具。

## 链接

- [Shade Protocol 网站](https://shadeprotocol.io/)
- [通往 Feather 之路](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [什么是Shade Protocol？（Medium）](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari简介](https://messari.io/project/shade/profile)
