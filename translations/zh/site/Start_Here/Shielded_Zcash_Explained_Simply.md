<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 屏蔽Zcash，简明解读

## 简要说明

- 在透明的 blockchain 上，任何人都能查询一个地址、查看余额并追踪资金流向。屏蔽Zcash会隐藏**发送方、接收方和金额**，网络仍能验证每笔支付是否有效。
- 地址会告诉你自己使用的是哪一类：`t`是公开的，`u1`和`zs`是屏蔽的。
- 屏蔽ZEC存放在 **pool** 中。目前主要的 pool 是 **Ironwood**。Orchard只能支出，资金正在迁移到Ironwood。
- 你不必选择 pool。分享一个统一地址（`u1...`），钱包会处理其余事项。
- 来自交易所的ZEC通常是透明的。**先将它屏蔽，再进行支出。**
- 手续费很低，按操作设定，人人都能看到，即使是完全屏蔽的支付也一样。

---

## 适合哪些人

- 想了解自己的资金是否私密的ZEC持有者
- 曾从交易所提取ZEC，但不确定隐私状况发生了什么变化的人
- 需要一个页面链接给读者和版主，再引导他们查看更深入内容的人

<br/>

## "屏蔽"是什么意思

在透明的 blockchain 上，每笔交易都会留下公开记录。任何人都能查询一个地址、查看其中的金额，并追踪资金来自哪里、之后流向何处。支付完成后，这条记录仍会一直公开。

Zcash让你有选择。**透明**ZEC的运作方式类似 Bitcoin，任何人都能用区块浏览器追踪。**屏蔽**ZEC会对公众隐藏发送方、接收方和金额。

网络仍需确认两件事：发送方确实拥有这些资金，而且这些资金没有被重复支出。Zcash使用[零知识证明](/zcash-tech/zk-snarks)来验证。每笔屏蔽支付都附带一份证明，表明它遵循规则；网络可以验证这份证明，而无需查看支付内容。这种隐私并非来自混币器或第三方服务，而是内置于协议之中。

<br/>

## 地址会告诉你自己使用的是哪一类

| 地址前缀 | 地址类型 | 私密吗？ |
|---|---|---|
| `u1` | 统一地址。一个地址可容纳多个接收地址，包括屏蔽地址 | 是，前提是从屏蔽余额支付 |
| `zs` | Sapling屏蔽地址 | 是 |
| `t` | 透明地址 | 否。运作方式类似 Bitcoin |
| `tex1` | 透明交易所（TEX）地址，部分交易所用于收款 | 否。向该地址付款会公开 |

尽可能分享你的统一地址。向它付款的钱包会选择其支持的最佳接收地址，因此你无需考虑 pool。

了解更多，请参阅[统一地址](/using-zcash/unified-addresses)、[TEX 地址](/using-zcash/transparent-exchange-addresses)和[谁能看到你的Zcash payment？](/start-here/who-can-see-your-zcash-payment)。

<br/>

## 屏蔽ZEC存放在哪里：各个 pool

Zcash将资金存放在不同的**价值 pool**中。每个 pool 都有自己的密码学机制，网络会追踪各个 pool 中存放的价值总量。

| Pool | 状态 | 对你意味着什么 |
|---|---|---|
| **Ironwood** | 当前主要的屏蔽 pool，自 2026 年 7 月 28 日起上线（NU6.3） | 新的屏蔽ZEC会进入这里。当前的钱包会自动使用它 |
| **Orchard** | 自Ironwood起仅可支出 | 资金可以转出，但不能再有新资金转入。使用钱包的迁移流程将它们转移到Ironwood |
| **Sapling** | 仍在使用 | `zs`地址仍可使用，许多钱包也仍支持它们 |
| **Sprout** | 已停用 | 2016 年最初的 pool。自NU7起，Sprout资金无法再通过 Mainnet 转移 |
| **透明** | 活跃 | 公开，类似 Bitcoin |

为什么要建立新的 pool？2026 年 5 月，一位研究人员在Orchard的证明系统中发现了一个缺陷。没有证据表明该缺陷曾被利用，但网络仍基于修正后的电路建立了Ironwood。每枚转入Ironwood的币都会经过一个名为 turnstile 的公开检查点，因此任何人都能确认没有ZEC被伪造。

如需全面了解，请参阅[Zcash价值 pool](/using-zcash/shielded-pools)和[Ironwood](/zcash-tech/ironwood)。

<br/>

## 如何屏蔽你的ZEC

**如果你的交易所支持屏蔽提款：**直接将`u1`提至钱包中的地址。你的ZEC收到时就是屏蔽状态。

**如果你的交易所只支持向透明地址发送：**先将资金提至钱包的透明地址，然后屏蔽这些资金。[ZODL](https://zodl.com)和[Zingo!](https://www.zingolabs.org/)等钱包可以屏蔽转入的透明资金，其中一些还会自动屏蔽。请在支出任何资金之前完成此操作。

**如果你仍在Orchard中持有资金：**使用钱包内置的迁移功能，将资金转移到Ironwood。

若要查看哪些交易所支持哪些地址类型，请参阅[托管交易所](/using-zcash/custodial-exchanges)。分步骤视频请参阅[如何私密地使用ZEC](/guides/using-zec-privately)。如果你要恢复旧钱包，请参阅[资金恢复](/using-zcash/recovering-funds)。

<br/>

## 手续费简述

Zcash手续费不取决于你发送的金额，而取决于一笔交易包含多少个称为**逻辑操作**的组成部分。这项规则来自[ZIP 317](https://zips.z.cash/zip-0317)。

自区块 3,590,000（2026 年 11 月 19 日）起，根据[ZIP2009](https://zips.z.cash/zip-2009)，每个操作的手续费为 **1,000 zatoshis**。一笔简单支付需支付 2,000 zatoshis，即 0.00002 ZEC。组成部分更多的交易手续费也更高。例如，合并许多笔小额转入支付的钱包，需要为每笔支付付费。

让钱包设置手续费，并保持钱包更新。手动设置的手续费可能会泄露你使用的钱包软件。详情请参阅[Zcash手续费](/using-zcash/transactions#zcash-fees)。

<br/>

## 常见的隐私泄露错误

- **直接从透明余额支出。**交易所提款通常会进入`t`地址。从那里支出的任何资金都是公开的。请先将其屏蔽。
- **以为所有付到统一地址的支付都是私密的。**如果发送方只能发送透明的ZEC，资金就会进入你的透明接收地址，这笔支付也会公开。之后再将其屏蔽。
- **屏蔽后又取消屏蔽同一笔金额。**当ZEC转入或转出屏蔽 pool 时，金额会公开。如果 3.17 ZEC转入，一个小时后又有 3.17 ZEC转出，观察者就能将两者关联起来。
- **一次性明显地转移Orchard资金。**每次从Orchard转出都会显示金额。让钱包分批并分时迁移资金。
- **把同一个地址给所有人。**给你付款的两个人可以互相核对信息。为每位发送方提供钱包生成的新统一地址。
- **随意分享 viewing key。**viewing key 无法撤回。任何持有它的人都能在该地址存在期间读取其信息。
- **发布截图。**截图中的余额、完整地址、备忘录和二维码会破坏屏蔽功能所提供的保护。
- **忘记公开信息会永久保留。**付款发出后，你无法再让它变成私密。

<br/>

## 实际操作

1. 从[钱包列表](/using-zcash/wallets)中选择支持Ironwood且默认启用屏蔽功能的钱包。
2. 将ZEC接收到统一（`u1`）地址。
3. 如果ZEC进入透明地址，请在支出前将其屏蔽。
4. 只要对方有屏蔽地址或统一地址，就尽量向这些地址付款。
5. 使用钱包的迁移流程，将任何Orchard余额转移到Ironwood。

<br/>

## 相关页面

- [谁能看到你的Zcash payment？](/start-here/who-can-see-your-zcash-payment)
- [Zcash价值 pool](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [统一地址](/using-zcash/unified-addresses)
- [交易与手续费](/using-zcash/transactions)
- [如何私密地使用ZEC](/guides/using-zec-privately)
- [可互换性，简明解读](/start-here/fungibility-explained-simply)
- [钱包](/using-zcash/wallets)
