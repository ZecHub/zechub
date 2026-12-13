<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 谁能看到你的Zcash Payment？

## 首先要明白的一件事

在大多数 blockchain 上，你根本无从选择。你发送的一切都是公开的，永远如此，任何查看的人都能看到。

Zcash 则给了你一个选择。这个选择需要做两次：**一次是在你挑选要发往哪个地址的时候，另一次是在你决定把读取你历史记录的密钥交给谁的时候。**

下面的图涵盖了这两者。

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## 选择一：发往哪个地址

每一笔Zcash payment都在两个地址之间移动，而每个地址都可以是透明或屏蔽的。这就形成了 4 条路径，每条泄露的信息量都不同。

<div className="hidden md:block">

| 从 | 到 | 发送方 | 接收方 | 金额 |
| --- | --- | --- | --- | --- |
| 透明 | 透明 | 公开 | 公开 | 公开 |
| 透明 | 屏蔽 | 公开 | 隐藏 | 公开 |
| 屏蔽 | 透明 | 隐藏 | 公开 | 公开 |
| 屏蔽 | 屏蔽 | 隐藏 | 隐藏 | 隐藏 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**透明到透明**

发送方：公开

接收方：公开

金额：公开

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**透明到屏蔽**

发送方：公开

接收方：隐藏

金额：公开

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**屏蔽到透明**

发送方：隐藏

接收方：公开

金额：公开

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**屏蔽到屏蔽**

发送方：隐藏

接收方：隐藏

金额：隐藏

</div>

</div>

无论哪种情况，手续费都是公开的。

规律比看起来更简单：**任何与透明地址发生接触的内容都会变成公开的。**一笔全程都停留在屏蔽池内部的支付，除了手续费之外不会泄露任何信息。

这一点在你从交易所提款时最为重要。许多交易所只发送到透明地址，所以这笔提款是公开的。资金一到账，就自己先把它屏蔽，然后再去花费。

想更深入地了解浏览器究竟能读到哪些内容，请参阅[区块链浏览器能看到什么](/zcash-tech/what-a-block-explorer-can-see)。

---

## 选择二：谁获得密钥

永远无法解除的隐私并没有用。有时你需要向会计、审计员或税务机关证明某些事情。Zcash 能在不要求你交出控制权的前提下处理这件事。

<div className="hidden md:block">

| 密钥 | 它能做什么 | 谁可以获得 |
| --- | --- | --- |
| **花费密钥** | 能看到一切并转移资金。这就是钱本身。 | 无人。它始终留在你手中，无论出于任何理由都绝不分享。 |
| **Full Viewing Key** | 只读。显示收入和支出的活动及余额，但一个 zatoshi 都无法花费。 | 审计员或会计。 |
| **Incoming Viewing Key** | 范围更窄：只显示正在到达的支付。 | 需要确认存款已到账的交易所或商家，同时花费密钥始终保管在从不接触互联网的硬件上。 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**花费密钥**

能看到一切并转移资金。这就是钱本身。

*谁可以获得：* 无人。它始终留在你手中，无论出于任何理由都绝不分享。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

只读。显示收入和支出的活动及余额，但一个 zatoshi 都无法花费。

*谁可以获得：* 审计员或会计。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

范围更窄：只显示正在到达的支付。

*谁可以获得：* 需要确认存款已到账的交易所或商家，同时花费密钥始终保管在从不接触互联网的硬件上。

</div>

</div>

顺序很重要。给出能胜任这项工作的最窄的密钥，而不是你碰巧拥有的最宽的密钥。

---

## 初学者容易忽略的部分

**Viewing key 无法被撤销。**没有 "撤销分享" 按钮。一旦某人拥有了它，只要那个地址还存在，他们就能读取该地址。如果你需要切断访问权限，就把资金转移到一个新地址。

**即使在一笔完全屏蔽的支付中，手续费也是公开的。**金额被隐藏了，手续费却没有。

**公开就是永久。**链今天展示的任何东西，20 年后依然会展示。在一笔支付*发送之后*才决定屏蔽它，是你做不到的事。

---

## 付诸实践

- 使用默认就屏蔽的钱包，例如 [ZODL](https://zodl.com) 或 [Zingo!](https://www.zingolabs.org/)。
- 资金从交易所一到账就屏蔽，然后再花费。
- 只要接收方支持屏蔽地址，就支付到屏蔽地址。
- 在分享 viewing key 之前，先问哪个密钥是能回答所提问题的最小密钥。

---

## 资源

- [解读 viewing key（Electric Coin Company）](https://electriccoin.co/blog/explaining-viewing-keys/)
- [选择性披露与 viewing key（Electric Coin Company）](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310：Viewing keys](https://zips.z.cash/zip-0310)
- [Zcash 技术如何运作](https://z.cash/technology/)

## 相关页面

- [Zcash 基础](/start-here/what-is-zec-and-zcash)
- [Zcash 新用户指南](/start-here/new-user-guide)
- [区块链浏览器能看到什么](/zcash-tech/what-a-block-explorer-can-see)
- [Viewing keys](/zcash-tech/viewing-keys)
- [交易](/using-zcash/transactions)

---

*如果你想为这个 wiki 页面添加内容或提出修改建议，请前往 [ZecHub 的 GitHub 仓库](https://github.com/ZecHub/zechub) 并提交一个 pull request。*
