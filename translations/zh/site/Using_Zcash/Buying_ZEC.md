<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Buying_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>


# 获取 Zcash


## 简要说明

- 你可以在**交易所**（托管 [custodial]）购买 ZEC，通过**兑换**服务（非托管）获取，或通过**挖矿** [mining] 获得。
- 确认交易所会将你的提现发送到哪里：有些会发送到屏蔽 [shielded] 地址，许多则只支持**透明**地址。
- 如果你收到的 ZEC在透明地址上，请在到账后尽快在你的**钱包** [wallet] 内将其屏蔽。
- 你不必拥有一整枚 ZEC。ZEC可以细分，因此你可以买一小部分。
- 先从少量开始，并确认到账后再转移更多。

## 获取 ZEC的方式

<div className="hidden md:block">

| 方式 | 内容 | 查看位置 |
| --- | --- | --- |
| 托管交易所 | 创建账户、购买 ZEC并提现。提现前，你的币由交易所持有 | [托管交易所](/using-zcash/custodial-exchanges) |
| 非托管兑换 | 无需创建账户，即可将其他币兑换为 ZEC，并将 ZEC发送到你自己的钱包 | [非托管交易所](/using-zcash/non-custodial-exchanges) |
| 中心化兑换服务 | 收取手续费，将一种币兑换为另一种币的服务 | [中心化兑换](/using-zcash/centralized-swaps) |
| 挖矿 | 运行挖矿硬件以赚取 ZEC。这通常超出大多数人的能力范围 | [Zcash 挖矿指南](/using-zcash/zcash-mining-guide) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**托管交易所**

创建账户、购买 ZEC并提现。提现前，你的币由交易所持有。

[托管交易所](/using-zcash/custodial-exchanges)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**非托管兑换**

无需创建账户，即可将其他币兑换为 ZEC，并将 ZEC发送到你自己的钱包。

[非托管交易所](/using-zcash/non-custodial-exchanges)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**中心化兑换服务**

收取手续费，将一种币兑换为另一种币的服务。

[中心化兑换](/using-zcash/centralized-swaps)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**挖矿**

运行挖矿硬件以赚取 ZEC。这通常超出大多数人的能力范围。

[Zcash 挖矿指南](/using-zcash/zcash-mining-guide)

</div>

</div>

不同服务支持的币种、国家或地区、手续费及提现选项各不相同，并且会随时间变化。购买前请查看服务提供方的网站。

## 兑换服务和去中心化交易所

这些服务允许你无需创建账户，即可将其他币兑换为 ZEC。其中许多服务会将币发送到透明地址，因此请计划在到账后将 ZEC屏蔽。更多信息请参阅[非托管交易所](/using-zcash/non-custodial-exchanges)。

![dex](/content-images/bfe2e9cf-2def-4593-b790-152e14b23da3-f94f97c7e6.webp)

## 选择钱包

提现前，你需要一个收款地址。这些钱包是不错的入门选择。[钱包](/using-zcash/wallets)页面对它们进行了比较。

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

## 购买前

1. **检查你选择的钱包。** 优先选择在 pool 中列出 Sapling或 Ironwood的钱包。
2. **如果服务支持，请复制一个屏蔽地址。** 屏蔽地址或统一地址可以让提现保持私密。
3. **否则，请使用透明地址**，并在之后将资金屏蔽。透明地址是公开的，因此在你将资金屏蔽之前，这笔存款会显示在链上。

## 收到 ZEC后

- 打开钱包，找到**屏蔽资金**或类似选项。
- 等待屏蔽交易 [transaction] 确认。屏蔽操作会显示在链上，但之后在屏蔽 pool 内发生的情况则不会。
- 先发送一笔小额屏蔽支付进行测试，然后再转移较大金额。

以下视频展示了操作步骤。第一个视频使用了钱包的旧名称 Zashi，现在的名称是 ZODL。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zodl：购买 Zcash并立即屏蔽"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="盘点所有 Zcash屏蔽钱包"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 常见错误

- **有屏蔽地址可用，却提现到透明地址。** 如果服务支持，请使用屏蔽地址或统一地址。
- **将 ZEC留在透明地址上。** 到账后立即将其屏蔽。
- **将 ZEC留在交易所。** 交易所持有密钥。请将资金提现到自己的钱包。
- **一开始就购买大量币。** 先从少量开始，并确认整个流程正常。
- **轻信 wiki 页面上的列表。** 服务信息会发生变化。请在服务提供方的网站上确认其支持你的国家或地区、币种和提现类型。

## 相关页面

- [钱包](/using-zcash/wallets)：提现前选择钱包
- [托管交易所](/using-zcash/custodial-exchanges)：上线 ZEC的交易所
- [非托管交易所](/using-zcash/non-custodial-exchanges)：无需账户即可兑换
- [屏蔽池](/using-zcash/shielded-pools)：了解屏蔽提现为何重要
- [新手指南](/start-here/new-user-guide)：完整的新手入门清单
