<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# FROST与屏蔽ZEC的阈值托管 [threshold custody]

FROST阈值托管这个概念在Zcash的讨论中经常出现，但人们并不总是能用通俗的语言解释它。本页将介绍它的含义、何时需要它、其中的权衡，以及目前有哪些工具支持它。如需了解背后的密码学原理，请参阅[FROST技术页面](/zcash-tech/frost)。

## 何时应该使用阈值托管？

当**丢失一把密钥或失去一个人不应该意味着资金也随之丢失**时，阈值托管就很有用。

| 情况 | 阈值托管的帮助 |
|-----------|----------------------------|
| **DAO 或团队金库** | 任何单个管理员都无法单方面转走资金；需要达成共识 |
| **交易所或托管方** | 将密钥风险分散到不同的安全区域或员工之间 |
| **个人冷存储（与可信赖的家人共用）** | 你和两位家人采用 2-of-3 方案——即使有人去世或失去访问权限，资金也不会丢失 |
| **托管交易** | 买方、卖方和仲裁人各持有一份密钥份额；两方同意后即可释放资金 |
| **大额拨款发放** | ZCG式方案：付款前需要多个独立签名者参与 |
| **开发者密钥管理** | 防范内部人员威胁——任何单个工程师都无法转走协议资金 |

对于由你独自掌控的个人钱包、小额资金，或新增的协调成本超过风险降低收益的情况，你可能**不**需要阈值托管。

## FROST是什么？通俗来说

想象 3 位商业伙伴各自持有一把密钥的一部分。要从他们共用的钱包中支出，3 人中必须有任意 2 人同意并共同签名。最终生成的交易与普通的个人转账完全相同——从 blockchain 上看不出有多人参与其中。

FROST（**灵活轮次优化Schnorr阈值签名 [Threshold Signatures]**）是一种密码学协议，可让屏蔽Zcash实现这一功能。该协议由 Chelsea Komlo（University of Waterloo / Zcash Foundation）和 Ian Goldberg 创建。

主要特性：

- **阈值**：只需 t-of-n 名签名者参与（例如 2-of-3、3-of-5）
- **屏蔽**：在Orchard隐私 pool 内运行——金额、发送者和接收者信息均保持私密
- **不可区分**：最终签名看起来与任何其他Zcash屏蔽交易无异
- **非托管**：任何单方都不会持有完整密钥——协调者也不例外

## 与透明多重签名的区别

Zcash长期以来一直支持透明多重签名——需要多个密钥才能从 t 地址支出。但透明多重签名会带来显著的隐私代价：**多重签名结构、所有公钥和所有签名者都会在 blockchain 上公开**。

FROST通过在屏蔽池内运行解决了这个问题：

<div className="hidden md:block">

| | 透明多重签名 | FROST阈值签名（屏蔽） |
|--|---------------------|--------------------------|
| Pool | 透明（公开） | Orchard（屏蔽） |
| 链上可见的签名者 | 是——所有公钥均会公开 | 否——与单一签名者支出无法区分 |
| 金额可见 | 是 | 否 |
| 所需协调方式 | 链上脚本 | 链下通信轮次 |
| 隐私 | 无 | 完整的屏蔽隐私 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Pool**

透明多重签名：透明（公开）

FROST阈值签名（屏蔽）：Orchard（屏蔽）

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**链上可见的签名者**

透明多重签名：是——所有公钥均会公开

FROST阈值签名（屏蔽）：否——与单一签名者支出无法区分

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**金额可见**

透明多重签名：是

FROST阈值签名（屏蔽）：否

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**所需协调方式**

透明多重签名：链上脚本

FROST阈值签名（屏蔽）：链下通信轮次

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**隐私**

透明多重签名：无

FROST阈值签名（屏蔽）：完整的屏蔽隐私

</div>

</div>

## 签名会话如何运作

1. **设置（仅需一次）：**所有 n 名参与者共同执行分布式密钥生成（DKG）仪式。每人都会获得一份私钥分片，并由此导出一个共享公钥。没有任何一方知道完整私钥。

2. **协调签名者：**需要支出时，协调者（可以是签名者之一）会收集 t 名愿意签名的参与者提交的 commitment。

3. **第 1 轮：**每位参与签名的签名者都会生成一个随机数，并广播一条 commitment（公开且不敏感）。

4. **第 2 轮：**每位参与签名的签名者都会使用自己的私钥分片计算部分签名并将其广播。

5. **聚合：**协调者将 t 份部分签名合并为一个最终的Schnorr签名——它在链上看起来与单方签名无法区分。

6. **广播：**交易会像往常一样广播到Zcash网络。

如果有签名者发送了无效的部分签名，协议会识别出该签名者并中止流程（此后会将其排除在会话之外）。协调过程在线下进行——区块链只能看到最终交易。

## 选择阈值方案

| 方案 | 抗风险能力 | 风险 |
|-------|-----------|------|
| 1-of-1 | 不具备抗风险能力——存在单点故障 | 密钥丢失 = 永久损失 |
| 2-of-2 | 两位签名者缺一不可——没有容错能力 | 一人无法参与 = 资金被冻结 |
| 2-of-3 | 可以丢失一份密钥分片，或有一人无法参与 | 安全裕度低于 3-of-5 |
| 3-of-5 | 可以丢失两份密钥分片；安全性高 | 协调成本更高 |
| 3-of-7 | 达到机构级别；可容忍两次故障 | 协调成本高 |

对大多数团队而言，实用的起点是：**2-of-3**（抗风险能力强，协调成本低）或 **3-of-5**（适用于机构，安全性更高）。

## 权衡与局限

- **协调成本。**签名者必须同时（或几乎同时）在线才能完成一轮签名。如果 t 名签名者分布在不同时区，或网络连接不稳定，那么支出就需要协调，而单人钱包无需协调。
- **法定人数不足时无法签名。**如果有足够多的密钥持有人无法参与（生病、旅行或没有回应），资金就会暂时无法支出。请谨慎选择阈值和密钥份额数量——2-of-3 比 2-of-2 更能抵御意外情况。
- **密钥生成仪式。**设置FROST需要所有 n 名参与者同时在线，共同执行分布式密钥生成（DKG）仪式。这是一次性流程，但必须谨慎进行——如果参与者在 DKG 期间遭到入侵，安全性就会受到损害。
- **工具仍在发展中。**用于屏蔽Zcash的FROST还相对较新。FROST是一项已发布的标准（[RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)，2024 年 6 月），但钱包集成仍然有限。与标准的单密钥钱包相比，使用时可能会遇到一些问题。
- **恢复流程复杂。**丢失一份密钥分片并非世界末日（这正是阈值方案的意义所在），但必须提前制定并记录恢复计划。备份由谁保管？如果同时丢失两份密钥分片，该怎么办？

## 谁在使用FROST

<div className="hidden md:block">

| 项目 | 内容 | 用途 |
| --- | --- | --- |
| **[ZF FROST 库](https://frost.zfnd.org)** | Rust 对 [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) 的实现，由 Zcash Foundation 维护，文档见 ZF FROST 手册。 | 用于构建和测试的参考实现 |
| **[Zkool](https://hhanh00.github.io/zkool2)** | 基于 FROST 构建的多重签名屏蔽账户，采用分布式密钥生成，且没有中心化协调方。它是 Ywallet 的后续维护项目。参见 [Zkool 多重签名指南](/guides/zkool-multisig)。 | 使用钱包进行多重签名实践 |
| **[Ywallet FROST 演示](/guides/ywallet-frost-demo)** | 早期的 FROST 集成。Ywallet 已不再维护，也不会针对 Ironwood 进行更新。 | 仅供背景阅读 |
| **Coinbase（在 Zcash 之外）** | 一种生产级 FROST 实现，用于其面向 Bitcoin 的阈值签名系统；该实现移除了预处理阶段，并由所有参与者共同承担聚合器角色。 | 证明该模型能够在生产规模下运行 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROST库](https://frost.zfnd.org)**

Rust 对 [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) 的实现由 Zcash Foundation 维护，相关文档见 ZF FROST 手册。

*用于构建和测试的参考实现。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

基于FROST构建的多重签名屏蔽账户，采用分布式密钥生成，且没有中心化协调者。它是Ywallet的后续维护项目。请参阅[Zkool多重签名指南](/guides/zkool-multisig)。

*使用钱包实践多重签名。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROST演示](/guides/ywallet-frost-demo)**

早期的FROST集成。Ywallet已不再维护，也不会针对Ironwood进行更新。

*仅供了解背景。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase（Zcash之外）**

用于其阈值签名系统的生产级FROST实现，面向 Bitcoin，并移除了预处理阶段，且由所有参与者共同承担聚合者角色。

*证明该模式能够在生产规模下运作。*

</div>

</div>

## 相关页面

- [FROST，技术详解](/zcash-tech/frost)：协议本身（DKG、签名轮次、安全性证明）。
- [Ywallet FROST演示指南](/guides/ywallet-frost-demo)：仅供了解背景，Ywallet已不再维护。
- [查看密钥](/zcash-tech/viewing-keys)：以只读方式访问屏蔽地址，可与阈值托管互为补充。
- [Zcash屏蔽资产](/zcash-tech/zcash-shielded-assets)：FROST也是发行 ZSA 的关键基础设施。

## 资源

- [FROST研究论文（Komlo 与 Goldberg，2020）](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591：FROST协议（IETF，2024 年 6 月）](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash Foundation FROST实现](https://frost.zfnd.org)
- [Chelsea Komlo——什么是阈值签名？（Zcon3）](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase——阈值数字签名](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST——鲁棒异步Schnorr阈值签名（Blockstream）](https://eprint.iacr.org/2022/550.pdf)
