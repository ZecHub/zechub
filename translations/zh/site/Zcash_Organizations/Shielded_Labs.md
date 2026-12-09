# Shielded Labs

**Shielded Labs** 是一家位于瑞士、由捐款资助的独立组织，为 Zcash 增添工程和研究能力。其公开使命是打造不可阻挡的私人货币，赋能人类自由与自我主权，并专注于网络的可持续性、安全性和可扩展性。

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## 概览

| | |
|---|---|
| **所在地** | 瑞士，成立时注册为瑞士协会 |
| **资金来源** | 来自 Zcash 持有者和支持者的捐款 |
| **开发基金** | 独立于开发基金和区块奖励运作 |
| **与其他组织的关系** | 不属于 Electric Coin Company、Zcash Foundation 或 Zcash Community Grants |
| **重点** | 协议研究与工程，而非面向消费者的产品 |

## 项目

| 项目 | 简介 |
|---|---|
| [网络可持续性机制](https://shieldedlabs.net/nsm/) | 提议进行变更，以支持 Zcash 的 2100 万 ZEC 供应上限的长期可持续性，包括自愿销毁、更平滑的发行曲线和手续费销毁，详见 ZIP 233、234 和 235 |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | 提议进行混合共识 [consensus] 升级，为 Zcash 的工作量证明区块生产加入权益证明 [proof-of-stake] 最终性。参见 [Crosslink Protocol](/zcash-tech/crosslink-protocol) |
| [动态手续费](https://shieldedlabs.net/fees/) | 致力于根据可比较的交易，制定由市场驱动的交易手续费 |
| [Zero](https://shieldedlabs.net/zero/) | 一套开源的 Zcash 基础设施软件，面向交易所、挖矿池、钱包服务商及其他组织 |
| [Ironwood](https://shieldedlabs.net/ironwood/) | 网络升级 [network upgrade] 和新的屏蔽池，修复 Orchard 漏洞后恢复了流通供应量的可验证健全性 |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | 为 Zcash 研发具备高度保障的后量子密码学 |

Shielded Labs 还通过长期运行的基础设施和企业级支持为节点 [node] 运营者提供帮助。

## Epoch

Epoch 于 2026 年 10 月 1 日宣布成立。其目标是打造可用于生产环境、具有高度保障的密码学，使其在攻击者能力不断变化时仍能保持安全，包括面对量子计算机、AI 辅助攻击和国家级对手。它使用形式化验证来证明实现与密码学设计相符。

该项目由 3 位密码学家领导：

- **Ulrich Haböck**，首席密码学家。此前曾担任 StarkWare 的密码学家，以及 Polygon Labs（Polygon Zero）的应用密码学家。
- **Luke Edwards**，密码工程师。自 2022 年起曾在 Aztec 的密码工程团队任职，最近担任技术负责人。
- **Suyash Bagad**，密码工程师。此前任职于 Aztec，参与开发 Barretenberg 密码学库和 PLONK 证明系统系列。

第 1 阶段是研究与设计：梳理现有研究，根据 Zcash 的安全性和性能要求评估候选方案，并撰写具体的后量子设计提案，同时与 [Project Tachyon](/zcash-tech/project-tachyon) 及其他项目协调。目标是在 2027 年底前完成可用于生产环境的实现，并将其作为未来网络升级的基础。Shielded Labs 表示，该方案应至少提供 128 位安全性，依赖最少且充分理解的假设，并经过形式化验证。

## Ironwood

2026 年，Shielded Labs 安全研究员 Taylor Hornby 发现了 Orchard 屏蔽池中的一个严重伪造漏洞。该漏洞通过一次由 ZODL 主导的紧急网络升级修复。

随后，[Ironwood](/zcash-tech/ironwood) 恢复了对流通供应量的独立信心。它创建了一个使用修正后 Orchard 电路的新屏蔽池，并封存了原有的 Orchard pool，因此资金只能通过 Zcash 现有的 turnstile 离开该 pool。Project Tachyon、Valar Group 和 ZODL 协助制定架构、编写共识规则并进行形式化验证。Zcash Foundation 在 Zebra 中实现了 Ironwood。Shielded Labs 参与了漏洞的发现与修复、解决方案的设计与审查，以及为生态系统做好激活准备等工作。

## 治理信息

Shielded Labs 发布了一个[治理页面](https://shieldedlabs.net/governance/)，用于追踪协议投票、ZCAP 参与情况、由持币者决定的资金分配，以及支持投票的钱包。

Zcash 不采用自动化链上治理来决定协议变更。投票和社区意见是供参考的信号，会纳入粗略共识流程；Shielded Labs 的页面旨在让这些信号更易于追踪和验证。参见[屏蔽币持有者投票](/zcash-tech/shielded-coinholder-voting)和[资金与治理概览](/zcash-community/zcash-governance)。

## 资金来源

Shielded Labs 由捐款资助。公开报道过 2 笔捐赠：

- 2026 年 1 月 20 日，Tyler 和 Cameron Winklevoss 捐赠了 3,221 ZEC，按当时汇率约合 120 万美元，用于支持网络可持续性机制、Crosslink 和动态手续费。这是他们的第二笔捐赠；他们于 2023 年捐赠的第一笔款项帮助组建了 Crosslink 团队（[The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)）。
- 2026 年 2 月 6 日，Vitalik Buterin 再次向 Crosslink 捐款，帮助它从原型阶段发展为持续运行且具有激励机制的测试网，并进一步迈向可用于生产环境的阶段。

## 与其他组织的合作方式

Shielded Labs 自行设定优先事项，遵循 ZIP 流程，并表示与 ZODL 和 Zcash Foundation 密切合作。

## 相关页面

- [Crosslink Protocol](/zcash-tech/crosslink-protocol)：Shielded Labs 正在推进的权益证明最终性设计
- [Ironwood](/zcash-tech/ironwood)：恢复流通供应量的升级
- [Project Tachyon](/zcash-tech/project-tachyon)：Epoch 协调推进的扩容工作
- [ZODL](/zcash-organizations/zodl) 和 [Zcash Foundation](/zcash-organizations/zcash-foundation)：Shielded Labs 合作的组织
- [Obscura Labs](/zcash-organizations/obscura-labs)：尼日利亚的一家独立组织，其公告感谢 Shielded Labs 提供支持

## 来源

- [Shielded Labs：项目](https://shieldedlabs.net/projects/)、[Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) 和 [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs：一家独立的非美国组织](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855)、Zcash 社区论坛
- [Winklevoss 双胞胎捐赠 120 万美元 ZEC，支持独立的 Zcash 开发](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)，The Block
