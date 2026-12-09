# Zcash Foundation

**Zcash Foundation (ZF)** 是一家美国 501(c)(3) 非营利组织，致力于构建和支持开放、保护隐私 [privacy] 的软件及社区基础设施。它维护 **Zebra**（独立的 Zcash 共识 [consensus] 节点 [node]）和 **FROST**（阈值签名 [signature] 库），并运营 Zcash 社区顾问小组（ZCAP）以及 Zcon 等社区活动。它的工作也不局限于 Zcash，例如为人道主义援助提供隐私工具。

<OrgLinks items='[{"label": "Website", "href": "https://zfnd.org/"}, {"label": "Zebra", "href": "https://zebra.zfnd.org/"}, {"label": "FROST", "href": "https://frost.zfnd.org/"}, {"label": "Transparency reports", "href": "https://zfnd.org/category/transparency-reports/"}, {"label": "Donate", "href": "https://zfnd.org/#donate"}]' />

## 概览

| | |
|---|---|
| **类型** | 美国 501(c)(3) 非营利组织，由董事会管理 |
| **领导层** | David Campbell 于 2026 年 10 月 20 日获任命为执行董事。自 2025 年 3 月起领导基金会的 Alex Bornstein 将继续担任过渡职位，直至 2027 年 1 月底 |
| **软件** | Zebra（节点）、FROST（阈值签名）、Z3 技术栈中的 Zaino 和 Zallet |
| **社区** | ZCAP 投票、Zcon、Zcomm、Zcash 开发者峰会、社区电话会议 |
| **其他工作** | 屏蔽援助倡议，为人道主义援助引入隐私工具 |
| **资金** | 捐款。自 2024 年 11 月以来，基金会未再获得发展基金拨款 |

## 领导层

2026 年 10 月 20 日，董事会任命 **David Campbell** 为执行董事。他拥有约 30 年构建和保护系统的经验：他创立了安全公司 Electric Alchemy，担任过 JumpCloud 的创始首席执行官，并在 SendGrid 上市前担任首席安全官。自 2018 年起，他便参与 Zcash 生态系统的工作，先是担任后来成为 ECC 的公司的顾问，随后担任该公司首席运营官 4 年，过去 2 年则担任基金会的技术顾问。他表示，首要任务是随着更多团队共同承担 Zcash 的责任，确保 Zebra 和基金会的基础设施快速、安全、可靠，并让普通人也能轻松使用隐私功能。

他接替 **Alex Bornstein**。Bornstein 于 2021 年加入基金会，担任首席运营官，并于 2025 年 3 月成为执行董事。Bornstein 宣布将卸任，并会留任至 2027 年 1 月底，协助完成交接。

董事会由 Andrew Miller 担任主席，董事会成员均为无薪志愿者。员工名单请参阅基金会的[团队页面](https://zfnd.org/#our-team)。

## 工作内容

- **Zebra。** 基金会维护 Zebra，该软件使用 Rust 编写。zcashd 于 2026 年 7 月停止维护，Zebra 是基金会的节点。Zakura 是由其他团队主导、基于 Zebra 的节点，另有专页介绍。2026 年 6 月发现 Orchard 证明电路存在可靠性漏洞后，基金会紧急发布了 Zebra 版本，暂停了 Orchard 操作，随后启用了 NU6.2；此外，基金会还在 Zebra 中实施了 [Ironwood](/zcash-tech/ironwood)，即后续的升级。请参阅 [Zakura 节点](/zcash-tech/zakura-node)。另请参阅 [Zebra](/zcash-tech/zebra-full-node) 和 [全节点](/zcash-tech/full-nodes)。
- **Z3 技术栈。** Zebra、Zaino（索引器和轻客户端 [light client] 服务器）以及 Zallet（命令行钱包 [wallet]）旨在取代旧版 zcashd。索引器介绍请参阅 [Zaino](/zcash-tech/zaino)。
- **FROST。** 一种阈值签名方案，使一组人能够共同签名，而无需任何一个人持有完整密钥。FROST v3 于 2026 年发布。其目标包括完成 [ZIP 312](https://zips.z.cash/zip-0312)、将 FROST 集成到 zcash-devtool 中，以及实现分布式密钥生成协议。请参阅 [FROST](/zcash-tech/frost)。
- **屏蔽援助倡议。** 通过实地测试的试点项目和技术支持，帮助援助组织使用以隐私为设计原则的工具，并开展零知识 [zero-knowledge] 身份解决方案相关工作。
- **ZCAP。** Zcash 社区顾问小组是基金会的投票机制，用于选举 [Zcash Community Grants](/zcash-organizations/zcash-community-grants) 委员会。2025 年，ZCAP 投票从 Helios 转为使用 Secure Internet Voting，首次使用该系统的选举创下了投票率纪录。2026 年 6 月举行的委员会选举共有 14 名候选人，两名当选者于 7 月 1 日就任。
- **社区资产。** 2026 年，基金会接手了 Zcash GitHub 组织、z.cash 域名和 @Zcash X 账号的管理工作。ZecHub 根据一项多年期拨款负责该账号的日常运营。
- **商标。** 基金会执行 [Zcash 商标政策](https://zfnd.org/new-zcash-trademark-policy/)。该政策随 ECC 捐赠商标而一并转交，旨在帮助人们区分官方来源、应用和服务与欺诈性来源、应用和服务。

## 活动

基金会举办 Zcon 并支持社区活动。基金会公布了 2026 年的以下活动：

| 活动 | 时间和地点 |
|---|---|
| Zcomm | 2026 年 3 月 24 日，线上，面向社区建设者 |
| Zcash 开发者峰会 | 2026 年 5 月 8 日，罗马 |
| Zcon7 | 2026 年 10 月 27-29 日，墨西哥坎昆，恰逢 Zcash 十周年纪念周。门票免费 |

Zcash 开发者峰会于 2025 年在索非亚首次举办，第二届于 2026 年 5 月在罗马举行。2025 年的 Zcon VI 在线上举行。

## Arborist Calls

基金会举办 Zcash **Arborist Calls**，这是定期举行的协议开发会议，讨论网络升级 [network upgrade] 规划、节点实现工作、钱包和基础设施依赖项以及协议研究。任何人都可以参加。会议轮流安排在不同时段，方便不同地区的贡献者参与。

- 基金会的 [Arborist Calls 页面](https://zfnd.org/arborist-calls/)提供日历和会议链接，链接可能会有变动。
- 议程和会议纪要保存在 [arboretum-notes](https://github.com/ZcashCommunityGrants/arboretum-notes) 仓库中，录像则收录在 [Zcash Arborist Call 播放列表](https://www.youtube.com/playlist?list=PL40dyJ0UYTLJqD_3PE9qiJTxse-iHnn1G)中。
- 本 wiki 提供可搜索的 [Arborist Calls 存档](/arborist-calls)，并在 [Arborist Calls 页面](/zcash-community/arborist-calls)介绍相关内容。

## 资金与透明度

截至 2024 年 11 月，基金会一直依据 [ZIP 1014](https://zips.z.cash/zip-1014) 获得部分发展基金拨款。如今基金会依靠捐款维持运营，资金使用情况见季度[透明度报告](https://zfnd.org/category/transparency-reports/)。2025 年度回顾指出，基金会发布了从 2024 年第四季度到 2025 年第三季度每个季度的报告，并获得了 Charity Navigator 四星评级。请查阅报告了解余额和支出，因为这些数据每个季度都会变化。

## 安全工作

2025 年，基金会委托对 Zebra NU6.1 变更进行 Least Authority 审计，并对 FROST 的客户端和服务器工具进行外部审计。基金会在 2026 年第一季度报告中表示，Zebra 4.3.0 修复了 2 个严重缺陷：一个远程拒绝服务漏洞，以及一个可能导致链分裂的共识错误。第二季度报告称，基金会发布了 7 个 Zebra 版本，其中包含针对通过负责任披露报告的 13 个问题的安全修复，且发布的二进制文件均可复现并经过签名。如果你运行 Zebra，请务必阅读[发行说明](https://github.com/ZcashFoundation/zebra/releases)。

## 相关页面

- [Zcash Community Grants](/zcash-organizations/zcash-community-grants)：基金会的 ZCAP 所选出的委员会
- [ZODL](/zcash-organizations/zodl) 和 [Shielded Labs](/zcash-organizations/shielded-labs)：与基金会合作的组织
- [Arborist Calls](/zcash-community/arborist-calls)：基金会定期举行的协议电话会议
- [ZK AV Club](/zcash-organizations/zkav)：这个社区媒体小组最初是基金会的 A/V Club
- [Ironwood](/zcash-tech/ironwood)：基金会在 Zebra 中实施的升级

## 来源

- [Zcash Foundation：2025 年度回顾](https://forum.zcashcommunity.com/t/zcash-foundation-2025-year-in-review/54401)，Zcash 社区论坛，2026 年 1 月
- [Zcash Foundation 2026：管理与创新](https://forum.zcashcommunity.com/t/zcash-foundation-2026-stewardship-and-innovation/54477)，Zcash 社区论坛，2026 年 1 月
- [Zcash Foundation 任命 David Campbell 为执行董事](https://zfnd.org/zcash-foundation-names-david-campbell-executive-director/)，Zcash Foundation，2026 年 10 月 20 日
- [从 Zcash Foundation](https://forum.zcashcommunity.com/t/stepping-down-from-the-zcash-foundation/58381) 卸任，Alex Bornstein，Zcash 社区论坛
- [Zcash Foundation 2026 年第二季度报告](https://zfnd.org/wp-content/uploads/2026/08/Zcash-Foundation-Q2-2026-Report.pdf)
- [Zcash Foundation 宣布新任领导层](https://zfnd.org/zcash-foundation-announces-new-leadership-appointments/)，2025 年 11 月
- [Zcash Foundation 修复 2 个严重 Zebra 缺陷，报告第一季度支出为 817,000 美元](https://news.bitcoin.com/zcash-foundation-patches-2-critical-zebra-flaws-reports-817k-in-q1-spending/)，Bitcoin.com
- [Zcash Foundation](https://zfnd.org/)
