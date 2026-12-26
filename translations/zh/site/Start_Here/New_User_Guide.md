<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash 新手指南


刚接触 Zcash？本指南将带你从零开始，完成第一次隐私支付。本指南面向从未持有过 ZEC 的人，每一步都附有更深入的页面链接，供你按需了解详情。

## 流程一览

<div className="hidden md:block">

| 步骤 | 要做什么 | 为什么重要 |
| --- | --- | --- |
| 1. 购买 ZEC | 从交易所或兑换服务获取 ZEC | 你需要这种币才能使用该网络 |
| 2. 设置钱包 | 安装屏蔽钱包（shielded wallet），并备份助记词（seed phrase） | 密钥由你掌管，而不是交易所 |
| 3. 提币 | 将你的 ZEC 从交易所转到自己的钱包 | 现在这些币由你掌控 |
| 4. 发送支付 | 发起一笔小额屏蔽交易 | 确认一切正常 |
| 5. 加入社区 | 在论坛或 Discord 提问 | 其他用户可以为你提供帮助 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. 购买 ZEC**

从交易所或兑换服务获取 ZEC

*为什么重要：* 你需要这种币才能使用该网络

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. 设置钱包**

安装屏蔽钱包，并备份助记词

*为什么重要：* 密钥由你掌管，而不是交易所

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. 提币**

将你的 ZEC 从交易所转到自己的钱包

*为什么重要：* 现在这些币由你掌控

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. 发送支付**

发起一笔小额屏蔽交易

*为什么重要：* 确认一切正常

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. 加入社区**

在论坛或 Discord 提问

*为什么重要：* 其他用户可以为你提供帮助

</div>

</div>

你不必购买整枚 ZEC。ZEC 可以拆分，因此你可以从一小部分开始。

## 1. 购买 ZEC

要使用 Zcash 网络，你需要它的货币 ZEC。从[交易所列表](/using-zcash/custodial-exchanges)中选择一家交易所，或查看[购买 ZEC](/using-zcash/buying-zec)，了解兑换服务和其他获取方式。

各服务支持的国家、手续费和提币选项各不相同，也会随时间变化，因此购买前请查看服务的官方网站。先从小额开始。

## 2. 设置钱包

交易所会代你持有币。由你掌控的钱包则由你自己持有，因此人们常说"不是你的密钥，就不是你的币"。这篇来自 Ledger 的[文章](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters)解释了这个理念。

请选择**屏蔽钱包**，因为屏蔽钱包能为你提供隐私，而隐私正是 ZEC 与众不同之处。[钱包](/using-zcash/wallets)页面会按设备、功能和状态对所有钱包进行比较。以下是不错的入门选择：

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

这段视频介绍了屏蔽钱包：

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcash Shielded Wallets Explained"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### 备份助记词

钱包要求你备份**助记词**时，请把它写在纸上并离线保存。

- 任何拥有这组词的人都可以拿走你的资金，而且没人能替你找回。
- 切勿分享助记词，也不要将它截图保存或存入云端笔记。
- 在把钱存入钱包之前，请确认抄写的助记词正确无误。

## 3. 将 ZEC 提到自己的钱包

打开钱包，复制接收地址，然后将其粘贴到交易所的提币表单中。确认前，请核对地址的开头和结尾字符。

使用哪种地址，会决定提币的隐私程度：

<div className="hidden md:block">

| 地址 | 含义 | 操作建议 |
| --- | --- | --- |
| 屏蔽或统一地址 | 在链上隐藏接收方和金额 | 只要交易所支持，就使用此地址 |
| 透明地址 | 公开可见，类似 Bitcoin 地址 | 只有交易所要求时才使用；资金到账后，再在钱包内将其转入屏蔽地址 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**屏蔽或统一地址**

在链上隐藏接收方和金额

*操作建议：* 只要交易所支持，就使用此地址

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**透明地址**

公开可见，类似 Bitcoin 地址

*操作建议：* 只有交易所要求时才使用；资金到账后，再在钱包内将其转入屏蔽地址

</div>

</div>

先提一小笔，等它到账后再转剩余的部分。

这段视频展示了操作步骤。视频中使用的是钱包的旧名称 Zashi，现在它叫作 ZODL。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. 发送屏蔽交易

ZEC 存入钱包后，你就可以发送屏蔽支付。屏蔽交易会隐藏发送方、接收方和金额。先发送一笔小额测试款，确认到账后再发送较大金额。[交易](/using-zcash/transactions)页面介绍了如何发送和接收。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Useful Tips when using Zcash"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. 加入社区

[Zcash 社区论坛](https://forum.zcashcommunity.com/)是社区讨论 Zcash 相关一切事务的地方，此外还有一个[Discord 服务器](https://discord.gg/zcash)。讨论内容可能涉及技术细节，但欢迎新手加入，也欢迎提问。

## 常见错误

- **把 ZEC 留在交易所。** 密钥由交易所掌管。请提币到自己的钱包。
- **丢失助记词。** 没有助记词就无法恢复。切勿分享，也不要截图保存。
- **第一次就发送大额支付。** 先发送小额款项，并确认到账。
- **误发到透明地址。** 透明支付是公开的。需要隐私时，请使用屏蔽地址或统一地址。
- **将资金留在透明地址。** 资金到账后，请尽快将其转入屏蔽地址。

## 接下来可以了解

- [Zcash 基础知识](/start-here/what-is-zec-and-zcash)：开始前先了解 ZEC 和 Zcash 是什么
- [屏蔽池](/using-zcash/shielded-pools)：了解屏蔽交易为何重要
- [统一地址](/zcash-tech/unified-addresses)：一种地址支持多种接收方类型
- [viewing key](/zcash-tech/viewing-keys)：分享交易记录，而不交出资金控制权

## 相关页面

- [购买 ZEC](/using-zcash/buying-zec)：获取 ZEC 的方式
- [钱包](/using-zcash/wallets)：按功能和平台比较所有 Zcash 钱包
- [交易](/using-zcash/transactions)：了解如何私密地发送和接收 ZEC
