# MetaMask Zcash Snap 集成指南

在 MetaMask 中使用私密的、屏蔽的 ZEC。由 ChainSafe 构建、经 Hacken 审计并列入官方 MetaMask Snaps Directory 的 Zcash Snap，可将 Zcash 账户添加到现有钱包中。你无需安装单独的 Zcash 软件。

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="如何在 Metamask 中使用 ZEC"></iframe>
</div>

## 开始之前

- **桌面端的 MetaMask。** 使用 Chrome、Edge 或 Firefox 扩展，并安装 [最新版本](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)，以支持 Snaps。
- **已备份的恢复短语。** Snap 会从你的 MetaMask 账户派生出 Zcash 密钥。
- **稳定的网络连接。** 钱包需要与 Zcash 网络同步。
- **资金。** 用 ETH 兑换 ZEC，或从交易所提现 ZEC。

> **保护好恢复短语。** 它同时控制你的 ETH 和 ZEC。

## 1. 安装 Zcash Snap

1. 打开 [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)。
2. 找到由 ChainSafe 发布的 **Zcash Shielded Wallet**（也列为 **WebZjs Zcash Snap**）。
3. 点击 **添加到 MetaMask**。
4. 查看并批准权限：**管理 Zcash 账户**和**在你的设备上存储数据**。

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. 添加网络（可选）

添加网络是可选的。它会提供 MetaMask 网络详情和区块浏览器链接。在 MetaMask 中选择 **添加网络**，并输入以下值。

**BNB Smart Chain**

| 字段 | 值 |
| --- | --- |
| 名称 | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| 链 ID | 56 |
| 符号 | BNB |
| 区块浏览器 | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash 主网**

| 字段 | 值 |
| --- | --- |
| 名称 | Zcash 主网 |
| RPC URL | `https://zjs.zec.rocks` |
| 符号 | ZEC |

`https://zjs.zec.rocks` 是由 zec.rocks (@emersonian) 运行的兼容 WebZjs 的 (gRPC-web) lightwalletd 服务器。测试网请使用 `https://zjs.zec.rocks/testnet`。如果你自行托管 WebZjs Web 钱包，请将此值设为 `LIGHTWALLETD_PROXY`。

## 3. 连接到 WebZjs 钱包

1. 前往 [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)。
2. 点击 **连接 MetaMask Snap**。

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. 在 MetaMask 中批准连接。
4. 查看账户摘要，其中会显示你的统一地址和透明地址。
5. 等待同步完成后再使用钱包。

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. 为钱包充值

- **将 ETH 兑换为 ZEC。** 使用 LeoDex 等服务，并将 ZEC 发送到你的屏蔽地址。
- **从交易所提现。** 将你购买的 ZEC 发送到你的 WebZjs 屏蔽地址。

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **保持屏蔽状态。** 使用屏蔽地址，充分保护隐私。

## 5. 发送和接收 ZEC

1. 在 WebZjs 中打开 **转账余额**。
2. 输入**屏蔽收款地址**和**金额**。

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. 在 MetaMask 中签名，以确认交易。

交易确认后，收到的资金会显示在 WebZjs 中。

## 6. 验证和排查问题

MetaMask 不会直接列出 ZEC，因此请在 **WebZjs** 中查看更新后的余额。如果遇到问题：

- 确认你安装的是官方 ChainSafe Snap。
- 检查网络设置是否正确。
- 检查地址格式是否正确。
- 如有需要，使用 **连接 Snap** 重新连接。

> **安全提示。** 只安装经过审计的 ChainSafe Snap，并在批准前查看其权限。

## 7. 检查地址组成部分

1. 打开**接收**部分。默认显示你的统一地址。
2. 复制该地址，并粘贴到 [ZecBlock](https://zecblock.com) 的搜索栏中。
3. 区块浏览器会列出统一地址的所有组成部分：**Orchard**、**Sapling**和**透明**地址。

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 了解更多

- 屏蔽证明可能需要一些时间。WebAssembly 会在浏览器中执行计算。
- 恢复很简单：安装 MetaMask 和 Snap，然后导入你现有的助记词。
- Snap 默认使用屏蔽 ZEC，主要并不面向透明地址。
- 使用 [zecblock.com](https://zecblock.com) 确认交易。
