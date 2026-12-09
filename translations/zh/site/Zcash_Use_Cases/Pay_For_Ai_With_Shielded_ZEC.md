# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 使用屏蔽ZEC私密支付 AI 服务

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初级 - 10 分钟
</span>


NanoGPT直接接受屏蔽ZEC，无需账户或邮箱，而CrossPay让你能够支付完全不接受ZEC的服务。本指南介绍这两种方式，以及每种方式会在链上披露什么信息。

使用银行卡支付 AI 服务，会将你写下的每条提示词都与你的法定身份关联起来，支付处理商也能看到这些信息。使用屏蔽ZEC支付则可避免这种情况。适合不想让 AI 订阅与本人姓名关联的人、没有公司银行卡却要支付推理费用的开发者，以及银行卡无法支付 AI 服务费用的国家和地区的用户。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 为什么选择Zcash？

屏蔽支付会隐藏发送方、接收方和金额。服务会收到款项，而链上的观察者无法知道是谁支付了款项，也不知道金额是多少。

只有在你使用屏蔽资金**支付**时，这一点才成立。本页会具体说明哪些情况下成立，哪些情况下不成立。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 所需材料

- 有屏蔽余额的ZEC
- 一个可以向统一地址发送款项的钱包。本教程使用浏览器扩展**Noir Wallet**，因此整个流程都能在一个窗口中完成。Zkool和Zodl的操作方式也一样
- 准备约 $1 以便跟着操作

> **从交易所转来？** 大多数交易所，包括Binance，只会将ZEC提取到**透明**地址，而且不会接受`u1...`地址作为目的地址。请先提取到你自己的透明地址，再在钱包中将其屏蔽，然后从屏蔽余额支付。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方式 1：直接支付NanoGPT

[NanoGPT](https://nano-gpt.com/)提供 200 多种模型，包括 GPT、Claude、Gemini和图像模型，并且原生支持ZEC。

### 步骤 1：打开即可使用，无需注册

访问 nano-gpt.com 并开始使用。默认情况下，每个会话都是匿名的，应用本身也会明确说明：*"你已经在私密地使用NanoGPT。"* 无需创建账户，也不必提供邮箱。

### 步骤 2：先保存登录令牌

充值前，打开**设置**并创建登录令牌，然后将其存放在安全的地方。

> **此步骤可保护你的资金。** 匿名余额存储在浏览器的本地数据中。如果没有保存令牌就清除 Cookie，余额就会丢失，而且没有账户可以用来找回余额。请务必在充值前完成此操作，而不是充值后。

### 步骤 3：充值

打开**余额**，选择**自定义**，然后输入金额。最低为**$0.10**，最高为 $5,000。NanoGPT会告诉你这些金额能买到什么，例如 $1 大约可用于 12 次 GPT 5.5 提示词，或生成 18 张图片。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 步骤 4：选择Zcash

选择**数字货币**，然后从列表中选择**Zcash**。

页面会显示二维码、支付地址，以及你所选金额对应的ZEC**转账最低金额**。该金额按页面加载时的价格计算。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 步骤 5：从钱包发送

将地址复制到钱包中，输入金额并发送。网络手续费约为**0.00015 ZEC**。

> **发送金额略高于最低金额。** 报价按页面加载时的价格计算，而ZEC可能会在交易确认前发生变动。测试时，恰好发送最低金额最终到账 **$0.99**，而不是 $1.00。发送略多一点后，同样按名义金额 $1 操作，最终到账 $1.17，因为NanoGPT会按你实际发送的金额入账。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 步骤 6：等待约 30 秒

你的钱包会先显示交易待处理，然后显示确认中。NanoGPT会在**首次确认**后为余额入账，因此无需等待 3 次确认全部完成。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

余额到账后，你就可以立即使用。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方式 2：支付给不接受ZEC的服务

大多数 AI 服务不接受ZEC。**Venice.ai**和**OpenRouter**都接受USDC，而OpenRouter让你可以选择结账时使用的链。

对于这些服务，请在[Zodl](/zcash-organizations/zodl)中使用**CrossPay**。你使用屏蔽ZEC支付，收款方则会收到其要求的资产；款项经由NEAR Intents转出，无需中心化交易所，也无需 KYC。

1. 获取服务的支付地址，以及它所要求的资产和链，例如在Base上的USDC
2. 打开Zodl并选择**CrossPay**
3. 输入该地址，选择服务要求的资产，并输入金额
4. 从你的屏蔽余额发送

你的ZEC会从屏蔽状态转出。服务看到的是一笔普通的USDC支付，并不会知道它最初来自ZEC。

> 兑换过程在目标链上可见，因此USDC支付本身与其他任何USDC支付一样公开。保持私密的是Zcash一侧，以及两笔交易之间的关联。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 每个步骤会披露什么信息

这是大多数指南都会略过的部分。

| 发生的情况 | 服务能了解到什么 | 链上记录什么 |
|---|---|---|
| 浏览和输入提示词 | 什么也没有。没有账户，没有邮箱 | 什么也没有 |
| 发放了存款地址 | 什么也没有 | 什么也没有 |
| 你从**Sapling**支付 | 你使用的存款地址 | 什么也没有。屏蔽到屏蔽 |
| 你从**Ironwood**支付 | 同上 | **金额和区块高度** |
| 你从透明地址支付 | 同上 | 金额和你的 t 地址 |
| 上述任一情况 | 你的 IP，除非你使用Tor或 VPN | 不适用 |

### pool 为什么重要

NanoGPT的存款地址是一个统一地址。解码 2026 年 8 月发放的一个地址，可以看到其中恰好有两个接收方：**Sapling**和**Orchard**。

自[Ironwood](/zcash-tech/ironwood)升级于 2026 年 7 月 28 日激活以来，Orchard只能用于支出，无法再有新价值进入其中。因此，**Sapling是支付实际能够到达的唯一接收方**。

所以，如果你的ZEC已经在Sapling中，那么这笔支付会在Sapling内转给Sapling，不会公开任何信息。但如果你已迁移到Ironwood，支付就会让价值跨越 pool 边界；即使发送方和接收方仍然隐藏，[the turnstile](/zcash-tech/the-turnstile)也会公布金额和区块高度。

无论哪种情况，界面看起来都一样。保留少量Sapling余额用于支付，是最简单的解决方法。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 应避免的常见错误

- 未保存登录令牌就充值，之后又清除了 Cookie
- 恰好发送转账最低金额，结果少到账 1 美分
- 尝试直接从交易所提取到`u1...`地址
- 未检查支出资金所在的 pool，就认为支付是私密的
- 明明不想被识别，却通过普通网络连接支付

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关内容

- [Ironwood](/zcash-tech/ironwood) - 为什么资金所在的 pool 发生了变化
- [The Turnstile](/zcash-tech/the-turnstile) - 价值跨越 pool 时哪些信息会公开
- [钱包](/using-zcash/wallets) - 哪些钱包仍在维护
- [ZODL](/zcash-organizations/zodl) - CrossPay背后的钱包

<br/>

## 下一步

- [无关联身份地转账](/zcash-use-cases/send-money-without-linking-identity)

<br/>
