[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol 是一个构建在 Secret Network 之上、保护隐私（privacy）的 DeFi 生态。它提供治理（governance）与金库（treasury）代币（token）、专注隐私的稳定币（stablecoin）、借贷与兑换（swap），余额和交易（transaction）均保持加密（encryption）状态。

> **状态：正在逐步关停。** 2026 年 6 月，Shade 团队宣布该协议进入维护模式：ShadeX、SILK 铸造、bond、数据分析和 SHD 质押（staking）正在逐步关停，团队将重心转向 Feather，一个独立的借贷产品（[The Road to Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)）。SHD 持有者可以销毁自己的代币来登记未来的 Feather 分配额度，但不保证具体数量；该窗口后来被提前，并已关闭（[CryptoSlate，2026 年 8 月 21 日](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)）。另外，SCRT Labs 表示将于 2026 年 9 月 1 日终止其对 Secret L1 的自身开发。本页面作为对 Shade 昔日面貌的记录而保留。请勿将其当作活跃隐私工具的指南使用。

## Shade 曾经是什么

Shade 运行在 Secret Network 之上，后者是一个基于 Cosmos 的 layer 1，具备**加密智能合约（smart contract）**。合约的输入、输出和状态均被加密，因此数据不会出现在公开账本上。开发者（developer）可以在 Secret 上构建使用加密数据的应用，并借助跨链（cross-chain）消息传递在其他 blockchain 上构建。

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

它还使用了两个标准的 Cosmos 组件：

- **Cosmos SDK**，一个用于构建可互操作 blockchain 的模块化框架。
- **Tendermint Core**，提供具备快速最终性的拜占庭容错（BFT）共识（consensus）。

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

这些结合在一起，使 Shade 能够提供加密交易、私有资产管理和选择性披露（selective disclosure），同时依然是更广泛的 Cosmos 生态的一部分。

## 两种代币

| 代币 | 作用 |
| --- | --- |
| **Shade (SHD)** | 金库、治理和收益共享代币。用于质押、治理提案、流动性提供和 bond。 |
| **Silk (SILK)** | 一种专注隐私的稳定币。它并非追踪单一货币，而是锚定一个加权篮子（美元、加元、欧元、日元，外加黄金和比特币），以避免依赖单一锚定。 |

两者都使用 **viewing key**，因此除非持有者选择分享，否则余额是隐藏的。

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 它提供了什么

- **隐私。** 加密的输入、输出和状态使余额与交易历史不会出现在公开账本上。
- **稳定的价值。** Silk 旨在不依赖美元而保持自身价值，采用的是 Silk 货币篮子。团队认为黄金和比特币比传统货币更能保值。
- **去中心化（decentralized）治理。** 代币持有者可以提出变更建议，并就协议的发展方向投票。
- **互操作性。** 身处 Cosmos 生态使 Shade 能够与其他链（chain）交互，同时让这些转账保持机密。

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## 它为何出现在这里

Shade 是与 Zcash 不同的独立项目。它与其他隐私工具（tools）列在一起，是因为它把类似的理念——加密状态和选择性披露——应用到了 DeFi。如果你今天在寻找私下兑换或持有价值的方式，请在使用任何项目之前先查看其当前状态，并优先选择你能验证的工具。

## 链接

- [Shade Protocol 网站](https://shadeprotocol.io/)
- [The Road to Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [什么是 Shade Protocol？（Medium）](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari 个人主页](https://messari.io/project/shade/profile)
