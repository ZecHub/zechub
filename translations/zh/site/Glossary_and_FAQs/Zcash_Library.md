# Zcash 资料库

这是 Zcash 相关关键术语、概念和资源的综合词汇表。这里是统一的资料库，可用于查找发行说明、论坛帖子或钱包更新日志中的术语。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 术语 | 定义 |
|------|-----------|
| 操作 | Orchard 协议不会为每笔 Spend 和 Output 分别创建多个证明，而是将它们合并为一个 Action。 |
| 地址 | Zcash 有屏蔽地址（zaddr）和透明地址（taddr）。统一地址（UA）将多种接收方类型整合在一起，让发送方的钱包可以选择双方都支持的最佳类型。相关规范见 [ZIP 316](https://zips.z.cash/zip-0316)。[统一地址](/zcash-tech/unified-addresses) |
| Arborist 电话会议 | 每两周举行一次，介绍 Zcash 协议和研究开发的最新进展。会议由 Zcash 社区论坛和 Discord 主办。[会议记录](https://github.com/ZcashCommunityGrants/arboretum-notes) / [论坛公告](https://forum.zcashcommunity.com) |
| 自动屏蔽 | 让用户（更具体地说，是他们的钱包）能够自动将资金从透明地址转移到最新的屏蔽 ZEC pool。 |

## B

| 术语 | 定义 |
|------|-----------|
| 基准测试 | 矿工可以提交用于挖掘 Zcash 的各种硬件的效率指标。[点击此处查看](https://zcashbenchmarks.info) |
| 区块 | 区块是 Zcash blockchain 中的一条记录，其中包含在网络上发送的一组交易。平均而言，大约每 25 秒就会有一个新区块添加到 blockchain 中（在 NU7 于 2026 年 11 月激活前为 75 秒）。 |
| 区块浏览器 | 一种在线工具，可查看 blockchain 上过去和当前的所有交易。[Zcash 区块浏览器](https://zcashexplorer.app/) |
| 博客 | [ZODL 博客（原名 Electric Coin Co）](https://zodl.com/blog/) / [Zcash Foundation 博客](https://zfnd.org/blog/) / [ZecHub 新闻简报](https://zechub.substack.com/) |
| Blossom | Zcash 的第 3 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 术语 | 定义 |
|------|-----------|
| Canopy | Zcash 的第 5 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Commitment 方案 | 允许提交者用一个短字符串对多项式作出 commitment，验证者可用它确认对该多项式所声称的求值。此方法有助于降低 Zcash 协议中的通信成本。 |
| 社区 | [官方 Zcash 社区论坛](https://forum.zcashcommunity.com) / [Zcash 社区 Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash 研发 Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | 一种提议中的混合共识设计，让权益证明与 Zcash 现有的工作量证明并行运行。Shielded Labs 负责推进这项工作，并通过 `crosslink_monolith` 仓库运行名为 Feature Net 的测试网络。较早的 `zebra-crosslink` 原型仓库已于 2026 年 11 月退役。Crosslink 目前不是 Zcash 的组成部分。[Crosslink 协议](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODL 钱包的一项功能，让你可以花费屏蔽 ZEC，同时让接收方通过 NEAR Intents 收到其偏好的资产和链上的资金，而无需经过中心化交易所。 |
| Cypherpunk Zero | 由 ECC、插画师 Stranger Wolf、Mighty Jaxx 和精选生态合作伙伴共同打造的创意宇宙与协作项目。[Cypherpunk Zero 社交媒体](https://x.com/cypherpunkZero) / [OpenSea 系列](https://opensea.io/collection/cypherpunk-zero) |

## D

| 术语 | 定义 |
|------|-----------|
| DeFi | 将 ZEC 与 DeFi 集成的项目：[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| 解除屏蔽 | 指交易从 zaddr（屏蔽地址）发送到 taddr（透明地址）。不过，交易的来源不可见，资金会进入一个公开可见的数值 pool。 |
| 开发者资源 | [开发者资源](https://www.zcashcommunity.com/developers/) |
| 文档 | [官方文档](https://zcash.readthedocs.io/en/latest/) |

## E

| 术语 | 定义 |
|------|-----------|
| ECC | Electric Coin Company 是推出 Zcash 协议的团队，此前名为 Zcash Company。该团队全体工程师在 2026 年 1 月与 Bootstrap 董事会发生治理争议后辞职，随后成立了 ZODL。 |
| ECDSA | 椭圆曲线数字签名算法是一种具有密码学安全性的数字签名方案。ECDSA 的签名和验证算法依赖椭圆曲线点乘法。 |
| 教育 | 介绍 Zcash 的学习类视频 [点击此处](https://www.zcashcommunity.com/zcash-education/) |
| 加密备忘录 | 发往屏蔽地址的交易中一个额外字段，支付接收方可以查看。加密备忘录只有发送方和接收方可见。 |
| Equihash | Zcash 使用的面向内存的工作量证明挖矿算法。 |
| 活动 | 可在 [Luma](https://luma.com/zcash) 和 [Zcash Foundation](https://zfnd.org/zf-events/) 查看与 Zcash 相关的活动日历。 |
| 交易所 | [支持 Zcash 的交易所列表](https://z.cash/exchanges/) |

## F

| 术语 | 定义 |
|------|-----------|
| Fiat-Shamir | 一种将交互式知识证明转换为基于该证明的数字签名的技术。这样，无需透露底层信息，也能公开证明某项事实（例如，知晓某个秘密）。 |
| 形式化验证 | 通过数学证明系统的行为完全符合规范，而不是仅依赖测试。zkSecurity 和 ZODL 的贡献者使用 Lean 定理证明器，以这种方式验证了 Ironwood Action 电路，从而证明其中不存在健全性漏洞。 |
| 创始人奖励 | 每个区块奖励中原先分配给创始人、ECC 和 Zcash Foundation 的 20%。该奖励于 2020 年 11 月首次减半时结束，之后由开发者基金取代；如今，该基金包括 Zcash Community Grants 份额和递延开发者基金锁箱（见 NU6）。 |
| Free2Z | 由 Zcash 提供支持的匿名内容和隐私捐赠工具。[Free2Z](https://free2z.com) |
| FROST | 灵活的轮次优化 Schnorr 阈值签名方案。[研究论文](https://eprint.iacr.org/2020/852) |

## G

| 术语 | 定义 |
|------|-----------|
| 治理 | ZIP 流程中的决策会写入 Zcash 规范，也会体现在运行网络的软件中。当网络中的多数参与者采用升级，且升级不会破坏共识时，这些变更就会在链上获得批准。[完整协议历史](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 术语 | 定义 |
|------|-----------|
| Halo | 无需可信设置即可升级电路，使 Zcash 屏蔽协议能更灵活地进行未来改进和扩展。[技术解读](https://z.cash/learn/what-is-halo-for-zcash/) |
| HD 钱包 | 分层确定性钱包可从一个种子生成一系列密钥对，兼具便利性、易管理性和高级别安全性。 |
| Heartwood | Zcash 的第 4 次重大网络升级。[更多信息](https://z.cash/upgrade/heartwood/) |

## I

| 术语 | 定义 |
|------|-----------|
| 指数 | CoinDesk 的 ZCX 指数代表 Zcash 以美元计价的实时现货汇率。[价格指数](https://www.coindesk.com/indices/zcx/) |
| 集成 | 你可以通过多家第三方服务提供商接受 Zcash payments。[支付处理商](/using-zcash/payment-processors) |
| 交互式证明系统 | 一种抽象机器，将计算建模为两方之间的消息交换：证明者和验证者。 |
| 投资 | 机构投资者或家族办公室可通过多种金融工具投资 Zcash。[完整列表](https://z.cash/investors/) |
| Ironwood | 网络升级 NU6.3 自 2026 年 7 月 28 日区块高度 3,428,143 起在主网上线。Ironwood 新增了一个基于修正后的 Orchard 电路构建的屏蔽 pool，并封存了原有的 Orchard pool，使任何人都可以检查流通供应量是否真实。其共识规则详见 [ZIP 258](https://zips.z.cash/zip-0258)。[Ironwood](/zcash-tech/ironwood) |

## J

| 术语 | 定义 |
|------|-----------|
| JubJub | 一种椭圆曲线，专为在 zk-SNARK 电路中高效实现而设计。 |

## K

| 术语 | 定义 |
|------|-----------|
| Keystone 钱包 | 一款隔离网络的硬件钱包，原生支持 Zcash（Orchard 屏蔽），并兼容 ZODL，可用于冷签名。[Keystone](https://keyst.one) |

## L

| 术语 | 定义 |
|------|-----------|
| 第 1 层 | 指基础网络及其底层基础设施。第 1 层 blockchain 无需依赖其他网络即可验证并最终确认交易。Zcash 是一个第 1 层 blockchain。 |
| librustzcash | 一个 Rust 工作区，包含使用 Zcash 所需的所有 crate 和依赖项。[仓库](https://github.com/zcash/librustzcash) |
| lightwalletd | 一种无状态服务器，为轻客户端提供 blockchain 信息。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 术语 | 定义 |
|------|-----------|
| 指标 | 网络指标可在此处查看：[点击此处](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| 元数据 | 随用户的 Zcash 交易一同生成的数据。可能包括区块高度、交易版本或过期高度等。 |
| 移动 SDK | 一款轻量级 SDK，可将 Android 连接到 Zcash，让第三方 Android 应用发送和接收屏蔽交易。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| 挖矿 | 每产生一个区块，Zcash 网络中的节点便会根据自动调整的难度，通过复杂的数学计算相互竞争以找到解。[指南](https://z.cash/mining-zcash/) |
| 多重签名 | 一种需要多个私钥签名才能花费资金的地址。原生多重签名脚本仅适用于透明地址。屏蔽阈值签名正在通过 FROST 开发。 |

## N

| 术语 | 定义 |
|------|-----------|
| 网络可持续性机制（NSM） | Shielded Labs 提出的一项方案，旨在销毁部分交易手续费，使协议的长期安全预算不完全依赖增发。该方案在 ZIP 234 中规定，2026 年仍在审议中。 |
| Nighthawk | 由 Nighthawk Apps 推出的旧版 Zcash 移动钱包。其 Zcash 钱包已停止维护，Nighthawk Wallet 3.0 则是为 DarkFi 打造的。若要从旧版 Nighthawk 种子转移资金，请参阅 [恢复资金](/using-zcash/recovering-funds)。 |
| Noir 钱包 | 一款由 Zcash Community Grants 支持的 Zcash 浏览器扩展钱包，可将屏蔽 ZEC 直接连接到浏览器应用，而无需依赖二维码和手动转账。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcash 的第 6 次重大网络升级，引入了 Orchard 屏蔽 pool 和统一地址。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcash 的第 7 次重大网络升级，调整区块补贴，为 Zcash Community Grants 计划和递延开发者基金锁箱提供资金。于 2024 年末激活。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwood 之后的网络升级，于 2026 年 11 月 6 日（UTC）在主网区块高度 3,543,405 激活。根据 [ZIP 259](https://zips.z.cash/zip-0259)，此次升级将区块间隔缩短至 25 秒（ZIP 218），引入带手续费回收机制的网络可持续性机制（ZIP 235 和 237），并终止版本 4 交易，导致 Sprout 资金无法花费（ZIP 2003）。此次升级未新增交易格式；Tachyon 和 Zcash 屏蔽资产不在此次升级范围内。 |

## O

| 术语 | 定义 |
|------|-----------|
| 遗忘式同步 | Project Tachyon 正在开发的一种方法，让钱包可以向不可信服务器请求所需数据，同时不透露自己查询的是哪些 note。由于协议以不可关联的方式更新 nullifier，服务器永远无法得知你的 nullifier。[说明文章](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | 在 NU5 中引入的屏蔽 pool。发现健全性漏洞后，Ironwood 将其封存，因此你无法再在 Orchard 内发送或接收资金。资金只能通过 turnstile 转出。[屏蔽池](/using-zcash/shielded-pools) |
| Overwinter | Zcash 的第 1 次网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 术语 | 定义 |
|------|-----------|
| 支付 | 通过多家不同的支付服务提供商，可以使用 Zcash 进行日常购物。[支付应用](https://z.cash/pay-with-zcash/) |
| PCD（携带证明的数据） | 一种基础机制，数据会与证明自身正确性的证明一同传输，因此组合数据也会组合相应的证明。Project Tachyon 围绕 PCD 重建屏蔽协议，让每个钱包携带一个递归证明，以证明自身余额正确，而无需重新扫描链。Zcash 的实现是 [Ragu](https://github.com/tachyon-zcash/ragu)，它遵循 Halo，且无需可信设置。 |
| 点对点网络 | P2P 网络基于去中心化理念构建，是 blockchain 技术的基础架构。 |
| PIR（私密信息检索） | 这类技术让你可以从服务器获取记录，同时不让服务器知道你请求的是哪条记录。目前正在积极研究如何将其用于 Zcash，让轻钱包无需泄露查询内容即可检索所需信息。 |
| 播客 | [Radiolab（Zcash 仪式）](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [西班牙语 Zcast](https://www.youtube.com/@ZcastEsp) |

## Q

| 术语 | 定义 |
|------|-----------|
| QR Code | 一种机器可读代码，用于编码Zcash地址，便于扫描。在现代Zcash钱包中，统一地址（Unified Addresses，UAs）通常通过二维码分享。 |
| 量子可恢复性（Quantum Recoverability） | Ironwood note 的一种属性，在[ZIP 2005](https://zips.z.cash/zip-2005)中规定。如果未来的量子计算机破解了目前保护它的密码学机制，这项属性仍能让该币的链上记录得以恢复。这是一种恢复途径，而非抗量子能力；它适用于Ironwood note，不适用于现有的Sprout、Sapling或Orchard资金。 |

## R

| 术语 | 定义 |
|------|-----------|
| 恢复短语（Recovery Phrase） | 一组由 12 或 24 个单词组成的短语，用于备份和恢复钱包。在Zcash中，此短语可重新生成花费密钥和查看密钥，因此对资金恢复和安全至关重要。 |

## S

| 术语 | 定义 |
|------|-----------|
| Sapling | 一次重大的网络升级，为屏蔽交易带来了显著的效率提升，并为移动端的普及铺平了道路。在区块高度 419200 激活。 |
| 选择性披露（Selective Disclosure） | 允许屏蔽地址的所有者有选择地向第三方分享 viewing key 或支付披露信息，同时对其他所有人保密。 |
| 屏蔽地址（Shielded Address） | 也称为 zaddr。以 z 开头。使用zk-SNARKs隐藏发送方、接收方、金额和备忘录。 |
| Shielded Labs | 一个致力于研究Zcash协议经济学和共识的独立组织。目前负责Crosslink和网络可持续性机制。[GitHub](https://github.com/ShieldedLabs) |
| 屏蔽交易（Shielded Transaction） | 仅在屏蔽地址之间进行的交易。在 blockchain 上完全私密。 |
| Sol/s | 每秒求解数——衡量Equihash挖矿性能。 |
| 花费密钥（Spending Key） | 允许从屏蔽地址中花费资金的私钥（也可用于查看余额和历史记录）。 |
| Sprout | Zcash最初的屏蔽协议版本（于 2016 年推出）。 |

## T

| 术语 | 定义 |
|------|-----------|
| Tachyon | Zcash的扩容计划。它不属于NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。它将钱包从扫描每个区块转向携带证明的钱包状态、无感知同步和可裁剪的节点状态，目标是让屏蔽交易吞吐量达到每秒数千笔。[项目网站](https://tachyon.z.cash/overview/) |
| TAZ | 测试网Zcash（无价值的测试货币）。 |
| 测试网（Testnet） | 一个独立的 blockchain，用于在主网上线前测试网络升级和功能。 |
| 尾随最终性层（Trailing Finality Layer，TFL） | 一项研究，探索如何在Zcash的工作量证明链后添加最终性层，使近期区块无需替换挖矿即可最终确认。Crosslink是由此形成的设计。 |
| 交易（Transaction） | 用户之间的一笔支付，提交到网络后最终会在区块中确认。 |
| 交易过期（Transaction Expiry） | 限定未挖出支付可被纳入区块的区块高度上限。普通支付若过期高度 N 非零，就可以在区块 N 或更早的区块中挖出，但不能在 N+1 挖出。高度为 0 时表示不启用过期机制。这不是自动退款计时器。[ZIP 203](https://zips.z.cash/zip-0203) |
| 交易手续费（Transaction Fee） | 默认手续费为 0.0001 ZEC。较高手续费会获得优先处理；手续费过低可能导致延迟或过期。 |
| 透明地址（Transparent Address） | 也称为 taddr。以 t 开头。完全公开（类似 Bitcoin）。 |
| 透明交易（Transparent Transaction） | 仅在透明地址之间进行的交易——所有信息都公开可见。 |
| Turnstile | 一项会计规则，用于追踪有多少价值进入和离开每个屏蔽 pool，确保任何 pool 释放的价值都不会超过流入的价值。它曾用于Zcash历史上的每次 pool 转换，目前正用于保护从Orchard迁移到Ironwood的过程。[更多信息](/zcash-tech/the-turnstile) |

## U

| 术语 | 定义 |
|------|-----------|
| 统一地址（Unified Address） | 一种现代地址格式（在NU5中引入），将透明和屏蔽支付整合到同一个字符串中。 |
| 升级激活（Upgrade Activation） | 网络升级（例如NU5、NU6）自动激活时对应的具体区块高度。 |

## V

| 术语 | 定义 |
|------|-----------|
| Viewing Key | 一种私钥，可让你查看屏蔽地址的余额和交易历史，但不能花费其中的资金。 |

## W

| 术语 | 定义 |
|------|-----------|
| 钱包（Wallet） | 用于存储私钥并让你发送和接收ZEC的软件或硬件。目前活跃的钱包包括ZODL（iOS/Android）、Zingo!（移动端/桌面端）、Zkool（移动端/桌面端）、Zallet（全节点钱包，处于测试阶段）和Keystone（硬件钱包）。完整列表请参阅[Zcash生态系统钱包](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | 首个面向Zcash的JavaScript SDK，由ChainSafe为浏览器环境构建。它是Zcash Shielded Wallet snap 的底层基础，让MetaMask支持了屏蔽ZEC。 |

## X

| 术语 | 定义 |
|------|-----------|

## Y

| 术语 | 定义 |
|------|-----------|
| YWallet | 一款注重隐私的Zcash钱包，支持Orchard、Sapling和透明地址，以快速同步著称。现已停止维护：其开发者已确认不会为Ironwood发布更新，因此它无法继续跟进网络。由同一开发者开发的Zkool是仍在维护的后续产品。 |

## Z

| 术语 | 定义 |
|------|-----------|
| Zcash | 一种使用zk-SNARKs的注重隐私的加密货币。它兼具透明（类似 Bitcoin）和完全屏蔽的支付方式。 |
| Zcash Foundation | 一个独立的非营利组织，支持Zcash生态系统、资助开发并推动隐私保护。 |
| Zcash网络 | 由节点组成的点对点网络，用于验证交易并维护 blockchain。 |
| ZEC | Zcash的官方货币代码。 |
| Z3 堆栈 | 共同取代zcashd的 3 个程序：用于节点的Zebra、用于索引的Zaino、用于钱包的Zallet。[Z3 堆栈](/zcash-tech/z3-stack) |
| Zerocash | Zcash所基于的学术协议（2014 年）。 |
| Zaino | 一个索引器，从Zebra节点为钱包提供数据，由Zingo Labs使用Rust编写。它接手了zcashd过去为轻钱包执行的索引工作。[Zaino](/zcash-tech/zaino) |
| Zakura | 一个独立的、为扩展性而构建的Zcash全节点，由Sean Bowe和 Dev Ojha 负责。它同步更快，原生裁剪区块，并可在自身上运行zcashd，供仍依赖它的软件使用。[Zakura节点](/zcash-tech/zakura-node) |
| Zallet | 用于取代zcashd钱包的钱包。将现有的`wallet.dat`迁移过来即可，无需从头开始。[Zallet](/zcash-tech/zallet)和[Zallet快速参考](/using-zcash/zallet-quick-reference-guide) |
| Zebra | 用于取代zcashd的全节点，由Zcash Foundation维护。如果你需要验证节点，可以运行它。[Zebra全节点](/zcash-tech/zebra-full-node) |
| zcashd | 最初的Zcash全节点和钱包，现已退役。6.20.0 版本于 2026 年 7 月 18 日在区块高度 3417100 时自行关闭，且从未支持NU6.3。请改用 Z3 堆栈或Zakura。[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash改进提案——社区用于提出并批准协议变更的治理流程。[ZIP代码库](https://github.com/zcash/zips) |
| ZODL | Zcash开放开发实验室。该独立组织由Josh Swihart和前Electric Coin Company工程团队于 2026 年初创立，此前他们因与Bootstrap发生治理争议而辞职。它在 2026 年 3 月筹集了超过 2500 万美元的种子资金，并维护ZODL钱包；该钱包于 2026 年 2 月由Zashi更名而来。[zodl.com](https://zodl.com) |
| zk-SNARKs | 零知识简洁非交互式知识论证——为Zcash屏蔽交易提供支持的密码学技术。它允许在不泄露任何秘密信息的情况下证明某项陈述（例如有效花费）。 |
| ZSA（Zcash屏蔽资产） | 用户发行的代币，继承Zcash的屏蔽隐私特性，让ZEC以外的资产也能在网络上私密流转。该标准在[ZIP 226](https://zips.z.cash/zip-0226)中规定。它不属于NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。 |

---

**最后更新：** 2026 年 10 月
**想要贡献吗？** [在GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)上编辑此页面
