<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# MetaMask Zcash Snap 集成指南

> 使用 ChainSafe 的 Zcash Snap 和 WebZjs 网页钱包，通过 MetaMask 浏览器扩展持有和发送屏蔽 ZEC。

## 简介

* ChainSafe Zcash Snap 为桌面版 MetaMask（Chrome、Edge、Firefox）添加屏蔽 ZEC。无需单独安装 Zcash 软件。
* 你的 Zcash 密钥由你的 MetaMask 恢复短语派生。现在，这个短语同时保护你的 ETH 和 ZEC。
* 你通过位于 webzjs.red.dev 的 WebZjs 钱包管理 ZEC，而不是在 MetaMask 自己的资产列表中管理。
* 你的账户会获得一个统一地址，因此发送方会通过其支持的最隐私 pool 向你付款。
* 你可以通过兑换（例如将 ETH 兑换为 ZEC）或从交易所提取 ZEC 到你的屏蔽地址，为其注资。
* 恢复：重新安装 MetaMask 和 Snap，然后导入你现有的恢复短语。

## 核心说明

MetaMask Snap 是一种小型沙盒插件，可让 MetaMask 学会使用新的区块链。Zcash Snap 由 ChainSafe 开发并经 Hacken 审计，可让 MetaMask 从你现有的恢复短语派生 Zcash 密钥，并签署 Zcash 交易。

MetaMask 本身不会显示 ZEC 余额。相反，WebZjs 网页钱包会连接到 Snap，通过 lightwalletd 服务器与 Zcash 网络同步，并显示你的地址和余额。屏蔽证明会在你的浏览器中通过 WebAssembly 计算，因此发送可能需要一些时间。

以下步骤涵盖安装 Snap、连接 WebZjs、为钱包注资、发送和接收，以及检查统一地址的各个部分。

## 完整指南

如需查看完整操作演示和可视化说明，请观看此 [**YouTube 指南**](https://www.youtube.com/watch?v=UJh9Ilkohdw)： 

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="How to use ZEC on MetaMask"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMask 现在通过 **ChainSafe 开发的 Zcash Snap** 支持**屏蔽 Zcash（ZEC）**，让你可以直接在浏览器钱包中发送、接收和管理私密 ZEC。该功能已通过 **Hacken** 审计，并列于 **MetaMask 官方 Snaps Directory**，**无需单独安装 Zcash 软件**——只需使用 MetaMask 和 Snap。

---

## **准备工作**


> [**MetaMask 扩展**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)（仅限桌面版）——Chrome、Edge 或 Firefox。
> MetaMask 账户——妥善保管助记词；Snap 会据此派生 Zcash 密钥。  
> 稳定的互联网连接——用于与 Zcash 网络同步。  
> 资金——用于兑换为 ZEC 的 ETH，或从交易所提取的 ZEC。

> **提示：** 妥善保管你的 MetaMask 助记词——它同时控制 ETH 和 ZEC。

---

## **1. 安装 Zcash Snap**

1. 前往 [**MetaMask Snaps Directory**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)。  
2. 搜索 [**"Zcash WebZjs 钱包"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/) 或 [**"WebZjs Zcash Snap"**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)。  
3. 点击 **安装/添加到 MetaMask**。
4. 批准以下权限：
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. 无需添加网络**

你无需在 MetaMask 中添加 Zcash 网络。MetaMask 的 **添加网络** 表单只接受以太坊风格（EVM）的 RPC 端点，并会检查每个端点的链 ID。Zcash 两者都不具备，因此 Zcash 服务器会被拒绝，并显示 "无法获取链 ID。你的 RPC URL 是否正确？"。Snap 和 WebZjs 钱包会自行连接到 Zcash。

WebZjs 钱包通过 `https://zjs.zec.rocks/mainnet` 连接 Zcash。它是由 [zec.rocks](https://zec.rocks)（@emersonian）运行的、兼容 WebZjs（gRPC-web）的 lightwalletd 服务器。对于 testnet，请使用 `https://zjs.zec.rocks/testnet`。如果你自行运行 WebZjs 网页钱包，请将此值设为 `LIGHTWALLETD_PROXY`。

---

## **3. 连接到 WebZjs 钱包**

1. 访问 [webzjs.red.dev](https://webzjs.red.dev)，这是 MetaMask Snaps Directory 中为此 Snap 列出的钱包网站。较早的 webzjs.chainsafe.dev 网站会要求使用另一个 Snap，而 MetaMask 拒绝安装它（"该 snap 不在允许列表中"）。  
2. 点击 **连接 MetaMask Snap**。  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. 批准连接。  
4. 查看你的 Zcash 账户摘要，其中包括：
   - 统一地址和透明地址

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. 等待同步完成。




---

## **4. 为钱包注资**

> **兑换 ETH -> ZEC**——使用 **LeoDex** 等服务，并将资金发送到你的屏蔽地址。  
> **从交易所提取**——将购买的 ZEC 提取到你的 WebZjs 屏蔽地址。  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => 使用屏蔽（z）地址以获得**完整隐私保护**。

---

## **5. 发送/接收 ZEC**

1. 在 **WebZjs** 中，前往 **转账余额**。  
2. 输入：
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. 在 MetaMask 中确认交易（签署交易）。  
5. 确认后，收到的资金会显示在 WebZjs 中。

---

## **6. 验证/排查问题**

> 查看 **WebZjs**，确认余额已更新 **（MetaMask 尚未直接列出 ZEC）** 。  
> 如果遇到问题：
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **安全提示：** 只从 MetaMask Snaps Directory 安装**经过审计的 Zcash WebZjs 钱包 Snap**；批准前请检查权限。

---

## **7. 检查地址组成部分**

1. 前往**接收**部分——默认会显示你的统一地址。  
2. 复制统一地址并访问 [Zcash 区块浏览器](https://mainnet.zcashexplorer.app/)。  
3. 将统一地址粘贴到搜索栏中。  
4. 现在，你将看到统一地址的所有组成部分，包括：
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **补充说明**

> 使用 [**最新的 MetaMask 版本**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)——公开发行版支持 Snaps。  
> 屏蔽证明可能需要一些时间，WebAssembly 会在浏览器中完成计算。  
> 恢复很简单，重新安装 MetaMask 和 Snap，然后导入你现有的助记词。  
> Snap 默认使用**屏蔽 ZEC**，透明地址**并非重点**。  
> 使用 [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app) 确认交易。
