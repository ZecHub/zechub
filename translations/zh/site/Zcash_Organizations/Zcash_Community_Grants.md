# Zcash Community Grants

**Zcash Community Grants (ZCG)** 为独立团队提供资金，支持他们持续开展开发和其他有益于 Zcash 生态系统的工作。由 5 人组成的委员会负责审查申请，并决定资助哪些项目。ZCG 独立于 Electric Coin Company（现为 [ZODL](/zcash-organizations/zodl)），也独立于 [Zcash Foundation](/zcash-organizations/zcash-foundation)。

<OrgLinks items='[{"label": "Website", "href": "https://zcashcommunitygrants.org/"}, {"label": "Committee", "href": "https://zcashcommunitygrants.org/committee/"}, {"label": "Funded projects", "href": "https://docs.google.com/spreadsheets/d/1FQ28rDCyRW0TiNxrm3rgD8ai2KGUsXAjPieQmI1kKKg/edit?gid=135980745#gid=135980745"}]' />

## 概览

| | |
|---|---|
| **决策方** | 由 5 名成员组成的委员会 |
| **选出方式** | 由 Zcash Foundation 发起的 ZCAP 投票 |
| **资金来源** | 根据 [ZIP 1016](https://zips.z.cash/zip-1016)，获得区块 [block] 补贴的 8%，直至 Zcash 第 3 次减半 [halving] |
| **资金托管方** | [Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation)，负责支付拨款和里程碑款项 |
| **申请方式** | 提交 GitHub issue，并在 Zcash 社区论坛发帖 |

## 运作方式

- **资金来源。** 这笔 8% 的资金流始于 NU6.1（ZIP 1016）的资金模型；此前的 [ZIP 1015](https://zips.z.cash/zip-1015) 资金流已到期。资金将持续发放至第 3 次减半。按照当前的区块间隔，届时区块高度为 4,406,400，预计在 2028 年 11 月前后。此后，除非有新的 ZIP 取代现有机制，否则这笔拨款将终止。
- **托管。** FPF 以受限基金的形式接收并管理资金。委员会的资助决策无需获得 FPF 董事会批准，但如果某项决策会违反开曼群岛法律或 FPF 的报告义务，FPF 可以否决该决策。
- **委员会。** 成员通过 ZCAP 选出，这是 Zcash Foundation 的投票机制。论坛上曾讨论过通过持币人投票选出部分席位的提案，但尚未通过。
- **透明度。** ZCG 和 FPF 会发布仪表板 [dashboard]、会议纪要和报告。请参阅[已获资助项目列表](https://docs.google.com/spreadsheets/d/1FQ28rDCyRW0TiNxrm3rgD8ai2KGUsXAjPieQmI1kKKg/edit?gid=135980745#gid=135980745)，了解哪些项目已获批准。

## 资金争议

2026 年 10 月，ZCG 的自动拨款机制未来走向成为公开讨论的话题。

- **10 月 26 日。** Zcash 联合创始人 Sean Bowe 提交了一份提案草案，建议终止 ZCG 自动获得的 8% 份额，并在剩余拨款期限内将这笔资金转入[Network Sustainability Mechanism](https://shieldedlabs.net/nsm/)，同时不增加 ZEC 的供应量。ZCG 将保留现有资产，继续审批拨款并履行尚未完成的 commitment。占 12% 的持币人控制基金不会改变。该草案不属于 NU7 升级的一部分，要生效还需要未来进行一次网络升级 [network upgrade]。
- **金库规模。** Bowe 表示 ZCG 持有的资金"超过 1.25 亿美元"。他的草案列出 91,452.98 枚 ZEC，以及约 880 万美元的美元计价资产；尚未支付的拨款负债 [grant] 为 240 万美元。ZEC 的美元价值会随价格变动。
- **ZCG 自身的提案。** 10 月 29 日前后，ZCG 提出将其约 91,500 枚 ZEC 中的约 36,200 枚转入 NSM，并减少其在减半前仍可获得的拨款份额。受到批评后，ZCG 表示已决定不再推进该提案。
- **其他想法。** Sean Bowe 和 Zooko 也提出了一项折中方案：终止 ZCG 的 8% 份额，将资金存入锁定基金，以供未来开发和法律辩护之用，并由 ZCG 向矿工 [miner] 储备金提供 50,000 枚 ZEC。

Zcash 没有链上 [on-chain] 投票机制来决定此事。资金流的变更须通过 ZIP 流程进行，持币人投票和社区意见仅作为咨询参考。请参阅[资金与治理 [governance] 概览](/zcash-community/zcash-governance)和[屏蔽持币人投票](/zcash-tech/shielded-coinholder-voting)。由于这场争论仍在持续，请查看论坛和 ZIPs 仓库，了解当前进展。

## 如何申请

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ItEwc1lzvzc"
    title="How to Submit a Grant Application via ZCG"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

1. **准备提案。** 提供标题和申请人详情、问题及解决方案、带有时间表和里程碑的交付内容、预算和资金申请，以及相关经验和风险。
2. **在 GitHub 上提交。** 在 Zcash Community Grants 仓库中新建 issue，并使用拨款申请模板。GitHub issue 是申请的正式记录。
3. **在论坛发帖。** 在 Zcash Community Grants 分类下新建帖子，标题与 issue 相同，并附上简短摘要和 issue 链接。
4. **参与审核。** 关注 issue 和帖子，并回答委员会及社区提出的问题。
5. **结果。** 获批的提案将进入拨款和报告阶段。未获批的提案可以修改后再次提交。

## 相关页面

- [Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation)：托管并支付 ZCG 的资金
- [持币人主导的追溯性拨款](/zcash-organizations/coinholder-directed-retroactive-grants)：独立的 12% 基金，由 ZEC 持有者决定如何分配
- [资金与治理概览](/zcash-community/zcash-governance)：谁为 Zcash 提供资金并负责治理
- [开发基金](/start-here/development-fund)：区块奖励如何为开发提供资金
- [Shielded Labs](/zcash-organizations/shielded-labs)：致力于开发网络可持续性机制

## 来源

- [ZIP 1016](https://zips.z.cash/zip-1016) 和 [ZIP 1015](https://zips.z.cash/zip-1015)
- [ZCG 和治理](https://forum.zcashcommunity.com/t/zcg-and-governance/53562)，Zcash 社区论坛
- [Zcash 联合创始人提议终止拨款补贴](https://theblock.co/news/ecosystems/2026-10-27-zcash-co-founder-proposes-ending-grants-subsidy-citing-125-million-treasury-431847)，《The Block》，2026 年 10 月 27 日
- [Zcash 拨款委员会提出 4600 万美元提案](https://cointelegraph.com/news/zcash-grants-46m-proposal-governance-backlash)，Cointelegraph，2026 年 10 月 30 日
- [Zcash 拨款委员会撤回放弃 98,000 枚 ZEC](https://www.bankless.com/read/news/zcash-grants-committee-backs-down-on-plan-to-give-up-98-000-zec.md) 的计划，Bankless，2026 年 11 月 4 日
