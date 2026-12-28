<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Shielded_Assets.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>
# Zcash 屏蔽资产（Shielded Assets）

## 简要概述

Zcash 屏蔽资产（ZSA）是一项拟议中的协议扩展，可让**除 ZEC 之外的资产**——稳定币、治理代币或任何自定义资产——存在于 Zcash 的屏蔽池中，同时对发送方、接收方和金额保密。

- **它是什么：** 类似 ERC-20 的自定义资产，默认处于屏蔽状态。
- **由谁开发：** [QEDIT](https://qed-it.com/)，由 Zcash Foundation 提供拨款，并与 Electric Coin Company 合作开发。
- **如何制定规范：** [ZIP 226](https://zips.z.cash/zip-0226)（转账和销毁）以及 [ZIP 227](https://zips.z.cash/zip-0227)（发行）。
- **状态：** 尚未在主网上线。NU7 于 2026 年 11 月 6 日激活，但未包含 ZSA：[ZIP 259](https://zips.z.cash/zip-0259) 列出了 NU7 部署的所有内容，其中不包括 ZIP 226 或 ZIP 227。尚未确定 ZSA 的激活日期。
- **手续费：** 无论转移何种资产，手续费始终以 ZEC 支付。

---

## 核心说明

Zcash 屏蔽资产（ZSA）是一项针对 Zcash 协议的拟议改进，可在 Zcash 链上创建、转移和销毁自定义资产。

如果你熟悉Ethereum blockchain 上的 [ERC-20](https://ethereum.org/en/developers/docs/standards/tokens/erc-20/) 代币标准，那么 ZSA 之于 Zcash，就如同 ERC-20 代币之于Ethereum。

Zcash 屏蔽资产可以在 Zcash 区块链上创建自定义代币，使 Zcash 区块链上的屏蔽交易能够为 [ZEC](/guides/using-zec-privately) 以外的代币带来匿名性和隐私保护。

ZSA 的一个重要潜在用途，是在 Zcash 协议上发行稳定币。稳定币是一种将价值锚定于美元或欧元等法定货币的加密货币。目前，流通最广的一些稳定币是 ERC-20 代币，例如 [USDC](https://www.circle.com/en/usdc) 和 [Dai](https://docs.makerdao.com/)。

ZSA 的另一个潜在用途，是发行治理代币。例如，ZecHub（本 wiki 的发布者）是一个去中心化自治组织（DAO），可以创建并向其成员发行 ZSA，用于对提案和治理决策进行投票。

[QEDIT](https://qed-it.com/) 正在开发 ZSA，该项目由 [Zcash Foundation](/zcash-organizations/zcash-foundation) 提供大额拨款，并与 [Electric Coin Company](/zcash-organizations/electric-coin-company) 合作。目前项目仍在开发中。相关进展发布在 Zcash 论坛的 [早期月度讨论帖](https://forum.zcashcommunity.com/t/grant-update-zcash-shielded-assets-monthly-updates/41153)和较新的 [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) 讨论帖中。QEDIT 提交的 [ZSA 拨款申请](https://zcashgrants.org/gallery/25215916-53ea-4041-a3b2-6d00c487917d/33106640/)可在 Zcash Foundation 拨款网站上查看。

---

## 视觉化说明 / 类比

### 密封信封

想象一笔 Zcash 屏蔽交易，就像一个普通的密封信封被投进公共邮箱。任何人都能看到有人投递了一个信封，却没人能看到是谁寄出的、由谁领取，或里面装了什么——而且每个信封看起来都一模一样。

如今，Zcash 网络上的信封只能装一样东西：ZEC。

ZSA 不会改变信封，而是改变**信封里允许装什么**。有了 ZSA，同一个密封信封可以装稳定币、DAO 治理代币或公司的忠诚积分；从外面看，它仍然和网络上的其他信封一模一样。

有一点值得牢记：**无论信封里装着什么，邮资始终以 ZEC 支付。**

### 外部观察者能看到什么

| 观察者能看到…… | Ethereum上的 ERC-20 | Zcash 上的 ZSA |
| --- | --- | --- |
| 谁发送了资产 | 公开 | 屏蔽 |
| 谁收到了资产 | 公开 | 屏蔽 |
| 转移了多少 | 公开 | 屏蔽 |
| 各自的余额 | 公开 | 屏蔽 |
| 资产的总供应量 | 公开 | **公开——这是有意设计的** |
| 手续费的支付货币 | ETH | ZEC |

### 为什么供应量这一行不是问题

ZSA 的精妙之处，体现在表格的最后两行。

ZIP 227 有意让**发行过程保持透明**，以便在链上追踪每种资产的流通供应量。个人持有量和个人支付仍然保密，但已发行代币的总数不会保密。

对稳定币发行方而言，这种组合正是其目标，而不是一种妥协。储备金可以依据公开可验证的供应量进行审计，同时实际使用代币的人仍能对自己的余额和支付保密。

### 一种资产，一个身份

每种资产都有唯一的**资产标识符（Asset Identifier）**，由发行方的发行密钥与资产的文字描述共同生成。不同发行方无法生成相同的标识符；铸造资产或更改资产都需要发行方提供加密授权。用信封来类比：任何人都可以投递信封，但只有拥有特定资产的铸币方才能增发该资产。

---

## 深入了解

### Zebra 上的 ZSA 演示

<div className="my-5 w-full max-w-[720px]">
<iframe src="https://www.youtube.com/embed/1MZMGC9ViyA" title="Zebra 上的 ZSA 演示" className="w-full aspect-video"></iframe>
</div>

**亲自运行演示！**

克隆 zcash-tx-tool 仓库：[https://github.com/QED-it/zcash_tx_tool](https://github.com/QED-it/zcash_tx_tool)

### Zcash 改进提案（ZIP）

- [ZIP 226](https://zips.z.cash/zip-0226)：Zcash 屏蔽资产的转移与销毁
- [ZIP 227](https://zips.z.cash/zip-0227)：Zcash 屏蔽资产的发行
- [ZIP 230](https://zips.z.cash/zip-0230)：版本 6 交易格式

> **关于 ZIP 230 的说明：** ZIP 230 后来已撤回，不会部署。交易版本 6 现在由 [ZIP 229](https://zips.z.cash/zip-0229) 定义。请参阅 [ZIP 230](https://zips.z.cash/zip-0230) 页面顶部的公告。

ZIP 226 定义了 OrchardZSA 协议——这是对 Orchard 协议的扩展，用于承载自定义资产的转移和销毁。ZIP 227 定义了这些资产的创建方式，且必须与 ZIP 226 一起实现。

### 项目进展

以下内容摘自 [OrchardZSA Finalization](https://forum.zcashcommunity.com/t/orchardzsa-finalization/53732) 拨款讨论帖：

| 日期 | 更新 |
|---|---|
| 2025 年 12 月 22 日 | Zcash Community Grants 批准了该提案，并要求每月更新进展 |
| 2026 年 2 月 2 日 | 团队表示，其单节点测试网已完成功能开发，涵盖发行、转移、销毁和 finalize |
| 2026 年 3 月至 4 月 | 对 Orchard 变更的代码审查仍在继续，并针对 ECC 审查者的意见作出回应 |

该讨论帖的最近一次更新日期为 2026 年 4 月 1 日。更新没有给出激活日期，也没有说明 OrchardZSA 与 Ironwood 的关系。Orchard 自 2026 年 7 月 28 日起仅支持花费，因此在依赖任何计划之前，请先查看讨论帖以了解是否有更新。

### ZSA 拨款提案

[QEDIT](https://qed-it.com/) 团队提出了屏蔽资产（ZSA/UDA）提案，计划在 Zcash 区块链上构建通用屏蔽资产。这类资产通常称为用户定义资产（UDA）或 Zcash 屏蔽资产（ZSA）。

借助这项提案，[QEDIT](https://qed-it.com/) 团队计划将 DeFi 引入 Zcash 生态系统，同时让现有 DeFi 生态系统能够使用最先进的隐私技术。在一项投票调查中，团队发起提问，社区则回应称，[通用屏蔽资产（ZSA/UDA）是目前最受期待的功能](https://twitter.com/BenarrochDaniel/status/1428327864034791429)。

这些提案在技术上遵循 [Zcash 改进提案（ZIP）](https://zips.z.cash/zip-0000)规范，并在 ZIP 226 和 ZIP 227 中作出了定义。

1. [ZIP 226](https://zips.z.cash/zip-0226)：Zcash 屏蔽资产的转移与销毁
2. [ZIP 227](https://zips.z.cash/zip-0227)：Zcash 屏蔽资产的发行

---

## 实际影响

**如果你持有或使用 ZEC**

- ZSA 被定义为 Orchard（"OrchardZSA"）的扩展，因此会共用 ZEC 已使用的屏蔽机制。你的钱包必须明确支持 ZSA，才能持有或发送 ZSA。
- 你始终需要留有一些 ZEC。发行和转移 ZSA 的手续费以 ZEC 支付，而不是以资产本身支付。
- 你现有的 ZEC 交易不会受到影响。

**如果你是潜在发行方——例如稳定币、DAO 或公司**

- 发行资产需要与发行密钥绑定的加密授权，因此只有你能铸造自己的资产或更改其属性。
- 你的资产流通供应量可供公众审计，但用户的余额和转账不会公开。对于受监管的发行方来说，这通常正是所需的组合。
- 单笔发行交易可以同时创建多个资产。

**对生态系统的影响**

- 由于每笔 ZSA 手续费都以 ZEC 计价，未来在 Zcash 上发行的任何资产所带来的活动，都会增加对 ZEC 本身的需求。

---

## 常见误解

| 常见说法 | 实际情况 |
| --- | --- |
| "ZSA 今天已经在 Zcash 上线。" | 事实并非如此。NU7 于 2026 年 11 月 6 日激活，但未包含 ZSA：[ZIP 259](https://zips.z.cash/zip-0259) 定义了 NU7，但不包含 ZIP 226 或 ZIP 227。相关工作仍在审查和测试中。 |
| "ZSA 为 Zcash 引入了智能合约。" | ZSA 规定了资产的发行、转移和销毁。它并不是通用的可编程合约层。 |
| "可以用 ZSA 代币本身支付 ZSA 手续费。" | 手续费以 ZEC 支付。 |
| "如果资产处于屏蔽状态，代币供应量也必须保密。" | ZIP 227 有意让发行过程保持透明，以便公开追踪每种资产的供应量。余额和转账仍然保密，但供应量不会。 |
| "ZIP 230 是当前的版本 6 交易格式。" | ZIP 230 已被撤回。版本 6 现在由 ZIP 229 定义。 |

---

## 相关页面

- [Halo](/zcash-tech/halo) — Orchard 背后的证明系统，也是 ZSA 扩展的协议
- [Ironwood](/zcash-tech/ironwood) — 2026 年起用于存放新资金、取代 Orchard 的屏蔽池
- [zk-SNARKs](/zcash-tech/zk-snarks) — 让屏蔽转账无需公开内容即可验证的零知识证明
- [屏蔽池](/using-zcash/shielded-pools) — ZSA 将与 ZEC 一同存放在此处
- [交易](/using-zcash/transactions) — Zcash 交易的构成方式
- [Zebra全节点](/zcash-tech/zebra-full-node) — 上文 ZSA 演示中使用的节点实现
