# MetaMask Zcash Snap 集成指南

在 MetaMask 中使用私密、屏蔽（shielded）的 ZEC。由 ChainSafe 构建、经 Hacken 审计并列入官方 MetaMask Snaps 目录的 Zcash Snap，可将 Zcash 账户添加到现有钱包（wallet）中。你无需安装单独的 Zcash 软件。

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="How to use ZEC on Metamask"></iframe>
</div>

## 开始之前

- **在桌面设备上使用 MetaMask。** 使用适用于 Chrome、Edge 或 Firefox 的扩展程序，并确保版本为 [最新版本](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)，以支持 Snaps。
- **备份好恢复短语。** Snap 会根据你的 MetaMask 账户派生出 Zcash 密钥。
- **保持网络连接稳定。** 钱包需要与 Zcash 网络同步。
- **准备资金。** 准备 ETH 以兑换（swap）成 ZEC，或从交易所（exchange）提取 ZEC。

> **保护好恢复短语。** 它同时控制你的 ETH 和 ZEC。

## 1. 安装 Zcash Snap

1. 打开 [MetaMask Snaps 目录](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)。
2. 找到由 ChainSafe 发布的 **Zcash Shielded Wallet**（也列为 **WebZjs Zcash Snap**）。
3. 点击 **添加到 MetaMask**。
4. 查看并批准所需权限：**管理 Zcash 账户**和**在设备上存储数据**。

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. 添加网络（可选）

添加网络并非必需，但可以提供 MetaMask 网络详情和区块浏览器链接。在 MetaMask 中选择 **添加网络**，然后输入以下信息。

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

`https://zjs.zec.rocks` 是由 zec.rocks（@emersonian）运行的兼容 WebZjs 的（gRPC-web）lightwalletd 服务器。测试网请使用 `https://zjs.zec.rocks/testnet`。如果你自行托管 WebZjs Web 钱包，请将此值设为 `LIGHTWALLETD_PROXY`。

## 3. 连接到 WebZjs 钱包

1. 前往 [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)。
2. 点击 **连接 MetaMask Snap**。

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. 在 MetaMask 中批准连接。
4. 查看账户摘要，其中显示了你的统一地址（Unified Address）和透明（transparent）地址（address）。
5. 等待同步完成后再使用钱包。

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. 为钱包充值

- **将 ETH 兑换（swap）为 ZEC。** 使用 LeoDex 等服务，并将 ZEC 发送到你的屏蔽地址。
- **从交易所提取。** 将你购买的 ZEC 发送到你的 WebZjs 屏蔽地址。

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **保持屏蔽状态。** 使用屏蔽地址，全面保护隐私（privacy）。

## 5. 发送和接收 ZEC

1. 在 WebZjs 中打开 **转账余额**。
2. 输入**接收方的屏蔽地址**和**金额**。

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. 在 MetaMask 中签名以确认交易（transaction）。

交易确认后，收到的资金会显示在 WebZjs 中。

## 6. 验证和排查问题

MetaMask 不会直接列出 ZEC，因此请查看 **WebZjs**，确认余额是否已更新。如果遇到问题：

- 确认你安装的是官方 ChainSafe Snap。
- 检查网络设置是否正确。
- 检查地址格式是否正确。
- 如有需要，点击 **连接 Snap** 重新连接。

> **安全提示。** 只安装经过审计的 ChainSafe Snap，并在批准权限前仔细查看。

## 7. 查看地址组成部分

1. 打开**接收**部分。默认显示你的统一地址。
2. 复制该地址，并将其粘贴到 [ZecBlock](https://zecblock.com) 的搜索栏中。
3. 区块浏览器会列出统一地址的所有组成部分：**Orchard**、**Sapling**和**透明地址**。

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 需要了解的信息

- 屏蔽证明（proof）可能需要一些时间。WebAssembly 会在你的浏览器中执行计算。
- 恢复很简单：安装 MetaMask 和 Snap，然后导入你现有的助记词（seed phrase）。
- Snap 默认使用屏蔽 ZEC，并不侧重透明地址。
- 使用 [zecblock.com](https://zecblock.com) 确认交易。
