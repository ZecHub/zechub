<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# 屏蔽持币者投票

> 2026 年 8 月，Zcash 举办了一场持币者投票，选票始终处于加密状态，只有最终票数被公开；该投票使用的是由 Valar Group 构建的屏蔽投票协议。

你将了解：如何根据你持有的 ZEC 数量为选票加权，同时保护隐私 [privacy] 并确保计票正确，而且没有人能知道你投了什么票或持有多少资产。

屏蔽持币者投票让 Zcash 持有者可以使用其屏蔽的 ZEC，对生态问题进行投票。没有人能知道任何个人投了什么票，或持有多少 ZEC，但任何人都可以审计并确认票数正确。该投票运行在由 Valar Group 构建的专用投票链上，与 Zcash 主网分离，因此你的真实资金不会转移。若要了解 Zcash 如何更广泛地作出决策，请参阅 [Zcash 资金与治理概览](/zcash-community/zcash-governance)。本页面仅介绍加密投票协议。

刚接触 Zcash？先阅读 [什么是 ZEC 与 Zcash](/start-here/what-is-zec-and-zcash)、[屏蔽池](/using-zcash/shielded-pools) 和 [zk-SNARKs](/zcash-tech/zk-snarks)，然后再回到这里。

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## 简要说明

<FaqGlance items='[{"label":"是什么","text":"面向屏蔽 ZEC 持有者的私人、按持仓加权的投票"},{"label":"权重","text":"快照区块时每个 Ironwood ZEC 对应一票"},{"label":"构建方","text":"Valar Group，运行在独立的投票链上"},{"label":"NU7 投票","text":"NU7 范围投票，结果于 2026 年 9 月公布"}]' />

## NU7 投票结果

NU7 投票于 2026 年 9 月 14 日结束。据 [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings) 统计，约有 240 万 ZEC 参与投票，约占快照时符合资格的 360 万 ZEC 的三分之二。这远高于 1,000,000 ZEC 的法定人数门槛。

| 问题 | 结果 |
|---|---|
| 区块时间 | 99.9% 的投票支持将区块时间从 75 秒缩短至 25 秒 |
| 减半 | 98.9% 的投票支持保留比特币式减半，而不是采用更平缓的发行曲线 |
| 手续费再发行（网络可持续性机制） | 96.6% 的投票支持将已收取手续费的再发行时间推迟至 2031 年 2 月 |
| NU7 时间安排 | 约 99.3% 的投票支持尽快发布 NU7，并取消任何无法在 9 月 30 日截止日期前准备就绪的功能 |
| Sprout | 投票者支持禁用 Sprout 交易（未报告百分比） |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) 报道了相同的结果，并指出咨询小组此前倾向于更早启动手续费再发行。NU7 于 2026 年 11 月 6 日激活，目标区块时间为 25 秒，并将交易手续费拆分，其中一部分进入储备金；储备金预计于 2031 年 2 月左右开始积累（[CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)）。有关这次网络升级本身，请参阅 [NU7](/start-here/network-upgrades)。

## 为什么隐私投票很难

一次理想的持币者投票要同时满足 4 个条件，而显而易见的实现方式往往彼此冲突。

1. 按持仓加权，这样持有更多 ZEC 的人就有更大的投票权重。
2. 选择隐私，任何人都无法知道你投了什么票。
3. 余额隐私，任何人都无法知道你持有多少 ZEC。
4. 计票正确且可审计，任何人都能检查。

要按持仓加权，似乎就需要知道每个人的余额。要统计选票，似乎就需要打开选票。采用这两种直截了当的做法，都会泄露 [屏蔽池](/using-zcash/shielded-pools) 旨在保护的隐私信息；早期的持币者投票也因此泄露了余额信息。屏蔽投票使用与屏蔽支付相同的工具化解这一矛盾：[零知识证明](/zcash-tech/zk-snarks)、nullifier 和加密。

## 直观理解：会自行计票的投票箱

> turnstile 让你能够统计通过银行金库的东西，却看不到金库内部。屏蔽投票箱更进一步：它可以把密封的选票加总，却从不打开它们。

想象一个拥有 3 种非凡能力的投票箱。它可以在不打开密封信封的情况下，把信封加进累计总数。之后，一群官员共同揭晓最终票数，没有任何一个人单独持有密钥。而在你投入信封之前，你可以悄悄证明自己在过去某个固定时刻持有 ZEC，并且尚未投过票，同时不必透露哪些币属于你。下面将介绍这个投票箱的实际构建方式。

## 投票资格与快照

一次投票轮次会确定一个快照高度和一个 Zcash 主网区块（block），你的权重则是该区块上 [Ironwood](/zcash-tech/ironwood) pool 中可支配的屏蔽（shielded）余额。规则很简单：快照时每个 Ironwood ZEC 等于一票。对于 NU7 范围投票，快照设在主网区块 3,459,350，即 2026 年 8 月 24 日 19:00 UTC 左右，投票开放至 2026 年 9 月 14 日 19:00 UTC。只有可支配的屏蔽资金计入，因此透明（transparent）ZEC 不参与。

1. 你的资金不会转移，也不会被锁定。投票资格在快照时确定，因此你可以在快照后立即花费或转移 ZEC，而不影响投票。
2. 无需注册。只需确定快照高度即可，这让整个流程更加简便，也避免泄露谁打算投票。

## 在不泄露余额的情况下证明余额

投票时，你的钱包 [wallet] 会生成一个零知识证明，证明你在快照时控制着一些未花费的屏蔽 ZEC。该证明会向私人计票机制证明余额有效及其数量，但不会泄露任何 note，也不会在 Zcash 主网上产生交易 [transaction]。

该证明会在投票链上铸造一份与快照时余额等值的投票额度，并由钱包专门为本轮投票生成的一把全新投票密钥控制。由于这把密钥是新生成的，且与你的 Zcash 地址无关联，因此投票链上的任何信息都无法追溯到你的真实 note。从设计上来说，你的链上身份与选票不可关联。

## 在保护隐私的同时防止重复投票

为防止任何人使用同一批币投票多次，系统必须确认支撑你余额的 note 在快照时尚未花费。在主网上，这通过公开 note 的 nullifier 来实现；它是 note 独有的已花费标记，全节点会检查是否重复使用。但如果在这里公开你的 nullifier，就会直接将你的选票与 note 关联起来。

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

因此，该协议会私下证明相反的情况。它会建立一份截至快照时已使用的全部 nullifier 清单，而你的钱包会以零知识方式证明你的 note 的 nullifier 不在该清单中，从而表明该 note 尚未花费，同时不透露它具体是哪一个 note。

但仍有一个问题。如果从服务器获取清单中所需的部分，就会向服务器泄露你的 nullifier；而完整清单又很庞大。[私密信息检索](/zcash-tech/private-information-retrieval)（PIR）可以同时解决这两个问题：你的钱包可以获取所需的特定数据，同时通过密码学方式隐藏它请求的是哪些数据。系统会将结果与已发布的 nullifier 清单摘要进行核对，因此不诚实的服务器无法伪造结果。

## 投出加密选票

对于每个问题，你的钱包会执行 3 项操作。

1. 它使用同态加密将你的投票权重加密给计票委员会。同态加密是一种加密方式，其密文可以相加而无需解密。这使投票箱能够统计自己无法读取的选票。
2. 它将你的选票拆分为 16 份独立份额，这样即使委员会成员全部串通，也难以还原某个人投了多少票。
3. 它会在随机时间通过多台服务器提交这些份额，因此观察者无法根据份额到达的时间判断它们是否属于同一名投票者。

每份份额都附有自己的零知识证明，证明它是有效选票中的合法组成部分，因此没有人能添加没有真实选票支撑的票数。经过验证的份额会通过同态方式加入你所选答案对应的加密累计总数。

## 无需打开任何选票即可计票

计票由一个分布式选举机构负责：至少 10 个投票链验证者，没有任何一个验证者能够单独解密任何内容。每轮开始时，他们会共同举行密钥生成仪式，生成一把加密密钥；与之对应的解密密钥则拆分给所有验证者，且不会在同一地点合并。

> 没有任何一位官员单独持有密钥。只有当三分之二的官员共同转动密钥时，投票箱才会打开；即使如此，公开的也只有总票数。

投票轮次结束时，同态加法已经生成了加密后的总票数。每位验证者都会发布一份部分解密结果，并附上一份证明，证明其解密过程正确。当至少三分之二的验证者提交结果后，这些部分结果会合并为每个问题的最终明文票数，不会解密任何其他内容。之后，任何全节点都可以检查合并后的正确性证明，因此公众无需信任验证者也能核实计票结果。

## 谁负责运行，以及他们不能做什么

该设计将两种职责分开，避免任何一方权力过大。

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

协调者多重签名组是一个 2-of-5 小组，成员代表来自 Project Tachyon、[Zcash Foundation](/zcash-organizations/zcash-foundation)、ZODL、[Shielded Labs](/zcash-organizations/shielded-labs) 和 Valar Group。该小组决定哪些问题进入链上，并为每轮的加密密钥提供证明，但无法查看、修改或阻止个别选票。任何不认同这些问题的人都可以运行自己的投票链，因为该软件是开源且无需许可 [permissionless] 的。

验证者是至少 10 个持有拆分解密密钥并执行门限解密的节点。他们无法解密单张选票，也无法伪造错误的计票结果，因为每次解密都会附带公开的正确性证明。

## 法定人数门槛的作用

组织者设定了一个参与门槛：只有当至少有 1,000,000 ZEC 参与至少一个问题的投票（弃权票也计入）时，才会将投票结果视为持币者意见的代表。法定人数门槛不会决定任何问题，也不会按问题分别计算。整个投票只进行一次总体检查，只有当大量 ZEC 参与投票时，结果才会被认真看待。参与人数低于该门槛时，结果不会被视为有意义的信号。

## 该协议无法防范什么

要理解这项设计，就必须明确它的边界。

1. 这是一个信号，不是具有约束力的决定。持币者投票衡量的是按持仓加权的意见，并会纳入 Zcash 的常规 [治理](/zcash-community/zcash-governance) 流程，而不是取而代之。
2. 投票按持币量加权，因此影响力取决于持仓。降低参与门槛或许会提高投票率，但不会改变 ZEC 的集中程度。
3. 议程由协调者多重签名组设定，由其决定投票中会出现哪些问题。该小组无法干预选票，任何人都可以运行竞争链，但议程设置仍然是一个影响力来源。
4. 计票需要验证者在线。生成票数至少需要三分之二的验证者合作，因此大规模宕机或协调一致地拒绝合作可能会延迟结果。
5. 在所有成员串通的情况下，余额隐私依赖的是纵深防御，而非数学定理。如果整个委员会暗中还原了密钥，那么保护余额的就是份额拆分和定时提交机制；设计者也承认，这些机制在串通情况下的保护力较弱。复杂的流量分析仍是残余风险。
6. 比旧设计包含更多环节。PIR 服务器、提交服务器、全新的投票密钥以及多阶段证明，每一处都可能出现漏洞或配置错误。该系统是开源的，部分组件也经过独立审计；这些措施能够管理风险，但无法消除风险。

该系统能够有力且可验证地保护最重要的两点：选票无法与身份关联，而且只有最终票数会被公开。

## 术语表

| 术语 | 通俗解释 |
|---|---|
| 投票链 | 由 Valar Group 构建的独立 blockchain，用于运行投票；你的 Zcash notes 不会转移到该链上 |
| 快照高度 | 用于确定投票权重余额的主网区块（NU7 投票的区块高度为 3,459,350） |
| Nullifier | note 独有的已花费标记；公开后会将选票与 note 关联起来，因此投票时会改为证明其不在清单中 |
| 私密信息检索（PIR） | 从服务器获取数据，同时隐藏你请求的是哪些数据 |
| 同态加密 | 一种加密方式，其密文可以相加而无需解密 |
| 协调者多重签名组 | 授权问题和本轮密钥的 2-of-5 小组，但无法查看或更改选票 |
| 选举机构 | 共同持有拆分解密密钥、只公开最终票数的 10 名或更多验证者 |
| 门限解密 | 只有足够数量的密钥份额持有者（此处为三分之二）合作时，才能还原结果 |
| 法定人数 | 将该投票视为具有代表性所需的最低参与人数：1,000,000 ZEC |

## 常见问题

<FaqItem q="投票时，我的币会转移或被锁定吗？">

不会。投票资格以快照区块时的状态为准，因此你的 ZEC 会保持原样，仍可支配。投票会在独立链上生成证明，而不是在 Zcash 主网上产生交易。

</FaqItem>

<FaqItem q="任何人能知道我投了什么票或持有多少吗？">

不能。选票都经过加密，只有汇总后的票数会被解密。你的选票无法与你的身份关联；你的余额会被拆分为 16 份定时提交的份额，即使委员会成员串通也能保护余额隐私。

</FaqItem>

<FaqItem q="如何防止有人重复投票，或使用自己并不持有的币投票？">

每张选票都附有零知识证明，证明其由真实的快照余额支撑；基于 PIR 的非成员证明则表明相关 note 尚未花费，同时不透露它具体是哪一个 note，从而防止重复投票。

</FaqItem>

<FaqItem q="谁来统计选票？">

由至少 10 个验证者组成的分布式群体负责计票，其中没有任何一个验证者能单独解密任何内容。必须有三分之二的验证者合作才能公开票数，每次解密也都会附带公开的正确性证明。

</FaqItem>

<FaqItem q="结果具有约束力吗？">

这是一项按持仓加权的持币者意见信号。它会为 Zcash 的常规治理提供参考，而不会自动实施任何变更。

</FaqItem>

<FaqItem q="我可以自行运行或审计这套系统吗？">

可以。Valar Group 已发布投票链软件、电路、PIR 系统和计票审计工具，任何人都可以检查并运行。

</FaqItem>

## 检验理解

**如果每张选票都经过加密，而且每位投票者都是匿名的，任何人如何确定公布的票数正确，也如何确定没有人重复投票？**

3 种证明共同发挥作用。每张选票都附有零知识证明，证明其由真实的快照余额支撑，因此不会计入没有资金支撑的选票。基于 PIR 的非成员证明表明，选票所对应的 note 尚未花费，因此可以在不透露 note 的情况下防止重复投票。验证者解密票数时，每个人都会发布一份正确性证明，因此任何全节点都可以确认最终数字是从加密选票中诚实解密得出的。

## 资源

- [NU7 持币者投票公告（Valar Group 和 Project Tachyon）](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - 介绍投票范围、快照高度和时间安排的论坛帖子
- [持币者投票链：技术设计](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - 本页面所依据的协议说明
- [Valar Group 屏蔽投票文档](https://valargroup.gitbook.io/shielded-vote-docs) - 投票链的维护版参考资料
- [Valar Group 投票代码与审计（GitHub）](https://github.com/valargroup/vote-sdk) - 开源实现及其审计记录

## 相关页面

- [私密信息检索](/zcash-tech/private-information-retrieval) - 用于私密防止重复投票的非成员证明技术
- [Ironwood](/zcash-tech/ironwood) - 决定投票权重的屏蔽池
- [zk-SNARKs](/zcash-tech/zk-snarks) - 用于余额和投票资格证明的证明系统
- [屏蔽池](/using-zcash/shielded-pools) - 什么是屏蔽余额，以及它为何保持隐匿
- [Zcash 资金与治理概览](/zcash-community/zcash-governance) - 这一意见信号如何纳入 Zcash 更广泛的决策流程
- [Shielded Labs](/zcash-organizations/shielded-labs) - 协调者多重签名组的 5 名成员之一
