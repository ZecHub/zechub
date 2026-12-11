# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 使用屏蔽 ZEC 私密支付 AI 服务

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初学者 - 10 分钟
</span>


NanoGPT 直接接受屏蔽 ZEC，无需账户或电子邮件，而 CrossPay 则让你向完全不接受 ZEC 的服务付款。本指南介绍这两种方式，以及每种方式会在链上公开哪些信息。

使用银行卡支付 AI 服务，会将你输入的每条提示词与法定身份关联起来，支付处理商也会看到这些信息。使用屏蔽 ZEC 付款可以避免这种情况。适合不希望 AI 订阅与自己的姓名关联的人、没有公司银行卡但需要支付推理服务费用的开发者，以及银行卡无法向 AI 服务付款的国家或地区的用户。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 为什么选择 Zcash？

屏蔽支付会隐藏发送方、接收方和金额。服务会收到款项，而监视这条链的人无法得知谁支付了款项或支付了多少。

这只有在你**使用屏蔽资金**付款时才成立。本页面会具体说明哪些情况下成立，哪些情况下不成立。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 所需条件

- 有屏蔽余额的 ZEC
- 一个能向统一地址发送款项的钱包。本指南使用浏览器扩展 **Noir Wallet**，因此整个流程都在同一个窗口中完成。Zkool 和 Zodl 的操作方式相同
- 准备约 $1 跟着操作

> **从交易所转来？** 大多数交易所（包括 Binance）只会将 ZEC 提现到**透明**地址，也不会接受 `u1...` 地址作为目标地址。先提现到你自己的透明地址，再在钱包中将资金屏蔽，然后从屏蔽余额付款。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方式 1：直接支付 NanoGPT

[NanoGPT](https://nano-gpt.com/) 提供 200 多种模型，包括 GPT、Claude、Gemini 和图像模型，并且原生接受 ZEC。

### 步骤 1：打开网站，无需注册

访问 nano-gpt.com 并开始使用。每次会话默认匿名，应用本身也会说明这一点：*"你已经在私密地使用 NanoGPT。"* 无需创建账户，也不必提供电子邮件。

### 步骤 2：先保存登录代币

充值前，打开**设置**并创建登录代币，然后将其保存在安全的地方。

> **这一步能保护你的资金。** 匿名余额保存在浏览器本地数据中。如果没有保存代币就清除 Cookie，余额就会消失，也没有账户可以用于找回。请在充值前完成这一步，而不是充值后。

### 步骤 3：充值余额

打开**余额**，选择**自定义**并输入金额。最低金额为 **$0.10**，最高为 $5,000。NanoGPT 会告诉你可以兑换到什么：$1 大约可用于 12 次 GPT 5.5 提示词，或生成 18 张图像。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 步骤 4：选择 Zcash

选择**数字货币**，然后在列表中选择 **Zcash**。

页面会显示二维码、支付地址，以及你所选金额对应的 ZEC**最低转账金额**。该金额按页面加载时的价格计算。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 步骤 5：从钱包发送

将地址复制到钱包，输入金额并发送。网络手续费约为 **0.00015 ZEC**。

> **发送略高于最低金额的款项。** 报价按页面加载时的价格计算，而 ZEC 可能会在你的交易确认前发生变动。测试中，恰好发送最低金额后到账 **$0.99**，而不是 $1.00。对于同样标称为 $1 的金额，多发送一点后到账 $1.17，因为 NanoGPT 会按你实际发送的金额入账。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 步骤 6：等待约 30 秒

你的钱包会先显示交易待处理，然后显示正在确认。NanoGPT 会在**首次确认**后为余额入账，因此你不必等到 3 次确认全部完成。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

余额到账后，你就可以立即使用。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方式 2：向不接受 ZEC 的服务付款

大多数 AI 服务不接受 ZEC。**Venice.ai** 和 **OpenRouter** 都接受 USDC，而 OpenRouter 让你选择结账时使用的链。

对于这些服务，请在 [Zodl](/zcash-organizations/zodl) 中使用 **CrossPay**。你支付屏蔽 ZEC，收款方则收到他们指定的资产，款项通过 NEAR Intents 路由，无需经过中心化交易所，也无需 KYC。

1. 获取服务的支付地址，以及它要求使用的资产和链，例如在 Base 上使用 USDC
2. 打开 Zodl 并选择 **CrossPay**
3. 输入该地址，选择服务要求的资产，并输入金额
4. 从你的屏蔽余额发送

你的 ZEC 会从屏蔽状态转出。服务会看到一笔普通的 USDC 支付到账，但无从得知它最初来自 ZEC。

> 兑换过程在目标链上可见，因此 USDC 支付与任何其他 USDC 支付一样公开。保持私密的是 Zcash 一侧，以及两者之间的关联。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 每个步骤会公开什么

这是大多数指南都会略过的部分。

| 发生的情况 | 服务能知道什么 | 链上会记录什么 |
|---|---|---|
| 浏览和输入提示词 | 什么都不知道。没有账户，也没有电子邮件 | 什么都没有 |
| 系统发放支付地址 | 什么都不知道 | 什么都没有 |
| 你从 **Sapling** 付款 | 你使用的支付地址 | 什么都没有。屏蔽到屏蔽 |
| 你从 **Ironwood** 付款 | 同上 | **金额和区块高度** |
| 你从透明地址付款 | 同上 | 金额和你的 t 地址 |
| 以上任一情况 | 你的 IP，除非你使用 Tor 或 VPN | 不适用 |

### 为什么 pool 很重要

NanoGPT 的支付地址是一个统一地址。解码 2026 年 8 月发放的一个地址后，可以准确看到其中包含两个接收方：**Sapling** 和 **Orchard**。

自 [Ironwood](/zcash-tech/ironwood) 升级于 2026 年 7 月 28 日激活以来，Orchard 只能用于花费，不能再有新资金进入。因此，**Sapling 是款项实际能够到账的唯一接收方**。

所以，如果你的 ZEC 已经在 Sapling 中，这笔支付就是从 Sapling 转到 Sapling，没有任何信息会公开。但如果你已迁移到 Ironwood，付款就会让资金跨越 pool 边界，而 [the turnstile](/zcash-tech/the-turnstile) 会公开金额和区块高度，即使发送方和接收方仍然隐藏。

无论是哪种情况，界面看起来都一样。保留少量 Sapling 余额用于支付，是最简单的解决办法。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 常见错误

- 还没保存登录代币就充值，之后又清除了 Cookie
- 恰好发送最低转账金额，结果少到账 1 美分
- 尝试直接从交易所提现到 `u1...` 地址
- 没有确认所花费资金来自哪个 pool，就认定这笔支付是私密的
- 本来就是为了不被识别，却仍通过普通网络连接付款

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关内容

- [Ironwood](/zcash-tech/ironwood) - 了解资金所在的 pool 为何发生变化
- [The Turnstile](/zcash-tech/the-turnstile) - 了解资金跨越 pool 时会公开哪些信息
- [Wallets](/using-zcash/wallets) - 了解哪些钱包仍在维护
- [ZODL](/zcash-organizations/zodl) - 了解 CrossPay 背后的钱包

<br/>

## 下一步

- [Send Money Without Linking Identity](/zcash-use-cases/send-money-without-linking-identity)

<br/>
