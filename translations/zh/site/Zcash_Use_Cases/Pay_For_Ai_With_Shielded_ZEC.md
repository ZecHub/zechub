# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 使用屏蔽ZEC私密支付 AI 服务

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初学者 - 10 分钟
</span>


NanoGPT直接接受屏蔽ZEC，无需账户或邮箱；CrossPay则让你可以为完全不接受ZEC的服务付款。本指南介绍这两种方式，以及每种方式会在链上暴露哪些信息。

用银行卡支付 AI 服务，会把你写下的每条提示词都与法定身份关联起来，支付处理商也能看到这些信息。使用屏蔽ZEC支付则可以避免这种情况。适合不想让 AI 订阅与自己姓名关联的人、没有公司银行卡却需要支付推理服务费用的开发者，以及银行卡无法用于支付 AI 服务费用的国家和地区的人。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 为什么选择Zcash？

屏蔽支付会隐藏发送方、接收方和金额。服务会收到款项，而查看区块链的人无法知道是谁支付，也无法知道支付了多少。

只有当你**使用屏蔽资金**支付时，这一点才成立。本页面会具体说明哪些情况下成立，哪些情况下不成立。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 所需准备

- ZEC，且余额为**屏蔽**状态
- 一个可以向统一地址转账的钱包。本教程使用浏览器扩展**Noir Wallet**，因此整个流程都在同一个窗口中完成。Zkool和Zodl的操作方式相同
- 准备约 $1 跟着操作

> **从交易所转入？**大多数交易所，包括Binance，只能将ZEC提取到**透明**地址，并且不会接受`u1...`地址作为收款地址。请先提取到自己的透明地址，在钱包中将其屏蔽，然后再从屏蔽余额支付。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方式 1：直接支付NanoGPT

[NanoGPT](https://nano-gpt.com/)提供 200 多种模型，包括 GPT、Claude、Gemini和图像模型，并且原生支持ZEC。

### 第 1 步：打开网站，无需注册

前往 nano-gpt.com 即可开始使用。默认情况下，每个会话都是匿名的，应用本身也明确说明：*"你正在私密地使用NanoGPT。"* 无需创建账户，也无需提供邮箱。

### 第 2 步：先保存登录代币

充值前，打开**设置**并创建登录代币，然后将它存放在安全的地方。

> **此步骤可保护你的资金。**匿名余额保存在浏览器的本地数据中。如果没有保存代币就清除 Cookie，余额就会消失，而且没有账户可用于找回。请在充值前完成此操作，而不是充值后。

### 第 3 步：充值

打开**余额**，选择**自定义**并输入金额。最低金额为**$0.10**，最高为 $5,000。NanoGPT会告诉你这笔钱能买到什么：$1 大约可用于 12 条 GPT 5.5 提示词，或生成 18 张图片。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 第 4 步：选择Zcash

选择**数字货币**，然后从网格中选择**Zcash**。

页面会显示二维码、支付地址，以及你所选金额对应的ZEC**转账最低金额**。该金额按页面加载时的价格计算。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 第 5 步：从钱包发送

将地址复制到钱包，输入金额并发送。测试时网络手续费为**0.00015 ZEC**（按旧标准，每次逻辑操作收取 5,000 个 zatoshi，共 3 次逻辑操作）。遵循[ZIP 2009](https://zips.z.cash/zip-2009)的钱包，自区块 3,590,000 起生效；同一笔支付的手续费为 0.00003 ZEC。

> **发送略高于最低金额的数额。**页面加载时会按当时的价格报价，而ZEC可能会在你的交易确认前发生变动。测试中，恰好发送最低金额最终到账 **$0.99**，而不是 $1.00。略多发送一些，名义金额为 $1 的支付最终到账 $1.17，因为NanoGPT会按实际发送金额入账。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 第 6 步：等待约 30 秒

你的钱包会先显示交易待处理，随后显示确认中。NanoGPT会在**首次确认**后为余额入账，因此你不必等到 3 次确认全部完成。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

余额到账后，你就可以立即使用。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方式 2：不接受ZEC的服务

大多数 AI 服务不接受ZEC。**Venice.ai**和**OpenRouter**都接受USDC，而且OpenRouter允许你选择结账时使用的链。

对于这些服务，可在[Zodl](/zcash-organizations/zodl)中使用**CrossPay**。你支付的是屏蔽ZEC，收款方收到的则是其指定的资产；整个过程通过NEAR Intents完成，无需中心化交易所，也无需 KYC。

1. 获取服务的收款地址，以及它要求使用的资产和链，例如在Base上使用USDC
2. 打开Zodl并选择**CrossPay**
3. 输入该地址，选择服务要求的资产并输入金额
4. 从屏蔽余额发送

你的ZEC会从屏蔽状态转出。服务看到的是一笔普通的USDC支付到账，并且无法得知这笔支付最初来自ZEC。

> 兑换环节在目标链上可见，因此USDC支付本身与其他任何USDC支付一样公开。保持私密的是Zcash一侧，以及两笔交易之间的关联。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 每个步骤会暴露哪些信息

这是大多数指南都会略过的部分。

| 操作 | 服务获知的信息 | 链上记录的信息 |
|---|---|---|
| 浏览和输入提示词 | 无。无需账户或邮箱 | 无 |
| 系统生成收款地址 | 无 | 无 |
| 你从**Sapling**支付 | 你使用的收款地址 | 无。屏蔽到屏蔽 |
| 你从**Ironwood**支付 | 同上 | **金额和区块高度** |
| 你从透明地址支付 | 同上 | 金额和你的 t 地址 |
| 以上任一操作 | 你的 IP，除非你使用Tor或 VPN | 不适用 |

### 为什么 pool 很重要

NanoGPT的收款地址是一个统一地址。解码一个于 2026 年 8 月生成的地址，可以看到恰好有两个接收方：**Sapling**和**Orchard**。

自 2026 年 7 月 28 日[Ironwood](/zcash-tech/ironwood)升级激活以来，Orchard只能用于支出，不能再有新价值转入其中。因此，**Sapling是支付实际能够到账的唯一接收方**。

所以，如果你的ZEC已经在Sapling中，支付就会在Sapling和Sapling之间进行，不会公开任何相关信息。但如果你已迁移至Ironwood，支付就会让价值跨越 pool 边界；[turnstile](/zcash-tech/the-turnstile)会公开金额和区块高度，尽管发送方和接收方仍然隐藏。

无论是哪种情况，界面看起来都一样。保留少量Sapling余额用于支付，是最简单的解决办法。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 常见错误及避免方法

- 充值前没有保存登录代币，之后又清除了 Cookie
- 恰好发送最低转账金额，导致到账金额少了 1 美分
- 尝试直接从交易所提取到`u1...`地址
- 没有确认所花费资金来自哪个 pool，就假定支付是私密的
- 原本想避免身份被识别，却仍通过普通网络连接支付

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关文章

- [Ironwood](/zcash-tech/ironwood) - 说明资金所在的 pool 为何发生了变化
- [The Turnstile](/zcash-tech/the-turnstile) - 价值跨越 pool 时哪些信息会公开
- [钱包](/using-zcash/wallets) - 目前维护中的钱包
- [ZODL](/zcash-organizations/zodl) - 介绍CrossPay背后的钱包

<br/>

## 下一步

- [在转账时避免身份关联](/zcash-use-cases/send-money-without-linking-identity)

<br/>
