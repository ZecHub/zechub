<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash价值池

## TL;DR

- Zcash有**5个价值池**：透明池、Sprout、Sapling、Orchard和Ironwood。
- **Ironwood**是最新的屏蔽池。它于2026年7月28日在区块3,428,143随NU6.3激活，新的屏蔽价值会进入其中。
- **Orchard**仅可花费：不能再有新价值进入，已有资金仍可花费，也可以迁移到Ironwood。
- **Sapling**（以`zs`开头的地址）仍然可用，并受到广泛支持。
- **Sprout**是2016年的原始屏蔽池。较新的钱包主要支持Sapling和Ironwood。
- **透明**地址（`t...`）的运作方式与Bitcoin相同：所有信息都是公开的。
- 在不同池之间转移价值会公开显示，并由turnstile进行统计。隐私性最高的支付会留在屏蔽池内。

## 什么是价值池？

Zcash将资金保存在称为**价值池**的独立账目系统中。每个池都有自己的密码学规则和隐私属性。协议会跟踪每个池中的价值，并检查池之间的每次转移，因此一个池中的漏洞无法在另一个池中创造新币。

| 池 | 隐私 | 说明 |
| --- | --- | --- |
| 透明池 | 无 | 与Bitcoin类似，公开可见。地址以`t`开头。 |
| Sprout | 屏蔽 | 最初的池，于2016年10月28日上线。 |
| Sapling | 屏蔽 | 于2018年10月28日推出。地址以`zs`开头。 |
| Orchard | 屏蔽 | 于2022年5月31日随NU5激活。Ironwood之后仅可花费。 |
| Ironwood | 屏蔽 | 于2026年7月28日随NU6.3激活。新的屏蔽价值会进入其中。 |

你很少需要自行选择池。**统一地址**（`u1...`）包含多个接收方，你的钱包会为每笔支付选择合适的池。

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
图1：截至2025年10月29日的3个屏蔽池（Sprout、Sapling和Orchard），当时Ironwood尚未激活

## 各个池

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood于2026年7月28日在区块3,428,143激活，是NU6.3网络升级的一部分。

之所以创建它，是因为2026年5月在Orchard的证明系统中发现了一个漏洞。没有证据表明该漏洞曾被利用，但这个缺陷意味着仅凭证明无法证明屏蔽资金总量正确。网络没有就地修补，而是创建了一个采用修正电路的新池，并通过turnstile转移价值，对每枚币进行公开统计。这样的账目记录恢复了屏蔽资金总量有充分支持的保证。

Ironwood沿用了Orchard的Action模型和Halo 2证明，因此日常使用方式相同。有两项变化：

- 交易采用v6格式。
- Ironwoodnote在[ZIP 2005](https://zips.z.cash/zip-2005)下**可通过量子计算恢复**：即使未来的量子计算机破解了当今的密码学，链上的币记录仍可恢复。这是一条恢复途径，并不代表具备抗量子能力，也不适用于较早的池。

你不需要新地址。[Ironwood](/zcash-tech/ironwood)介绍了此次网络升级的具体内容。

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
图2：截至2025年10月29日的Orchard池，当时Ironwood尚未激活

Orchard于2022年5月31日随NU5网络升级激活。它引入了[屏蔽协议](/zcash-tech/orchard)，无需可信设置，并采用**Actions**，而非分别处理屏蔽输入和输出；它也因此成为统一地址使用的主要池。

Ironwood激活后，**Orchard仅可花费**。不能再有新价值进入其中。已有资金仍可花费，并会通过turnstile转入Ironwood。钱包会处理这项转移，而且大多数钱包允许你控制转移速度。每次从Orchard转出的金额都会显示在blockchain上，因此钱包如何拆分转移金额并安排时间，会影响隐私。

如果你持有Orchard资金，请参阅[Ironwood](/zcash-tech/ironwood)，了解迁移对实际使用的影响。

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
图3：截至2025年10月29日的Sapling池，当时Ironwood尚未激活

[Sapling](https://z.cash/upgrade/sapling)于2018年10月28日推出。它让屏蔽交易的创建速度足以满足日常使用；此前，Sprout交易的创建过程缓慢且复杂。

Sapling带来的变化：

- 创建屏蔽交易的速度大幅提升。
- 引入viewing key，让你可以展示转入和转出的活动，而不暴露花费密钥。
- 提供独立密钥，让硬件钱包可以为屏蔽交易签名。

Sapling地址以`zs`开头。Orchard仅可花费并不影响Sapling：它仍可接收资金，屏蔽钱包也支持它。

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
图4：截至2025年10月29日的Sprout池，当时Ironwood尚未激活

Sprout是第一个开放、无需许可的零知识隐私协议。它于2016年10月28日上线，地址以`zc`开头。这个名称强调了软件尚处于早期阶段，仍在发展中。

Sprout也是[缓慢启动挖矿期](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/)使用的池，这段时期影响了早期ZEC的分配方式。

随着屏蔽功能的使用增加，Sprout在速度、隐私和扩容方面的局限逐渐显现，因此后来进行了Sapling升级。如果你仍持有Sprout资金，请使用支持该池的钱包，将资金转入较新的池。

<h3 id="transparent" class="text-3xl font-bold my-4">透明池</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
图5：截至2025年10月29日的透明池，当时Ironwood尚未激活

透明池不具备隐私性。其地址以`t`开头，交易运作方式与Bitcoin相同：支持多重签名，地址公开，发送方、接收方和金额都会显示在blockchain上。

许多中心化交易所使用透明地址进行ZEC存款和提现，因此只要支付涉及这类地址，该部分记录就是公开的。创建屏蔽交易需要比透明交易更多的计算，因此一些服务仍选择使用透明地址。

## 在池之间转移价值

| 转移方式 | 名称 | 隐私 |
| --- | --- | --- |
| 屏蔽池到屏蔽池 | z to z | 隐私性最高。发送方、接收方和金额均保持隐藏。 |
| 屏蔽池到透明池 | 解除屏蔽 | 链上可见金额和透明接收方。 |
| 透明池到屏蔽池 | 屏蔽 | 透明一侧的信息可见，转移金额也可见。 |
| 透明池到透明池 | t to t | 完全公开。 |

要获得强隐私保护，请将资金留在屏蔽池中，并尽可能采用屏蔽池到屏蔽池的方式发送。

## Orchard到Ironwood

Orchard不再接受新的存入资金，其中已有的价值会通过turnstile转入Ironwood。你可以在[ironwood.live](https://ironwood.live/)查看统计总量。

对你来说，这意味着：

1. **新的屏蔽活动**会自动进入Ironwood。你无需操作。
2. **已有的Orchard资金**需要迁移。支持Ironwood的钱包会替你处理，通常会分阶段进行。
3. **Sapling不受影响。**只有Orchard不再接受新资金。
4. **turnstile会统计每次转移**，从而证明整个过程中没有凭空创造出币。

> **关于隐私的一点说明。**turnstile会公开记录池之间转移的*金额*及其所在区块高度。发送方和接收方仍然隐藏，但特殊金额可能会被关联到你。因此，钱包会采用常见面额分阶段迁移，而不是一次转移一个容易辨认的整笔余额。让钱包控制转移速度，并考虑使用Tor或VPN，避免你的IP地址与转移金额相关联。

参阅[The Turnstile](/zcash-tech/the-turnstile)，了解账目记录的运作方式。

## 常见错误

- **从t地址发送到t地址。**这种交易完全公开。请先将资金转入屏蔽池。
- **以为Orchard仍可接收资金。**自2026年7月28日起，它仅可花费。价值可以转出，但不能再有新价值进入。
- **混淆Sapling和统一地址。**Sapling地址以`zs`开头。统一地址以`u1`开头并包含多个接收方，因此支付进入哪个池取决于该地址包含哪些接收方。
- **将资金留在Sprout中。**请将资金转入较新的池。
- **以为迁移不会留下痕迹。**通过turnstile转移的金额是公开的，但发送方和接收方不会公开。
- **以为屏蔽操作完全私密。**屏蔽资金的行为会在链上公开显示。屏蔽池内之后发生的情况则不会公开。

## 相关页面

- [Ironwood](/zcash-tech/ironwood)：创建最新池的网络升级
- [The Turnstile](/zcash-tech/the-turnstile)：如何审计池之间的价值转移
- [钱包](/using-zcash/wallets)：哪些钱包支持哪些池
- [交易](/using-zcash/transactions)：如何发送屏蔽交易
- [购买ZEC](/using-zcash/buying-zec)：在使用ZEC的池之前如何获取它
- [zk-SNARKs](/zcash-tech/zk-snarks)：屏蔽池背后的密码学
- [Zcash基础](/start-here/what-is-zec-and-zcash)：关于Zcash隐私的背景介绍
