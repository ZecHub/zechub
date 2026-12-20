# 持币者主导的追溯资助计划

**持币者主导的追溯资助计划（Coinholder-Directed Retroactive Grants Program）**为已经完成的工作提供资金。持有ZEC的人可以对每份申请进行投票，资金来自持币者控制基金（Coinholder-Controlled Fund），这是[ZIP 1016](https://zips.z.cash/zip-1016)设立的两条资金渠道之一。

## 计划资金来源

ZIP 1016 随[NU6.1](/zcash-tech/nu6-1)于 2025 年 11 月生效。它将区块补贴（block subsidy）中的开发资金分为两条渠道，两条渠道都将持续到Zcash于 2028 年迎来第三次减半。

| 渠道 | 占区块补贴的比例 | 决策方 | 用途 |
|---|---|---|---|
| [Zcash Community Grants](/zcash-organizations/zcash-community-grants) | 8% | ZCG委员会 | 为拟议工作提供资金，按里程碑付款 |
| 持币者控制基金 | 12% | ZEC持有者投票决定 | 为已经完成的工作提供资金 |

持币者控制基金最初的资金来自已累积在延迟开发基金锁箱（Deferred Dev Fund Lockbox）中的币（参见[开发基金](/start-here/development-fund)）。资金由**密钥持有组织（Key-Holder Organizations）**存放在多签钱包中，这些组织在法律上有义务执行持币者批准的事项。ZIP 1016 没有指明这些组织，因此要查看每轮计划公告，了解当前由哪些组织担任密钥持有组织。[金融隐私基金会](/zcash-organizations/financial-privacy-foundation)负责申请流程：处理申请和报告、在每次投票前发布摘要，并进行 KYC 审查。

## 申请资格

- **仅限已完成的工作。**该计划不为拟议中或进行中的工作提供资金。提交申请时，相关工作必须已经完成，并且能够通过公开信息核实。
- **任何人都可以申请。**你可以为自己的工作申请，也可以提名他人、公司或项目。
- **没有固定上限。**该计划不设最高申请金额。
- **没有评分标准。**每位持币者自行决定这项工作是否值得付费。提供代码、报告、使用数据或其他公开证据的链接，可以帮助他们作出决定。
- **想为未来的工作申请资金？**请改为申请[Zcash Community Grants](/zcash-organizations/zcash-community-grants)。持币者否决的提案也可以通过ZCG的里程碑模式获得资金。

## 如何申请

1. **在GitHub填写提案模板。**这是金融隐私基金会持币者资助代码库中的拨款申请问题模板。
2. **在Zcash社区论坛发布提案。**将提案复制到社区资助类别下追溯资助版块中的新主题帖中，以便社区发表评论。
3. **在本轮截止日期前提交。**每轮都会在论坛发布征集提案的通知，并公布截止日期。
4. **在审核期间回答问题。**

请注意以下两点：

- 申请金额以美元计价，但款项以屏蔽（shielded）ZEC支付，因此你收到的金额可能会随汇率波动。
- 金额超过 50,000 美元的拨款，需要在付款前接受金融隐私基金会的 KYC 审查。

## 每轮时间安排

| 阶段 | 说明 |
|---|---|
| 征集提案 | 论坛发布本轮公告和提交截止日期。 |
| 审核 | 申请至少开放 30 天供社区审核，并在投票开始前发布摘要。 |
| 投票 | ZEC持有者对每项提案进行投票。最近几轮的投票开放时间约为两周。 |
| 付款 | 除非触发否决权，否则密钥持有组织会签署已批准拨款的付款。 |

## 投票如何进行

- 每项提案都有各自的赞成/反对投票。
- 只有至少 **420,000 枚ZEC**参与投票时，投票才有效；这约占最终供应量的 2%。
- **简单多数**即可批准提案。
- 各项投票互相独立，因此同一批币可以用于每项投票。
- 如果多项提案竞争同一笔资金，每项提案都会单独投票；获批提案中，获得最多ZEC承诺支持的提案胜出。
- 持币者没有义务为任何项目提供资金，也可以让资金继续闲置。

有关屏蔽ZEC的隐私加权质押投票如何运作，请参阅[屏蔽持币者投票](/zcash-tech/shielded-coinholder-voting)。

## 密钥持有者否决权

在以下两种情况下，密钥持有组织可以阻止持币者已批准的拨款：

- 其中任何一个组织声明，为该项目提供资金将违反其法律义务或报告义务；或
- 两个或更多组织声明有原则性异议。

他们不能推翻否决结果：持币者投票否决的提案仍会被否决。

## 相关页面

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants)：为拟议工作提供资金
- [金融隐私基金会](/zcash-organizations/financial-privacy-foundation)：负责申请流程
- [Zcash Labs](/zcash-organizations/zcash-labs)：通过本计划申请报销其自行资助的工作
- [开发基金](/start-here/development-fund)：了解各资金渠道的来源

## 来源

- [ZIP 1016：社区与持币者资金模式](https://zips.z.cash/zip-1016)
- [NU6.1：持币者主导的追溯资助计划](https://forum.zcashcommunity.com/t/nu6-1-coinholder-directed-retroactive-grants-program/51713)，发布于Zcash社区论坛的计划设计文章
- [提案征集：持币者主导的追溯资助计划 Q3](https://forum.zcashcommunity.com/t/call-for-proposals-coinholder-directed-retroactive-grants-program-q3/56885)，一份轮次公告示例
- [Zcash社区论坛](https://forum.zcashcommunity.com/)，每轮公告的发布处
