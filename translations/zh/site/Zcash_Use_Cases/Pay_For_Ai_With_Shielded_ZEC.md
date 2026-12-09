# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> 使用屏蔽 [shielded] ZEC 私密支付 AI 服务

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初级 - 10 分钟
</span>


NanoGPT 直接接受屏蔽 ZEC，无需账户和电子邮件；CrossPay 则让你能够向完全不接受 ZEC 的服务付款。本指南介绍这两种方式，以及每种方式会在链上 [on-chain] 暴露哪些信息。

用银行卡支付 AI 服务费用，会将你编写的每条提示词都与你的法定身份关联起来，支付处理商也能看到这些信息。使用屏蔽ZEC付款可以避免这一点。这适用于任何不希望 AI 订阅与其姓名关联的人、没有公司银行卡但要支付推理服务费用的开发者，以及身处无法使用银行卡向 AI 服务付款的国家或地区的人。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 为什么使用 Zcash？

屏蔽支付会隐藏发送方、接收方和金额。服务会收到款项，而任何监看区块链 [chain] 的人都无法得知是谁支付了款项或支付了多少。

但这只有在你**使用屏蔽资金**支付时才成立。本页面会明确说明哪些情况下成立，哪些情况下不成立。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 所需物品

- 处于**屏蔽**余额中的 ZEC
- 一个能够向统一地址发送款项的钱包。本指南使用浏览器扩展 **Noir Wallet**，因此整个流程都可以在一个窗口中完成。Zkool 和 Zodl 的操作方式相同
- 约 1 美元，供你跟着操作

> **从交易所转入？** 大多数交易所，包括 Binance，只会将 ZEC 提现到**透明**地址，而且不会接受 `u1...` 地址作为目的地址。先提现到你自己的透明地址，再在钱包中将其屏蔽，然后使用屏蔽余额付款。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方式 1：直接使用 NanoGPT 付款

[NanoGPT](https://nano-gpt.com/) 提供 200 多种模型，包括 GPT、Claude、Gemini 和图像模型，并且原生支持 ZEC。

### 第 1 步：打开网站，无需注册

访问 nano-gpt.com 并开始使用。默认情况下，每个会话都是匿名的，应用本身也明确说明了这一点：*"你已经在私密地使用 NanoGPT 了。" *无需创建账户，也无需提供电子邮件。

### 第 2 步：先保存登录代币 [token]

在存入资金之前，打开**设置**并创建登录代币，然后将其保存在安全的地方。

> **这一步可以保护你的资金。** 匿名余额保存在浏览器的本地数据中。如果没有保存代币就清除 Cookie，余额就会消失，而且没有账户可供恢复。请在存款前完成这一步，而不是存款后。

### 第 3 步：充值

打开**余额**，选择**自定义**，然后输入金额。最低金额为 **0.10 美元**，最高为 5,000 美元。NanoGPT 会告诉你这笔钱能买到什么：1 美元大约可以用于 12 次 GPT 5.5 提示词交互，或生成 18 张图像。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 第 4 步：选择 Zcash

选择**数字货币**，然后从列表中选择 **Zcash**。

页面会显示二维码、支付地址，以及针对你所选金额的 **最低转账金额**，单位为 ZEC。该金额按页面加载时的价格计算。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 第 5 步：从钱包发送

将地址复制到钱包中，输入金额，然后发送。网络手续费 [fee] 约为 **0.00015 ZEC**。

> **发送金额略高于最低金额。** 报价按页面加载时的价格计算，而 ZEC 可能会在你的交易 [transaction] 确认前发生波动。测试中，恰好发送最低金额最终到账 **0.99 美元**，而不是 1.00 美元。略微多发一些，最终到账金额为 1.17 美元，虽然名义金额同样是 1 美元，因为 NanoGPT 会按你实际发送的金额入账。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 第 6 步：等待约 30 秒

你的钱包会先显示交易待处理，随后显示确认中。NanoGPT 会在**首次确认**时为余额入账，因此你无需等待全部 3 次确认。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

余额到账后，你就可以立即使用。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方式 2：使用不接受 ZEC 的服务

大多数 AI 服务不接受 ZEC。**Venice.ai** 和 **OpenRouter** 都接受 USDC，而 OpenRouter 允许你选择结账时使用的链。

对于这些服务，可以在 [Zodl](/zcash-organizations/zodl) 中使用 **CrossPay**。你使用屏蔽 ZEC 付款，收款方则会收到其要求的资产；整个流程通过 NEAR Intents 完成，无需中心化交易所 [exchange]，也无需 KYC。

1. 获取服务的支付地址，以及它要求使用的资产和链，例如在 Base 上使用 USDC
2. 打开 Zodl 并选择 **CrossPay**
3. 输入该地址，选择服务要求的资产，并输入金额
4. 从你的屏蔽余额发送

你的 ZEC 会从屏蔽状态中转出。服务会看到一笔普通的 USDC 支付到账，却不会知道这笔款项最初来自 ZEC。

> 兑换 [swap] 的过程会在目标链上公开，因此 USDC 支付本身与任何其他 USDC 支付一样公开。保持私密的是 Zcash 一侧，以及两者之间的关联。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 每个步骤会暴露哪些信息

大多数指南都会略过这一部分。

| 发生的情况 | 服务会获知的信息 | 链上记录的信息 |
|---|---|---|
| 浏览和输入提示词 | 无。没有账户，也没有电子邮件 | 无 |
| 系统生成存款地址 | 无 | 无 |
| 你从 Sapling 付款 | 你使用的存款地址 | 无。屏蔽到屏蔽 |
| 你从 Ironwood 付款 | 同上 | **金额和区块 [block] 高度** |
| 你从透明地址付款 | 同上 | 金额和你的 t 地址 |
| 以上任一情况 | 你的 IP，除非你使用 Tor 或 VPN | 不适用 |

### 为什么 pool 很重要

NanoGPT 的存款地址是一个统一地址。解码一个在 2026 年 8 月生成的地址后，可以看到其中恰好有两个接收方：**Sapling** 和 **Orchard**。

自 [Ironwood](/zcash-tech/ironwood) 升级于 2026 年 7 月 28 日激活以来，Orchard 只能用于支出，不能再有新价值进入其中。因此，**Sapling 是付款实际能够到达的唯一接收方**。

因此，如果你的 ZEC 已经在 Sapling 中，付款就会从 Sapling 转到 Sapling，不会有任何信息公开。但如果你已迁移到 Ironwood，付款就会使价值跨越 pool 边界，而 [the turnstile](/zcash-tech/the-turnstile) 会公开金额和区块高度，即使发送方和接收方仍然是隐藏的。

无论哪种情况，界面看起来都一样。保留少量 Sapling 余额用于付款，是最简单的解决办法。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> 常见错误及避免方法

- 保存登录代币前就存款，之后又清除了 Cookie
- 恰好发送最低转账金额，导致到账金额少了 1 美分
- 尝试直接从交易所提现到 `u1...` 地址
- 未检查自己从哪个 pool 支出，就认定付款是私密的
- 明明不希望身份被识别，却通过普通网络连接付款

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 相关内容

- [Ironwood](/zcash-tech/ironwood) - 了解你的资金所在的 pool 为什么发生了变化
- [The Turnstile](/zcash-tech/the-turnstile) - 了解价值跨越 pool 时哪些信息会公开
- [钱包](/using-zcash/wallets) - 了解哪些钱包仍在维护
- [ZODL](/zcash-organizations/zodl) - 了解 CrossPay 背后的钱包

<br/>

## 下一步

- [发送资金而不关联身份](/zcash-use-cases/send-money-without-linking-identity)

<br/>
