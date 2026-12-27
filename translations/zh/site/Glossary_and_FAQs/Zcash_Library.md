# Zcash 词库

这是一本全面的术语表，收录了与 Zcash 相关的关键术语、概念和资源。你可以在这里统一查找发布说明、论坛帖子或钱包更新日志中的术语。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 术语 | 定义 |
|------|-----------|
| 操作 | Orchard 协议不会为每笔 Spend 和 Output 分别创建多个证明，而是将它们合并为一个 Action。 |
| 地址 | Zcash 有屏蔽地址（zaddr）和透明地址（taddr）。统一地址（UA）可打包多种接收方类型，让发送方的钱包选择双方都支持的最佳类型。相关规范见 [ZIP 316](https://zips.z.cash/zip-0316)。[统一地址](/zcash-tech/unified-addresses) |
| Arborist Call | 每两周举行一次的会议，介绍 Zcash 协议和研究的开发进展。会议由 Zcash 社区论坛和 Discord 主办。[会议记录](https://github.com/ZcashCommunityGrants/arboretum-notes) / [论坛公告](https://forum.zcashcommunity.com) |
| 自动屏蔽 | 让用户（更具体地说，是用户的钱包）能够自动将资金从透明地址转移到最新的屏蔽 ZEC pool。 |

## B

| 术语 | 定义 |
|------|-----------|
| 基准测试 | 矿工可以提交用于挖掘 Zcash 的各类硬件效率指标。[查看这里](https://zcashbenchmarks.info) |
| 区块 | 区块是 Zcash blockchain 中的一条记录，包含在网络上发送的一组交易。平均每 25 秒就会有一个新区块添加到 blockchain 上（NU7 于 2026 年 11 月激活前，平均为 75 秒）。 |
| 区块浏览器 | 一种在线工具，可查看 blockchain 上所有过去和当前的交易。[Zcash 区块浏览器](https://zcashexplorer.app/) |
| 博客 | [ZODL 博客（前称 Electric Coin Co）](https://zodl.com/blog/) / [Zcash Foundation 博客](https://zfnd.org/blog/) / [ZecHub 新闻简报](https://zechub.substack.com/) |
| Blossom | Zcash 的第 3 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 术语 | 定义 |
|------|-----------|
| Canopy | Zcash 的第 5 次重大网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| Commitment Scheme | 允许承诺方用一段简短字符串对多项式作出承诺，验证方可用它确认所声称的多项式求值是否正确。这有助于降低 Zcash 协议中的通信成本。 |
| 社区 | [官方 Zcash 社区论坛](https://forum.zcashcommunity.com) / [Zcash 社区 Discord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash 研发 Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | 一种拟议中的混合共识设计，让权益证明与 Zcash 现有的工作量证明并行运行。Shielded Labs 负责推进这项工作，并从 `crosslink_monolith` 仓库运行名为 Feature Net 的测试网络。较早的 `zebra-crosslink` 原型仓库已于 2026 年 11 月弃用。Crosslink 目前并非 Zcash 的组成部分。[Crosslink 协议](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODL 钱包的一项功能，可让你花费屏蔽 ZEC，同时以收款人偏好的资产和链向其付款，并通过 NEAR Intents 路由，而无需使用中心化交易所。 |
| Cypherpunk Zero | 由 ECC、插画家 Stranger Wolf、Mighty Jaxx 和部分生态合作伙伴共同打造的创意宇宙与协作项目。[Cypherpunk Zero 社交平台](https://x.com/cypherpunkZero) / [OpenSea 系列](https://opensea.io/collection/cypherpunk-zero) |

## D

| 术语 | 定义 |
|------|-----------|
| DeFi | 将 ZEC 与 DeFi 集成的项目：[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| 解除屏蔽 | 指将交易从 zaddr（屏蔽地址）发送到 taddr（透明地址）。交易来源不可见，但资金会进入公开可见的价值 pool。 |
| 开发者资源 | [开发者资源](https://www.zcashcommunity.com/developers/) |
| 文档 | [官方文档](https://zcash.readthedocs.io/en/latest/) |

## E

| 术语 | 定义 |
|------|-----------|
| ECC | Electric Coin Company，推出 Zcash 协议的团队，先前名为 Zcash Company。其整个工程团队在 2026 年 1 月与 Bootstrap 董事会发生治理争议后辞职，随后成立了 ZODL。 |
| ECDSA | 椭圆曲线数字签名算法是一种具备密码学安全性的数字签名方案。ECDSA 签名和验证算法依赖椭圆曲线点乘法。 |
| 教育 | 讲解 Zcash 的教学视频 [点此查看](https://www.zcashcommunity.com/zcash-education/) |
| 加密备忘录 | 发送到屏蔽地址的交易中附加的一个字段，支付的接收方可以看到。加密备忘录只有发送方和接收方可见。 |
| Equihash | Zcash 使用的、以内存为导向的工作量证明挖矿算法。 |
| 活动 | 可在 [Luma](https://luma.com/zcash) 和 [Zcash Foundation](https://zfnd.org/zf-events/) 查看与 Zcash 相关的活动日历。 |
| 交易所 | [支持 Zcash 的交易所列表](https://z.cash/exchanges/) |

## F

| 术语 | 定义 |
|------|-----------|
| Fiat-Shamir | 一种将交互式知识证明转化为基于该证明的数字签名的技术。借助这种方法，可以公开证明某个事实（例如掌握某个秘密），而不泄露其底层信息。 |
| 形式化验证 | 通过数学证明系统的行为完全符合规范，而非仅仅依赖测试。zkSecurity 和 ZODL 的贡献者使用 Lean 定理证明器对 Ironwood Action 电路进行了这种验证，以证明其中不存在可靠性漏洞。 |
| 创始人奖励 | 每个区块奖励最初有 20% 分配给创始人、ECC 和 Zcash Foundation。该奖励在 2020 年 11 月首次减半时结束，之后由开发者基金取代；如今，开发者基金包括 Zcash Community Grants 份额和延期开发者基金锁箱（见 NU6）。 |
| Free2Z | 一个由 Zcash 驱动的匿名内容与隐私捐赠工具。[Free2Z](https://free2z.com) |
| FROST | 灵活的轮次优化 Schnorr 阈值签名方案。[研究论文](https://eprint.iacr.org/2020/852) |

## G

| 术语 | 定义 |
|------|-----------|
| 治理 | ZIP流程中的决策会写入Zcash规范以及运行网络的软件中。当网络的大多数参与者采用升级且不破坏共识时，这些变更便会在链上获得批准。[完整协议历史](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 术语 | 定义 |
|------|-----------|
| Halo | 无需可信设置即可升级电路，让 Zcash 屏蔽协议能够更灵活地进行未来改进和扩展。[技术解读](https://z.cash/learn/what-is-halo-for-zcash/) |
| 分层确定性钱包 | 分层确定性钱包可从一个种子生成一系列密钥对，既便于使用和管理，也能提供高级别的安全性。 |
| Heartwood | Zcash 的第 4 次重大网络升级。[更多信息](https://z.cash/upgrade/heartwood/) |

## I

| 术语 | 定义 |
|------|-----------|
| 指数 | CoinDesk 的 ZCX 指数代表 Zcash 的实时美元等值现货汇率。[价格指数](https://www.coindesk.com/indices/zcx/) |
| 集成 | 你可以通过多家第三方服务提供商接受 Zcash payments。[支付处理商](/using-zcash/payment-processors) |
| 交互式证明系统 | 一种抽象机器，将计算建模为两方之间的消息交换：证明者和验证者。 |
| 投资 | 为希望获得 Zcash 投资敞口的机构投资者或家族办公室提供多种金融投资选择。[完整列表](https://z.cash/investors/) |
| Ironwood | NU6.3 网络升级已于 2026 年 7 月 28 日在主网上线，对应区块高度 3,428,143。Ironwood 新增了一个基于经过修正的 Orchard 电路构建的屏蔽 pool，并封存了原有的 Orchard pool，让任何人都可以检查流通供应量是否真实。其共识规则见 [ZIP 258](https://zips.z.cash/zip-0258)。[Ironwood](/zcash-tech/ironwood) |

## J

| 术语 | 定义 |
|------|-----------|
| JubJub | 一种椭圆曲线，专为在 zk-SNARK 电路中高效实现而设计。 |

## K

| 术语 | 定义 |
|------|-----------|
| Keystone 钱包 | 一款采用隔离网络设计的硬件钱包，原生支持 Zcash（Orchard 屏蔽），并兼容 ZODL，可用于冷签名。[Keystone](https://keyst.one) |

## L

| 术语 | 定义 |
|------|-----------|
| Layer-1 | 指基础网络及其底层基础设施。Layer-1 区块链无需依赖其他网络即可验证并最终确认交易。Zcash 是一个 L1 blockchain。 |
| librustzcash | 一个 Rust 工作区，包含使用 Zcash 所需的所有 crate 和依赖项。[仓库](https://github.com/zcash/librustzcash) |
| lightwalletd | 一种无状态服务器，为轻客户端提供 blockchain 信息。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 术语 | 定义 |
|------|-----------|
| 指标 | 可在 [此处](https://tokenterminal.com/explorer/projects/zcash/metrics/all)查看网络指标。 |
| 元数据 | 与用户的 Zcash 交易一同生成的数据。这可能包括区块高度、交易版本或过期高度等。 |
| 移动 SDK | 一种轻量级 SDK，可将 Android 连接到 Zcash，让第三方 Android 应用发送和接收屏蔽交易。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| 挖矿 | 对于每个区块，Zcash 网络中的节点会进行复杂的数学计算，根据自我调整的难度竞相求解。[指南](https://z.cash/mining-zcash/) |
| 多重签名 | 一种需要多个私钥签名才能花费资金的地址。原生多重签名脚本仅适用于透明地址。屏蔽阈值签名正在通过 FROST 开发。 |

## N

| 术语 | 定义 |
|------|-----------|
| 网络可持续机制（NSM） | Shielded Labs 提出的一项提案，计划销毁部分交易手续费，避免协议的长期安全预算完全依赖增发。相关规范见 ZIP 234，目前正在 2026 年进行审查。 |
| Nighthawk | Nighthawk Apps 曾推出的一款 Zcash 移动钱包。其 Zcash 钱包已不再维护，Nighthawk Wallet 3.0 则是为 DarkFi 构建的。要从旧版 Nighthawk 种子转移资金，请参阅 [恢复资金](/using-zcash/recovering-funds)。 |
| Noir 钱包 | 一款由 Zcash Community Grants 支持的 Zcash 浏览器扩展钱包，可将屏蔽 ZEC 直接连接到浏览器应用，而无需依赖二维码和手动转账。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcash 的第 6 次重大网络升级，引入了 Orchard 屏蔽 pool 和统一地址。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcash 的第 7 次重大网络升级，调整区块补贴，以资助 Zcash Community Grants 计划和延期开发者基金锁箱。该升级于 2024 年末激活。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwood 之后的网络升级，于 2026 年 11 月 6 日（UTC）在主网激活，区块高度为 3,543,405。根据 [ZIP 259](https://zips.z.cash/zip-0259)，该升级引入 25 秒区块（ZIP 218）、带手续费回收机制的网络可持续机制（ZIP 235 和 237），并终止 4 版交易，导致 Sprout 资金无法花费（ZIP 2003）。该升级未新增交易格式；Tachyon 和 Zcash 屏蔽资产不在其中。 |

## O

| 术语 | 定义 |
|------|-----------|
| 隐匿式同步 | Project Tachyon 正在开发的一种方法，让钱包可以向不受信任的服务器请求所需数据，同时不透露自己要查询哪些 note。由于协议以不可关联的方式让 nullifier 演变，服务器永远不会得知你的 nullifier。[说明](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | 在 NU5 中引入的屏蔽 pool。发现可靠性漏洞后，Ironwood 将其封存，因此你无法再在 Orchard 内发送或接收。资金只能通过 turnstile 转出。[屏蔽池](/using-zcash/shielded-pools) |
| Overwinter | Zcash 的第 1 次网络升级。[更多信息](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 术语 | 定义 |
|------|-----------|
| 支付 | 通过多家不同的支付服务提供商，可以使用 Zcash 进行日常购物。[支付应用](https://z.cash/pay-with-zcash/) |
| PCD（携带证明的数据） | 一种基本技术，让数据随附自身正确性的证明一起传输，因此组合数据时也会组合其证明。Project Tachyon 围绕 PCD 重建屏蔽协议，让每个钱包携带递归证明，证明自身余额正确，无需重新扫描链。Zcash 实现为 [Ragu](https://github.com/tachyon-zcash/ragu)，基于 Halo，且无需可信设置。 |
| 点对点网络 | P2P 网络以去中心化为基础，是 blockchain 技术的基础架构。 |
| PIR（隐私信息检索） | 一类技术，让你可以从服务器获取一条记录，而不让服务器知道你请求的是哪条记录。Zcash 正在积极研究这项技术，希望轻钱包能够在不泄露检索目标的情况下获取所需信息。 |
| 播客 | [Radiolab（Zcash 仪式）](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast 西班牙语版](https://www.youtube.com/@ZcastEsp) |

## Q

| 术语 | 定义 |
|------|-----------|
| 二维码 | 一种机器可读的编码，用于编码 Zcash 地址，便于扫描。在现代 Zcash 钱包中，统一地址（UA）通常通过二维码分享。 |
| 量子可恢复性 | Ironwood note 的一种属性，由 [ZIP 2005](https://zips.z.cash/zip-2005) 规定；如果未来的量子计算机破解了当前保护它的密码学技术，该属性可确保币的链上记录仍可恢复。这是一种恢复途径，而非抗量子能力，且适用于 Ironwood note，不适用于现有的 Sprout、Sapling 或 Orchard 资金。 |

## R

| 术语 | 定义 |
|------|-----------|
| 恢复短语 | 由 12 或 24 个词组成的序列，用于备份和恢复钱包。在 Zcash 中，这个短语可重新生成花费密钥和 viewing key，因此对资金恢复和安全至关重要。 |

## S

| 术语 | 定义 |
|------|-----------|
| Sapling | 一项重要的网络升级，为屏蔽交易带来了显著的效率提升，并为移动端应用铺平了道路。在区块高度 419200 激活。 |
| 选择性披露 | 允许屏蔽地址的所有者有选择地向第三方分享 viewing key 或支付披露信息，同时对其他人保密数据。 |
| 屏蔽地址 | 也称为 zaddr。以 z 开头。使用 zk-SNARKs 隐藏发送方、接收方、金额和备忘录。 |
| Shielded Labs | 一个致力于研究 Zcash 协议经济学和共识的独立组织。目前负责领导 Crosslink 和网络可持续性机制。[GitHub](https://github.com/ShieldedLabs) |
| 屏蔽交易 | 仅在屏蔽地址之间进行的交易。在 blockchain 上完全保密。 |
| Sol/s | 每秒解出的解数量——用于衡量 Equihash 挖矿性能。 |
| 花费密钥 | 允许从屏蔽地址中花费资金的私钥（也可用于查看余额和历史记录）。 |
| Sprout | Zcash 最初的屏蔽协议版本（于 2016 年推出）。 |

## T

| 术语 | 定义 |
|------|-----------|
| Tachyon | Zcash 的扩容计划。它不属于 NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。该计划旨在让钱包不再扫描每个区块，而改为使用携带证明的钱包状态、无感知同步和可修剪的节点状态，从而实现每秒数千笔屏蔽交易的吞吐量。[项目网站](https://tachyon.z.cash/overview/) |
| TAZ | 测试网 Zcash（无价值的测试货币）。 |
| 测试网 | 用于在主网部署前测试网络升级和功能的独立 blockchain。 |
| 尾随最终性层（TFL） | 研究在 Zcash 的工作量证明链之后添加最终性层，使近期区块无需替换挖矿即可最终确定。Crosslink 是由此形成的设计。 |
| 交易 | 用户之间的一笔支付，提交到网络后最终会在区块中得到确认。 |
| 交易过期时间 | 用于限制尚未挖出的支付可被纳入区块的区块高度。具有非零过期高度 N 的普通支付可在区块 N 或更早的区块中挖出，但不能在 N+1 挖出。高度为 0 时表示禁用过期时间。这不是自动退款计时器。[ZIP 203](https://zips.z.cash/zip-0203) |
| 交易手续费 | 钱包根据交易的逻辑操作计算（[ZIP 317](https://zips.z.cash/zip-0317)）。自 2026 年 11 月 19 日主网区块 3,590,000 起，每项操作收取 1,000 zatoshis，因此最低为 0.00002 ZEC（[ZIP 2009](https://zips.z.cash/zip-2009)）；此前每项操作收取 5,000，最低为 0.0001 ZEC。节点可能拒绝转发手续费较低的交易。[更多信息](/using-zcash/transactions#zcash-fees) |
| 透明地址 | 也称为 taddr。以 t 开头。完全公开（类似 Bitcoin）。 |
| 透明交易 | 仅在透明地址之间进行的交易，所有信息均公开可见。 |
| turnstile | 用于跟踪进出每个屏蔽 pool 的价值总量的记账规则，确保任何 pool 释放的价值都不会超过其接收的价值。在 Zcash 历史上的每次 pool 转换中都会使用，目前用于监管从 Orchard 迁移到 Ironwood 的过程。[更多信息](/zcash-tech/the-turnstile) |

## U

| 术语 | 定义 |
|------|-----------|
| 统一地址 | 一种现代地址格式（于 NU5 引入），可通过一个字符串同时用于透明支付和屏蔽支付。 |
| 升级激活 | 网络升级（例如 NU5、NU6）自动激活时所在的特定区块高度。 |

## V

| 术语 | 定义 |
|------|-----------|
| Viewing Key | 一种私钥，可让你查看屏蔽地址的余额和交易历史记录，但不能花费其中的资金。 |

## W

| 术语 | 定义 |
|------|-----------|
| 钱包 | 用于存储私钥并收发 ZEC 的软件或硬件。目前活跃的钱包包括 ZODL（iOS/Android）、Zingo!（移动端/桌面端）、Zkool（移动端/桌面端）、Zallet（全节点钱包，测试版）和 Keystone（硬件）。完整列表请参见 [Zcash 生态系统钱包](https://z.cash/ecosystem/?wallets=#tag-wallets) |
| WebZjs | 首个面向 Zcash 的 JavaScript SDK，由 ChainSafe 为浏览器环境打造。它为 Zcash Shielded Wallet snap 提供支持，让 ZEC 屏蔽支付功能进入 MetaMask。 |

## X

| 术语 | 定义 |
|------|-----------|

## Y

| 术语 | 定义 |
|------|-----------|
| YWallet | 一款注重隐私的 Zcash 钱包，支持 Orchard、Sapling 和透明地址，以同步速度快而闻名。该钱包已停止维护：其开发者已确认不会为 Ironwood 更新，因此它已无法跟上网络。由同一位开发者开发的 Zkool 是其仍在维护的后继产品。 |

## Z

| 术语 | 定义 |
|------|-----------|
| Zcash | 一种使用 zk-SNARKs、注重隐私的加密货币。它连接透明支付（类似 Bitcoin）和完全屏蔽支付。 |
| Zcash Foundation | 一个独立的非营利组织，支持 Zcash 生态系统、资助开发并推广隐私。 |
| Zcash 网络 | 一个点对点节点网络，用于验证交易并维护 blockchain。 |
| ZEC | Zcash 的官方货币代码。 |
| Z3 stack | 共同取代 zcashd 的 3 个程序：用于节点的 Zebra、用于索引的 Zaino、用于钱包的 Zallet。[Z3 stack](/zcash-tech/z3-stack) |
| Zerocash | Zcash 所依据的学术协议（2014 年）。 |
| Zaino | 一个从 Zebra 节点提供钱包数据的索引器，由 Zingo Labs 使用 Rust 编写。它接替了 zcashd 为轻钱包执行的索引工作。[Zaino](/zcash-tech/zaino) |
| Zakura | 一个独立的 Zcash 全节点，专为扩展规模而构建，由 Sean Bowe 和 Dev Ojha 领导。它同步速度更快，可原生修剪区块，并可在自身之上运行 zcashd，供仍依赖它的软件使用。[Zakura 节点](/zcash-tech/zakura-node) |
| Zallet | 取代 zcashd 钱包的钱包。将现有的 `wallet.dat` 转移过来即可，无需从头开始。[Zallet](/zcash-tech/zallet) 和 [Zallet 快速参考](/using-zcash/zallet-quick-reference-guide) |
| Zebra | 取代 zcashd 的全节点，由 Zcash Foundation 维护。如果你需要运行验证节点，可以使用它。[Zebra 全节点](/zcash-tech/zebra-full-node) |
| zcashd | 最初的 Zcash 全节点和钱包，现已退役。6.20.0 版本于 2026 年 7 月 18 日在区块高度 3417100 时自行关闭，且从未支持 NU6.3。请改用 Z3 stack 或 Zakura。[迁移指南](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash 改进提案——社区用于提议和批准协议变更的治理流程。[ZIP 仓库](https://github.com/zcash/zips) |
| ZODL | Zcash 开放开发实验室。该独立组织由 Josh Swihart 和前 Electric Coin Company 工程团队于 2026 年初创立，此前他们因与 Bootstrap 的治理争议而辞职。该组织于 2026 年 3 月募集了超过 2500 万美元的种子资金，并维护 ZODL 钱包；该钱包于 2026 年 2 月从 Zashi 更名而来。[zodl.com](https://zodl.com) |
| zk-SNARKs | 零知识简洁非交互式知识论证——为 Zcash 屏蔽交易提供支持的密码学技术。可在不泄露任何秘密信息的情况下证明某个陈述（例如有效花费）成立。 |
| ZSA（Zcash 屏蔽资产） | 由用户发行的代币，继承 Zcash 的屏蔽隐私特性，让 ZEC 以外的资产也能在网络上私密转移。由 [ZIP 226](https://zips.z.cash/zip-0226) 规定。它不属于 NU7（[ZIP 259](https://zips.z.cash/zip-0259)），也没有激活日期。 |

---

**最后更新：** 2026 年 10 月
**想要参与贡献？** [在 GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md) 上编辑此页面
