<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash 价值池

## TL;DR

- Zcash 有 **5 个价值池 [value pools]**：透明、Sprout、Sapling、Orchard 和 Ironwood。
- **Ironwood** 是最新的屏蔽池 [shielded pool]。它于 2026 年 7 月 28 日在区块 [block] 3,428,143 随 NU6.3 激活，新的屏蔽价值会进入该池。
- **Orchard** 是**仅可花费**的：不能再有新的价值进入，已有资金仍可花费，并迁移到 Ironwood。
- **Sapling**（以 `zs` 开头的地址 [address]）仍可使用，并得到广泛支持。
- **Sprout** 是 2016 年推出的首个屏蔽池。较新的钱包 [wallet] 主要支持 Sapling 和 Ironwood。
- **透明**地址（`t...`）的运作方式与 Bitcoin 相同：所有信息都是公开的。
- 在不同池之间转移价值是公开的，并由 turnstile 统计。隐私性最强的支付 [payment] 始终留在屏蔽池内。

## 什么是价值池？

Zcash 将资金存放在称为**价值池**的独立记账系统中。每个池都有自己的密码学规则和隐私属性。协议会跟踪每个池中的价值，并检查池间的每次转移，因此某个池中的漏洞无法在另一个池中凭空创造代币。

| pool | 隐私 | 说明 |
| --- | --- | --- |
| 透明 | 无 | 与 Bitcoin 类似，是公开的。地址以 `t` 开头。 |
| Sprout | 屏蔽 | 最初的池，于 2016 年 10 月 28 日推出。 |
| Sapling | 屏蔽 | 于 2018 年 10 月 28 日推出。地址以 `zs` 开头。 |
| Orchard | 屏蔽 | 于 2022 年 5 月 31 日随 NU5 激活。Ironwood 之后仅可花费。 |
| Ironwood | 屏蔽 | 于 2026 年 7 月 28 日随 NU6.3 激活。新的屏蔽价值会进入该池。 |

你很少需要自己选择池。**统一地址 [unified address]**（`u1...`）会打包多个接收端，而你的钱包会为每笔支付选择合适的池。

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
图 1：截至 2025 年 10 月 29 日的 3 个屏蔽池（Sprout、Sapling 和 Orchard），当时 Ironwood 尚未激活

## 各个池

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood 于 2026 年 7 月 28 日在区块 3,428,143 激活，作为 NU6.3 网络升级 [network upgrade] 的一部分。

它的诞生源于 2026 年 5 月在 Orchard 的证明 [proof] 系统中发现了一个漏洞。没有证据表明该漏洞曾被利用，但这一缺陷意味着仅凭证明无法确保屏蔽供应量是可靠的。网络没有原地修补，而是创建了一个采用修正电路的新池，并通过 turnstile 转移价值，同时公开统计每枚代币。这样的记账方式恢复了屏蔽供应量完全有储备支持的保证。

Ironwood 复用了 Orchard 的 Action 模型和 Halo 2 证明，因此在日常使用中表现相同。它有两项新特性：

- 交易 [transaction] 使用 v6 格式。
- Ironwood note 可在 [ZIP 2005](https://zips.z.cash/zip-2005) 下**通过量子计算恢复**：如果未来的量子计算机破解了当今的密码学，链上的记录仍可恢复。这是一种恢复路径，而非抗量子能力，并不适用于较早的池。

你不需要新地址。有关这次升级本身，请参阅 [Ironwood](/zcash-tech/ironwood)。

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
图 2：截至 2025 年 10 月 29 日的 Orchard 池，当时 Ironwood 尚未激活

Orchard 于 2022 年 5 月 31 日随 NU5 网络升级激活。它引入了一种无需可信设置的屏蔽协议，采用 **Actions**，而不是分别处理屏蔽输入和输出，并成为统一地址使用的主要池。

Ironwood 激活后，**Orchard 仅可花费**。不能再有新的价值进入。已有资金仍可花费，并通过 turnstile 转移到 Ironwood。钱包会处理转移，大多数钱包还允许你控制转移速度。每次从 Orchard 转出的金额都会显示在 blockchain 上，因此钱包如何拆分金额以及何时转移都会影响隐私。

如果你持有 Orchard 资金，请参阅 [Ironwood](/zcash-tech/ironwood)，了解这次迁移在实际中的影响。

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
图 3：截至 2025 年 10 月 29 日的 Sapling 池，当时 Ironwood 尚未激活

[Sapling](https://z.cash/upgrade/sapling) 于 2018 年 10 月 28 日推出。它让屏蔽交易的创建速度快到足以满足日常使用；相比之下，Sprout 交易创建起来又慢又复杂。

Sapling 带来的改进：

- 创建屏蔽交易的速度大幅提升。
- 提供 viewing keys，让你可以展示收款和付款活动，而不暴露花费密钥 [spending key]。
- 提供独立密钥，让硬件钱包 [hardware wallet] 可以为屏蔽交易签名。

Sapling 地址以 `zs` 开头。Sapling 不受 Orchard 仅可花费的影响：它仍可接收资金，屏蔽钱包也支持它。

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
图 4：截至 2025 年 10 月 29 日的 Sprout 池，当时 Ironwood 尚未激活

Sprout 是首个开放、无需许可的零知识隐私协议。它于 2016 年 10 月 28 日推出，其地址以 `zc` 开头。这个名称强调当时的软件还很年轻，仍在不断发展。

Sprout 也是 [挖矿缓启动时期](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/) 使用的池，这一时期影响了早期 ZEC 的分配方式。

随着屏蔽功能的使用日益增多，Sprout 被证明速度较慢，隐私和扩容能力也有限，因此促成了 Sapling 升级。如果你仍持有 Sprout 资金，请使用支持它的钱包，将资金转入较新的池。

<h3 id="transparent" class="text-3xl font-bold my-4">透明</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
图 5：截至 2025 年 10 月 29 日的透明池，当时 Ironwood 尚未激活

透明池没有隐私保护。其地址以 `t` 开头，交易的运作方式与 Bitcoin 相同：支持多重签名，地址公开，发送方、接收方和金额都会显示在 blockchain 上。

许多中心化交易所使用透明地址进行 ZEC 充值和提现，因此，凡是涉及这类地址的支付，在对应的一侧都是公开的。与透明交易相比，创建屏蔽交易需要更多计算，因此有些服务仍会选择使用透明地址。

## 在不同池之间转移价值

| 转移方式 | 名称 | 隐私 |
| --- | --- | --- |
| 屏蔽到屏蔽 | z 到 z | 隐私性最强。发送方、接收方和金额都保持隐藏。 |
| 屏蔽到透明 | 解除屏蔽 | 金额和透明接收方会在链上公开。 |
| 透明到屏蔽 | 屏蔽 | 透明一侧的信息和转移金额都会公开。 |
| 透明到透明 | t 到 t | 完全公开。 |

要获得强隐私保护，请将资金保留在屏蔽池中，并尽可能采用屏蔽到屏蔽的方式发送。

## 从 Orchard 迁移到 Ironwood

Orchard 不再接受新的存入资金，已有价值会通过 turnstile 转移到 Ironwood。你可以在 [ironwood.live](https://ironwood.live/) 查看总额变化。

这对你意味着：

1. **新的屏蔽活动**会自动进入 Ironwood。你无需采取任何操作。
2. **已有的 Orchard 资金**需要迁移。支持 Ironwood 的钱包会为你处理，通常会分阶段完成。
3. **Sapling 不受影响。**只有 Orchard 被封闭。
4. **turnstile 会统计每次转移**，以此证明沿途没有凭空创造代币。

> **关于隐私的一点提醒。** turnstile 会公开池间转移的*金额*和区块高度。发送方和接收方仍然隐藏，但如果金额很特别，就可能被关联到你。因此，钱包会使用标准面额分阶段迁移，而不是一次性转移容易识别的整笔余额。让钱包决定迁移速度，并考虑使用 Tor 或 VPN，避免你的 IP 地址与转移金额相关联。

请参阅 [The Turnstile](/zcash-tech/the-turnstile)，了解记账方式。

## 常见误区

- **从 t 地址向另一个 t 地址发送。**这会完全公开。请先将资金屏蔽。
- **以为 Orchard 仍可接收资金。**自 2026 年 7 月 28 日起，它仅可花费。价值可以转出，但不能再转入新价值。
- **混淆 Sapling 和统一地址。**Sapling 地址以 `zs` 开头。统一地址以 `u1` 开头，并打包多个接收端，因此支付进入哪个池取决于该地址包含哪些接收端。
- **把资金留在 Sprout。**请将它们转入较新的池。
- **以为迁移不会被发现。**即使发送方和接收方并不公开，通过 turnstile 转移的金额仍然公开。
- **以为屏蔽过程完全私密。**屏蔽操作本身会在链上公开。之后在屏蔽池内发生的事情则不会公开。

## 相关页面

- [Ironwood](/zcash-tech/ironwood)：创建最新池的升级
- [The Turnstile](/zcash-tech/the-turnstile)：如何审计池间的价值转移
- [Wallets](/using-zcash/wallets)：哪些钱包支持哪些池
- [Transactions](/using-zcash/transactions)：如何发送屏蔽交易
- [购买 ZEC](/using-zcash/buying-zec)：在将 ZEC 用于各个池之前如何获取它
- [zk-SNARKs](/zcash-tech/zk-snarks)：屏蔽池背后的密码学
- [Zcash 基础知识](/start-here/what-is-zec-and-zcash)：Zcash 隐私的背景介绍
