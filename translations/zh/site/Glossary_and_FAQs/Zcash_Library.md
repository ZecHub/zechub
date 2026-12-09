# Zcash 资料库

关于 Zcash 的关键术语、概念和资源的综合词汇表。这是一本统一的资料库,用于查阅发布说明、论坛帖或钱包更新日志中的术语。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 术语 | 定义 |
|------|-----------|
| Actions | 与其为每个 Spend 和 Output 分别创建多个单独的证明(proof),Orchard 协议将它们合并为一个 Action。 |
| 地址(Addresses) | Zcash 拥有屏蔽地址(Shielded, zaddr)和透明地址(Transparent, taddr)。统一地址(UA)将多种接收者类型打包在一起,以便发送钱包(wallet)可以挑选双方都支持的最佳接收者。详见 [ZIP 316](https://zips.z.cash/zip-0316)。[统一地址](/zcash-tech/unified-addresses) |
| Arborist Call | 每两周一次的电话会议,涵盖 Zcash 协议与研究开发更新。在 Zcash 社区论坛和 Discord 上举办。[会议记录](https://github.com/ZcashCommunityGrants/arboretum-notes) / [论坛公告](https://forum.zcashcommunity.com) |
| 自动屏蔽(Auto-shielding) | 使用户(更确切地说是他们的钱包)能够自动将资金从透明地址转移到最新的屏蔽 ZEC pool。 |

## B

| 术语 | 定义 |
|------|-----------|
| 基准测试(Benchmarking) | 矿工(miner)可以提交用于挖矿 Zcash 的各种硬件效率指标。[在此查看](https://zcashbenchmarks.info) |
| 区块(Block) | 区块是 Zcash blockchain 中的一条记录,包含网络上发送的一组交易(transaction)。平均大约每 25 秒就有一个新区块附加到 blockchain 上(在 NU7 于 2026 年 11 月激活之前为 75 秒)。 |
| 区块浏览器(Block Explorer) | 用于查看 blockchain 上所有过往和当前交易的在线工具。[Zcash 区块浏览器](https://zcashexplorer.app/) |
| 博客(Blogs) | [ZODL 博客(前身为 Electric Coin Co)](https://zodl.com/blog/) / [Zcash Foundation 博客](https://zfnd.org/blog/) / [ZecHub 新闻简报](https://zechub.substack.com/) |
| Blossom | Zcash 的第 3 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 术语 | 定义 |
|------|-----------|
| Canopy | Zcash 的第 5 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Commitment Scheme | 允许提交者用一个短字符串对某个多项式作出 commitment,验证者可用它来确认对所提交多项式的求值声明。有助于降低 Zcash 协议中的通信成本。 |
| 社区(Community) | [官方的 Zcash 社区论坛](https://forum.zcashcommunity.com) / [Zcash 社区 Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash 研发 Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | 一种提议中的混合共识(consensus)设计,将在 Zcash 现有的工作量证明之外同时运行权益证明。Shielded Labs 主导这项工作,并从 `crosslink_monolith` 仓库运行一个测试网络 Feature Net。早先的 `zebra-crosslink` 原型仓库已于 2026 年 11 月停用。Crosslink 目前尚未纳入 Zcash。[Crosslink 协议](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODL 钱包中的一项功能,让你可以花费屏蔽的 ZEC,同时收款人以他们偏好的资产和链获得支付,并通过 NEAR Intents 而非中心化交易所(exchange)进行路由。 |
| Cypherpunk Zero | 一个创意宇宙,由 ECC、插画师 Stranger Wolf、Mighty Jaxx 及部分生态合作伙伴共同合作打造。[Cypherpunk Zero 社交](https://x.com/cypherpunkZero) / [OpenSea 系列](https://opensea.io/collection/cypherpunk-zero) |

## D

| 术语 | 定义 |
|------|-----------|
| DeFi | 将 ZEC 与 DeFi 集成的项目:[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| 去屏蔽(Deshielding) | 指从 zaddr(屏蔽地址)发送到 taddr(透明地址)的交易。交易的来源不可见,但资金会进入一个公开可见的价值池。 |
| 开发者资源(Developer Resources) | [开发者资源](https://www.zcashcommunity.com/developers/) |
| 文档(Documentation) | [官方文档](https://zcash.readthedocs.io/en/latest/) |

## E

| 术语 | 定义 |
|------|-----------|
| ECC | Electric Coin Company,即推出 Zcash 协议的团队,前身为 Zcash Company。其整个工程团队在 2026 年 1 月因与 Bootstrap 董事会的治理(governance)纠纷而集体辞职,随后成立了 ZODL。 |
| ECDSA | 椭圆曲线数字签名算法是一种密码学安全的数字签名方案。ECDSA 的签名/验证算法依赖于椭圆曲线点乘法。 |
| 教育(Education) | 讲解 Zcash 的学习导向视频 [在此](https://www.zcashcommunity.com/zcash-education/) |
| 加密备忘录(Encrypted Memos) | 发送到屏蔽地址的交易的一个附加字段,对支付(payment)的收款人可见。加密备忘录仅对发送者和收款人可见。 |
| Equihash | 用于 Zcash 的内存导向工作量证明挖矿算法。 |
| 活动(Events) | Zcash 相关活动的日历可在 [Luma](https://luma.com/zcash) 和 [Zcash Foundation](https://zfnd.org/zf-events/) 上查看 |
| 交易所(Exchanges) | [支持 Zcash 的交易所列表](https://z.cash/exchanges/) |

## F

| 术语 | 定义 |
|------|-----------|
| Fiat-Shamir | 一种将交互式知识证明转化为基于它的数字签名的技术。这样,某些事实(例如知道某个秘密)就可以在不泄露底层信息的情况下被公开证明。 |
| 形式化验证(Formal Verification) | 用数学方法证明系统的行为完全符合规范,而不是仅仅依赖测试。Ironwood Action 电路就是由 zkSecurity 和 ZODL 的贡献者使用 Lean 定理证明器以这种方式验证的,以证明不存在健全性缺陷。 |
| 创始人奖励(Founders Reward) | 最初每笔区块奖励中分配给创始人、ECC 和 Zcash Foundation 的 20% 份额。它在 2020 年 11 月的首次减半(halving)时结束,并由开发者基金取代;如今该基金由 Zcash Community Grants 份额和 Deferred Dev Fund Lockbox 组成(见 NU6)。 |
| Free2Z | 一个由 Zcash 提供支持的匿名内容和私人捐赠工具。[Free2Z](https://free2z.com) |
| FROST | 灵活的轮次优化 Schnorr 门限签名方案。[研究论文](https://eprint.iacr.org/2020/852) |

## G

| 术语 | 定义 |
|------|-----------|
| 治理(Governance) | ZIP 流程产生的决策会被写入 Zcash 规范,以及运行网络的软件中。当网络大多数成员采纳该升级且不破坏共识时,这些变更即在链上(on-chain)获得批准。[完整协议历史](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 术语 | 定义 |
|------|-----------|
| Halo | 无需可信设置即可实现电路升级,使 Zcash 屏蔽协议在未来改进和扩展时更加灵活。[技术说明](https://z.cash/learn/what-is-halo-for-zcash/) |
| HD 钱包(HD Wallet) | 分层确定性钱包从一个种子生成一系列密钥对,既提供便利性和可管理性,也提供高水平的安全性。 |
| Heartwood | Zcash 的第 4 次重大网络升级。[更多信息](https://z.cash/upgrade/heartwood/) |

## I

| 术语 | 定义 |
|------|-----------|
| 指数(Index) | CoinDesk 的 ZCX 指数代表 Zcash 的实时美元等值即期汇率。[价格指数](https://www.coindesk.com/indices/zcx/) |
| 集成(Integrations) | 你可以通过若干第三方提供商接受 Zcash payments。[支付处理商](/using-zcash/payment-processors) |
| 交互式证明系统(Interactive Proof System) | 一种抽象机器,将计算建模为两方(证明者和验证者)之间的消息交换。 |
| 投资(Investment) | 对于希望获得 Zcash 敞口的机构投资者或家族办公室,有若干金融选项可供选择。[完整列表](https://z.cash/investors/) |
| Ironwood | 网络升级 NU6.3,自 2026 年 7 月 28 日区块 3,428,143 起在主网上线。Ironwood 增加了一个基于已修正的 Orchard 电路构建的新屏蔽池,并封存了原有的 Orchard pool,这样任何人都能核查流通供应量是否诚实。其共识规则在 [ZIP 258](https://zips.z.cash/zip-0258) 中规定。[Ironwood](/zcash-tech/ironwood) |

## J

| 术语 | 定义 |
|------|-----------|
| JubJub | 一条专为能在 zk-SNARK 电路中高效实现而设计的椭圆曲线。 |

## K

| 术语 | 定义 |
|------|-----------|
| Keystone Wallet | 一款气隙硬件钱包(hardware wallet),原生支持 Zcash(Orchard 屏蔽),兼容 ZODL 进行冷签名。[Keystone](https://keyst.one) |

## L

| 术语 | 定义 |
|------|-----------|
| Layer-1 | 指基础网络及其底层基础设施。Layer-1 blockchain 可以在无需另一个网络的情况下验证并最终确定交易。Zcash 是一条 L1 blockchain。 |
| librustzcash | 一个 Rust 工作区,包含用于处理 Zcash 的所有 crate 和依赖项。[仓库](https://github.com/zcash/librustzcash) |
| lightwalletd | 一个无状态服务器,向轻客户端(light client)提供 blockchain 信息。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 术语 | 定义 |
|------|-----------|
| 指标(Metrics) | 网络指标可在 [此处](https://tokenterminal.com/explorer/projects/zcash/metrics/all) 查看 |
| 元数据(Metadata) | 与用户的 Zcash 交易一同生成的数据。这可以包括区块高度、交易版本或到期高度等。 |
| 移动 SDK(Mobile SDK) | 一个轻量级 SDK,将 Android 连接到 Zcash,让第三方 Android 应用能够发送和接收屏蔽交易。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| 挖矿(Mining) | 对于每个区块,Zcash 网络中的节点通过进行复杂的数学计算来竞争,以基于自我调整的难度找到一个解。[指南](https://z.cash/mining-zcash/) |
| 多重签名(Multisignature) | 一种需要多个私钥签名才能花费资金的地址。原生多签脚本仅适用于透明地址。屏蔽门限签名正在用 FROST 构建。 |

## N

| 术语 | 定义 |
|------|-----------|
| 网络可持续性机制(Network Sustainability Mechanism, NSM) | Shielded Labs 提出的一项提案,销毁一部分交易手续费,使协议的长期安全预算不完全依赖于发行。在 ZIP 234 中规定,2026 年正在审查中。 |
| Nighthawk | 来自 Nighthawk Apps 的一款早期 Zcash 移动钱包。其 Zcash 钱包不再维护,而 Nighthawk Wallet 3.0 则是为 DarkFi 打造的。要从旧的 Nighthawk 种子转移资金,请参阅 [恢复资金](/using-zcash/recovering-funds)。 |
| Noir Wallet | 一款由 Zcash Community Grants 支持的 Zcash 浏览器扩展钱包,旨在将屏蔽的 ZEC 直接连接到浏览器应用,而无需依赖二维码和手动转账。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcash 的第 6 次重大网络升级,引入了 Orchard 屏蔽池和统一地址。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcash 的第 7 次重大网络升级,调整区块补贴以为 Zcash Community Grants 计划及 Deferred Dev Fund Lockbox 提供资金。于 2024 年底激活。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwood 之后的网络升级,于 2026 年 11 月 6 日(UTC)在主网高度 3,543,405 激活。根据 [ZIP 259](https://zips.z.cash/zip-0259),它带来 25 秒区块(ZIP 218)、带手续费回收的网络可持续性机制(ZIPs 235 和 237),以及版本 4 交易的终结,这使 Sprout 资金无法花费(ZIP 2003)。它没有新增交易格式;Tachyon 和 Zcash Shielded Assets 不属于它的一部分。 |

## O

| 术语 | 定义 |
|------|-----------|
| 不经意同步(Oblivious Synchronization) | Project Tachyon 中正在开发的一种方法,让钱包从不信任的服务器请求所需数据,而不泄露它询问的是哪些 note。服务器永远不会得知你的 nullifier,因为协议让它们以不可关联的方式演化。[文章](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | 在 NU5 中引入的屏蔽池。在发现健全性缺陷后,Ironwood 将其封存,因此你无法再在 Orchard 内发送或接收。资金只能通过 turnstile 离开。[屏蔽池](/using-zcash/shielded-pools) |
| Overwinter | Zcash 的第 1 次网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 术语 | 定义 |
|------|-----------|
| 支付(Payments) | 可以通过若干不同的支付提供商使用 Zcash 进行日常消费。[支付应用](https://z.cash/pay-with-zcash/) |
| PCD(携带证明的数据) | 一种原语,数据与其自身正确性的证明一同传输,因此组合数据也组合了证明。Project Tachyon 围绕 PCD 重建屏蔽协议,让每个钱包携带一个递归证明来证明其自身余额正确,而无需重新扫描链。Zcash 实现是 [Ragu](https://github.com/tachyon-zcash/ragu),它遵循 Halo 且无需可信设置。 |
| 点对点网络(Peer-to-Peer Network) | P2P 网络基于去中心化(decentralized)的概念。是 blockchain 技术的基础架构。 |
| PIR(私有信息检索) | 让你从服务器获取某条记录而服务器无从得知你请求了哪条记录的技术。正作为轻钱包获取所需信息而不泄露其所寻内容的一种方式,为 Zcash 进行积极研究。 |
| 播客(Podcast) | [Radiolab(Zcash 仪式)](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast en Español](https://www.youtube.com/@ZcastEsp) |

## Q

| 术语 | 定义 |
|------|-----------|
| 二维码（QR Code） | 一种机器可读的代码，用于编码 Zcash 地址以便轻松扫描。在现代 Zcash 钱包中，统一地址（Unified Addresses，UAs）通常通过 QR 码分享。 |
| 量子可恢复性（Quantum Recoverability） | Ironwood note 的一种属性，规定于 [ZIP 2005](https://zips.z.cash/zip-2005)，如果未来的量子计算机破解了今天保护它的密码学，该属性可保持一枚币的链上记录可恢复。它是一条恢复路径，而非量子抗性，并且它适用于 Ironwood note，而不适用于现有的 Sprout、Sapling 或 Orchard 资金。 |

## R

| 术语 | 定义 |
|------|-----------|
| 恢复短语（Recovery Phrase） | 由 12 或 24 个单词组成的序列，用于备份和恢复钱包。在 Zcash 中，该短语可重新生成花费密钥和 viewing key，因此对资金恢复和安全性至关重要。 |

## S

| 术语 | 定义 |
|------|-----------|
| Sapling | 一次重大的网络升级，为屏蔽交易引入了显著的效率改进，并为移动端采用铺平了道路。在区块 419200 处激活。 |
| 选择性披露（Selective Disclosure） | 允许屏蔽地址的所有者有选择地与第三方分享 viewing key 或支付披露，同时对其他所有人保持数据私密。 |
| 屏蔽地址（Shielded Address） | 也称为 zaddr。以 z 开头。使用 zk-SNARKs 隐藏发送者、接收者、金额和备忘录。 |
| Shielded Labs | 一个独立组织，致力于 Zcash 协议经济学和共识。目前领导 Crosslink 和网络可持续性机制（Network Sustainability Mechanism）。[GitHub](https://github.com/ShieldedLabs) |
| 屏蔽交易（Shielded Transaction） | 仅在屏蔽地址之间进行的交易。在 blockchain 上完全私密。 |
| Sol/s | 每秒解数（Solutions per second）——衡量 Equihash 挖矿性能的指标。 |
| 花费密钥（Spending Key） | 允许从屏蔽地址进行花费的私钥（也可让你查看余额和历史记录）。 |
| Sprout | Zcash 最初的屏蔽协议版本（2016 年推出）。 |

## T

| 术语 | 定义 |
|------|-----------|
| Tachyon | Zcash 的扩容方案。它不属于 NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。它让钱包不再扫描每个区块，转向携带证明的钱包状态（proof-carrying wallet state）、遗忘同步（oblivious synchronization）和可裁剪节点状态，目标是将屏蔽吞吐量提升到每秒数千笔交易。[项目网站](https://tachyon.z.cash/overview/) |
| TAZ | 测试网 Zcash（无价值的测试货币）。 |
| 测试网（Testnet） | 在主网之前用于测试升级和功能的独立 blockchain。 |
| 尾随最终性层（Trailing Finality Layer，TFL） | 研究在 Zcash 的工作量证明链之后添加一个最终性层，以便在不取代挖矿的情况下最终确定近期区块。Crosslink 就是由此产生的设计。 |
| 交易（Transaction） | 用户之间的支付，提交到网络并最终在区块中得到确认。 |
| 交易到期（Transaction Expiry） | 对未挖出的支付可被包含在何时的一个区块高度限制。具有非零到期高度 N 的普通支付可在区块 N 或更早被挖出，但不能在 N+1。高度为 0 则禁用到期。这不是自动退款计时器。[ZIP 203](https://zips.z.cash/zip-0203) |
| 交易手续费（Transaction Fee） | 默认手续费为 0.0001 ZEC。更高的手续费获得优先权；极低的手续费可能导致延迟或到期。 |
| 透明地址（Transparent Address） | 也称为 taddr。以 t 开头。完全公开（类似 Bitcoin）。 |
| 透明交易（Transparent Transaction） | 仅在透明地址之间进行的交易——一切都公开可见。 |
| turnstile | 一项会计规则，记录有多少价值进入和离开每个屏蔽 pool，因此任何 pool 释放的价值都不能超过进入它的价值。在 Zcash 历史上的每次 pool 转换中都被使用，目前守护着从 Orchard 到 Ironwood 的迁移。[更多信息](/zcash-tech/the-turnstile) |

## U

| 术语 | 定义 |
|------|-----------|
| 统一地址（Unified Address） | 现代地址格式（在 NU5 中引入），在一个字符串中同时适用于透明支付和屏蔽支付。 |
| 升级激活（Upgrade Activation） | 网络升级（例如 NU5、NU6）自动激活的特定区块高度。 |

## V

| 术语 | 定义 |
|------|-----------|
| Viewing Key | 一种私钥，让你可以查看屏蔽地址的余额和交易历史，但无法花费资金。 |

## W

| 术语 | 定义 |
|------|-----------|
| 钱包（Wallet） | 存储私钥并让你发送/接收 ZEC 的软件或硬件。活跃的钱包包括 ZODL（iOS/Android）、Zingo!（移动端/桌面端）、Zkool（移动端/桌面端）、Zallet（全节点钱包，处于测试阶段）以及 Keystone（硬件）。完整列表请参见 [Zcash生态系统钱包](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | 首个面向 Zcash 的 JavaScript SDK，由 ChainSafe 为浏览器环境构建。它支撑了 Zcash Shielded Wallet snap，后者将屏蔽的 ZEC 带到了 MetaMask。 |

## X

| 术语 | 定义 |
|------|-----------|

## Y

| 术语 | 定义 |
|------|-----------|
| YWallet | 一款注重隐私的 Zcash 钱包，支持 Orchard、Sapling 和透明地址，以快速同步著称。已不再维护：其开发者已确认不会为 Ironwood 更新它，因此它无法再跟上网络。同一开发者的 Zkool 是仍在维护的继任者。 |

## Z

| 术语 | 定义 |
|------|-----------|
| Zcash | 使用 zk-SNARKs 的注重隐私的加密货币。在透明（Bitcoin 风格）支付与完全屏蔽支付之间架起桥梁。 |
| Zcash Foundation | 支持 Zcash 生态系统的独立非营利组织，资助开发并推广隐私。 |
| Zcash 网络 | 由节点组成的点对点网络，负责验证交易并维护 blockchain。 |
| ZEC | Zcash 的官方货币代码。 |
| Z3 stack | 共同取代 zcashd 的三个程序：用于节点的 Zebra、用于索引的 Zaino、用于钱包的 Zallet。[Z3 stack](/zcash-tech/z3-stack) |
| Zerocash | Zcash 所基于的学术协议（2014 年）。 |
| Zaino | 一个索引器，从 Zebra 节点为钱包提供数据，由 Zingo Labs 用 Rust 编写。它接手了 zcashd 过去为轻钱包所做的索引工作。[Zaino](/zcash-tech/zaino) |
| Zakura | 一个独立的 Zcash 全节点，为规模而构建，由 Sean Bowe 和 Dev Ojha 领导。它同步更快，原生裁剪区块，并可在其之上运行 zcashd，以支持仍然依赖它的软件。[Zakura节点](/zcash-tech/zakura-node) |
| Zallet | 取代 zcashd 钱包的钱包。请迁移现有的 `wallet.dat`，而不是从头开始。[Zallet](/zcash-tech/zallet) 以及 [Zallet快速参考](/using-zcash/zallet-quick-reference-guide) |
| Zebra | 取代 zcashd 的全节点，由 Zcash Foundation 维护。如果你需要验证节点，请运行它。[Zebra全节点](/zcash-tech/zebra-full-node) |
| zcashd | 最初的 Zcash 全节点和钱包，现已退役。版本 6.20.0 于 2026 年 7 月 18 日在区块 3417100 处自行关闭，且从未支持 NU6.3。请改用 Z3 stack 或 Zakura。[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash 改进提案——用于提出并批准协议变更的社区治理流程。[ZIP仓库](https://github.com/zcash/zips) |
| ZODL | Zcash 开放开发实验室（Open Development Lab）。该独立组织于 2026 年初由 Josh Swihart 以及前 Electric Coin Company 工程团队在因与 Bootstrap 的治理纠纷而辞职后创立。它在 2026 年 3 月筹集了超过 2500 万美元的种子资金，并维护 ZODL 钱包，该钱包于 2026 年 2 月从 Zashi 更名而来。[zodl.com](https://zodl.com) |
| zk-SNARKs | 零知识简明非交互式知识论证（Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge）——为 Zcash 屏蔽交易提供动力的密码学。允许在不泄露任何秘密信息的情况下证明某个陈述（例如有效的花费）。 |
| ZSA（Zcash 屏蔽资产） | 用户发行的代币，继承 Zcash 的屏蔽隐私，让 ZEC 以外的资产能够在网络上私密转移。规定于 [ZIP 226](https://zips.z.cash/zip-0226)。它不属于 NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。 |

---

**最后更新：** 2026 年 10 月
**想贡献？** [在 GitHub 上编辑此页面](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
