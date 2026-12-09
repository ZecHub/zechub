<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Creators_and_Tips.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 创作者工具 [Tools for Creators]

有 2 款社区工具可让创作者通过 ZEC 收款，同时不暴露收入。Zcash.me 会发布包含你地址 [address] 的个人资料，TIPZ 则让粉丝用其他加密货币打赏，而你收到的是屏蔽 [shielded] ZEC。这两个项目都由第三方开发，因此在发送资金前请自行核实网站。

## 一览

| | Zcash.me | TIPZ |
|---|---|---|
| **简介** | 已验证的 Zcash 个人资料目录 | 私密打赏链接 |
| **网站** | [zcash.me](https://zcash.me/) | [tipz.cash](https://tipz.cash/) |
| **X 账号** | [@zcashme](https://x.com/zcashme) | [@tipz_cash](https://x.com/tipz_cash) |
| **你的链接** | `zcash.me/[username]` | `tipz.cash/@[username]` |
| **谁付款** | 发送方使用自己的钱包 [wallet] 并发送 ZEC | 粉丝使用 ETH、USDC、USDT 或 SOL 付款，兑换为 ZEC |
| **平台手续费 [fee]** | 未注明 | 平台手续费为 0% |

## Zcash.me

Zcash.me 是一个个人资料目录，也就是"专为 Zcash 打造的 Linktree"。每个个人资料都显示名称、简短简介、社交媒体链接以及可复制的统一地址；已确认的账号还会显示已验证徽章。

### 创建个人资料

1. 打开 [zcash.me](https://zcash.me/) 并选择 **Join**。
2. 选择用户名，并添加简介和头像。
3. 粘贴你的统一地址（`u1...`）。请使用屏蔽接收方，以确保支付隐私。
4. 关联你的 X 账号和其他个人资料，以获得已验证徽章。
5. 分享你的链接：`zcash.me/[yourusername]`。

## TIPZ

TIPZ 是一种面向创作者的私密打赏协议。粉丝打开你的链接，选择金额，并可选择添加加密 note。粉丝可以使用 ETH、USDC、USDT 或 SOL 付款；支付会经过路由和兑换，让你收到屏蔽 ZEC。

| 粉丝使用的币种 | 网络 |
|---|---|
| ETH | Ethereum |
| USDC、USDT | 多条链 [chain] |
| SOL | Solana |
| ZEC | 直接使用 Zcash |

该项目宣传的功能：

- **不收取平台手续费**，且打赏采用非托管 [non-custodial] 方式，资金会进入你自己的钱包。
- **屏蔽交付**，因此你的余额和收入不会显示在链上 [on-chain]。
- 随打赏一同发送的**私密 note**。
- **无需 KYC**，也没有可能被暂停的账号。

据网站介绍，兑换按市场汇率进行，结算需要几分钟。粉丝仍可能需要支付网络和桥 [bridge] 的费用。

## 打赏如何流转

咖啡馆柜台上的打赏罐是玻璃做的：每个人都能看到谁投进了一枚硬币，也能看到罐子有多满。屏蔽地址则像一个带投递口的上锁邮箱。粉丝投进一枚硬币和一条 note，只有邮箱主人才能打开它。TIPZ 会在门口增加一个货币交易所 [exchange]，这样粉丝可以带着 ETH 或 SOL 前来，而最终进入邮箱的是 ZEC。

```
Fan (ETH / USDC / USDT / SOL)  ->  TIPZ routing and conversion  ->  Your shielded ZEC address
```

## 相关页面

- [统一地址](/using-zcash/unified-addresses)：这两个工具都会要求你提供的 `u1...` 地址。
- [钱包](/using-zcash/wallets)：选择一个钱包来接收屏蔽打赏。
- [备注](/using-zcash/memos)：了解私密 note 如何随屏蔽支付一同发送。
- [支付请求 URI](/using-zcash/payment-request-uris)：一种要求支付指定金额的 `zcash:` 链接或二维码。
- [支付处理器](/using-zcash/payment-processors)：用于销售商品和服务以换取 ZEC 的工具。
