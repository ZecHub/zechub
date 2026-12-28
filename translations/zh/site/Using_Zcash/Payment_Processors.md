<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash Payment处理器

商家接受ZEC的几种方式并列对比。除Zcash Payment Service（于 **2026 年 11 月 1 日**加入）和PetraPay（于 **2026 年 12 月 9 日**加入）外，每个条目都已于 **2026 年 7 月 29 日**根据服务提供方自己的网站和 API 核查。

隐私资产的支持情况经常变化，因此每一行都标注了各自的核实日期。如果你几个月后阅读本文，请先查看服务提供方的网站，再进行集成。

<div class="processor-table">

| 处理器 | 托管方式 | 屏蔽ZEC | 自行托管 | 商家手续费 | 地区 / KYC | 核实日期 |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | 非托管 | 支持，通过统一地址使用Orchard | 支持，开源 | 每笔支付 1%，自行托管则免费 | 无 KYC，未注明地区 | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | 非托管，仅使用查看密钥 | 支持，仅支持屏蔽地址（Sapling、Orchard、UA） | 支持，开源 | 无手续费，仅需支付网络手续费 | 全球可用，无 KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | 非托管，仅使用 incoming viewing key | 支持，仅支持屏蔽地址（Sapling和Orchard） | 仅支持自行托管，开源 | 无手续费，仅需支付网络手续费 | 无需账户，无 KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | 非托管 | 支持，仅支持Orchard，每笔支付使用新地址 | 支持，开源（MIT） | 无商家手续费，客户报价包含兑换手续费 | 无需账户，无 KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | 非托管 | 支持Sapling和Orchard | 不支持，托管式服务 | 预付会话，未公布价格 | 未说明是否需要 KYC，未注明地区 | 2026-07-29 |
| [Flexa](https://flexa.co/) | 客户自行托管，商家以法币结算 | 客户使用屏蔽地址付款，未说明收款端情况 | 不支持 | 每笔支付 1% | 美国和 37 个SEPA国家，欧盟境内的ZEC情况未确认 | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | 默认非托管 | 不支持，仅支持透明地址 | 不支持 | 0.5%，兑换时为 1% | 除法律禁止地区外全球可用，开始使用无需 KYC | 2026-07-29 |
| Plisio — 支付已暂停，网站无法访问 | 托管，尽管其营销宣传如此 | 未记录 | 不支持 | API 手续费 0.5%，白标 1.5% | 收款无需 KYC | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | 托管，链下处理 | 不支持，拒绝屏蔽存款 | 不支持 | 钱包间转账免费，提现手续费 0.8% | 地区受限，ZEC已在法国、西班牙、意大利和波兰下架 | 2026-07-29 |

</div>

### 各列的含义

**托管方式**指处理器是否持有你的ZEC。非托管意味着资金会进入由你控制的钱包。

**屏蔽ZEC**指你能否通过屏蔽 pool 收款。仅支持透明地址意味着金额和地址会公开在 blockchain 上。

**自行托管**指你能否自行运行软件，不通过任何公司。

**商家手续费**不包括Zcash网络手续费，因为无论哪种情况，都有人需要支付这笔费用。

如果服务提供方没有公布某项信息，条目会写明"未注明"或"未记录"，而不会猜测。这不等于"没有"。

### 如何选择

如果你最看重隐私和控制权，可使用**BTCPay Server**、自行托管的 **CipherPay**，或者在能为网站添加少量代码的情况下使用 **Zcash Payment Service**。这三种方式都支持屏蔽支付、开源，且不会替你持有资金。

如果要在实体店收款，而不是在线收款，可使用 **Flexa**。

如果可以接受透明支付，可使用托管式网关 **NOWPayments**。**Plisio**已暂停支付，且其网站已无法解析（参见下方条目中的日期说明），所以不要选择它。

需要再次提醒的一点是：仅支持透明地址的处理器会将每笔支付的金额和地址公开在 blockchain 上。使用任何托管式非托管处理器时，你都需要交出 viewing key，因此公司可以看到你的支付记录，尽管它无法动用资金。只有自行托管才能避免这一点。

<div class="processor-note">

**ZGo服务警告，2026 年 7 月 29 日。**核查本页期间，ZGo后端 api.zgo.cash 的所有端点均返回 HTTP 503。该项目并未被弃用，维护者本月也仍在社区活动，但在依赖该服务前，请确认它正在运行。

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" class="processor-logo" />
- **支持类型**：屏蔽（Orchard，通过统一地址）
- **简介**：几分钟内即可接受Zcash，非托管，不收集买家数据，没有中间商。
- **网址**：[CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" width="200" hidden />

你向CipherPay提供一个只读密钥，因此支付会直接进入你自己的钱包，它不会持有资金。每张发票都会使用一个新地址。

仅支持Orchard。它不支持Sapling或透明地址，尽管代码仓库的 README 提到了Sapling。

每笔支付的手续费为 1%；如果自行运行，则完全免费。整个项目均为开源，可作为带 SQLite 的Rust二进制文件运行，也可作为Docker镜像运行。无需 KYC，买家也无需注册账户。

集成方式包括Shopify、WooCommerce、REST API、托管式结账、支付链接和线下二维码。

有两点需要考虑。它于 2026 年 2 月上线，尚未发布安全审计报告。托管版的运营方持有你的 viewing key，因此可以看到你的支付记录。自行托管可避免这一点。屏蔽支付也是不可撤销的，因此退款需要买家提供一个地址。

**上次核实：**2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" class="processor-logo" />
- **支持类型**：仅支持屏蔽地址（Sapling、Orchard、统一地址）
- **简介**：BTCPay Server是开源、自行托管的加密货币支付处理器。
- **网址**：[BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" width="200" hidden />

在托管方式上，这是最稳妥的选择。它的钱包后端仅能查看，不持有助记词或私钥，因此即使服务器遭到入侵，也无法动用你的资金。

仅支持屏蔽地址，包括Sapling、Orchard和统一地址。没有透明地址作为备用选项，因此不要依赖它。

安装时需要使用 btcpay-zcash Docker分支的 feat/zec 分支，以及从Zkool或Zingo等钱包导出的 viewing key。默认情况下，它连接远程lightwalletd，你也可以自行运行Zebra和lightwalletd。

需要了解的一项限制是：该插件会让同一实例中的所有商店共用一个Zcash钱包，因此不要在共享服务器上运行。团队正在开发每个商店使用独立钱包的功能。

软件本身不收取手续费。你需要支付Zcash网络手续费和托管费用。

**上次核实：**2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **支持类型**：仅支持屏蔽地址（Sapling和Orchard）
- **简介**：面向在线商家的免费、自行托管Zcash payment处理器，可作为Docker容器运行，也可作为Rustcrate 嵌入。
- **网址**：[Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

这是由 Andrew Arnott 构建的免费开源（MIT）处理器，他已经在自己的应用中用它处理实际支付。

它只会持有 incoming viewing key（UIVK）。它可以看到支付到账，但无法动用资金，因此即使服务器遭到入侵，也无法转走你的资金。密钥保存在你自己的服务器上，因此也没有公司能看到你的支付记录。

每次结账都会生成一个带有Sapling和Orchard接收方、且不带透明接收方的新统一地址。支付会直接进入你自己的钱包。

无需手续费、账户或用量计费。你只需支付Zcash网络手续费和托管费用。

仅支持自行托管：可以使用一个Docker容器，也可以在现有应用中加入一个Rustcrate。它会从你选定的lightwalletd服务器读取链数据，因此不需要全节点。

设置需要编写代码，而不是安装插件。结账时，网站会向该服务请求支付地址和二维码；收到资金后，服务会通过签名 webhook 通知网站。它提供适用于JavaScript和TypeScript后端的 npm 客户端，以及一个可供参考的开源[demo store](https://github.com/nerdcash/zcash-payment-demo-store)。它没有Shopify或WooCommerce插件，因此你需要能够控制网站代码，或请一位能控制网站代码的开发者帮忙。

需要考虑的事项：这是个新项目，代码仓库于 2026 年 6 月建立，npm 客户端目前为 0.1 版，尚无带标签的正式版本，也未发布安全审计报告。它的 API 没有内置登录功能，因此应将其放在私有网络中，绝不要对互联网开放。此外，和任何屏蔽支付一样，退款需要买家提供一个地址。

**上次核实：**2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **支持类型**：仅支持屏蔽地址（Orchard）
- **简介**：非托管支付网关，客户可使用 190 多种代币付款，商家收到屏蔽ZEC。
- **网址**：[PetraPay](https://www.petrapay.xyz)

客户可使用USDC、ETH、SOL、BTC 或其他代币付款，再通过NEAR Intents兑换将屏蔽ZEC转入你自己的钱包。客户也可以通过ZIP-321 二维码直接支付屏蔽ZEC。PetraPay表示它从不持有资金或密钥，其文档和开源（MIT）代码也支持这一说法。

你向它提供一组来自自己钱包的统一地址，每张发票或每次结账都会使用一个新地址。它从不索取 viewing key。它只接受带有Orchard接收方的地址，会拒绝仅含Sapling接收方或透明接收方的地址。

你可以通过发票、可重复使用的支付链接、托管式结账、"使用PetraPay支付" npm 按钮、带签名 webhook 的 REST API，或支持打印收据的Android销售终端应用收款。账户使用保存在浏览器中的 12 词短语派生密钥，因此无需邮箱、密码或 KYC。你也可以运行自己的实例。

商家会收到准确的结账金额。兑换手续费和网络手续费已计入客户看到的报价中，托管实例还可能收取平台手续费，该费用也会显示在报价里。

需要考虑的事项：这是个新项目，代码仓库于 2026 年 9 月建立，npm 软件包目前为 0.1.0 版。兑换环节会公开在付款方所用的链上，以及NEAR Intents浏览器上，但一次性屏蔽收款地址可避免不同支付彼此关联。其 README 表示，Orchard结算已通过实时报价进行检查，但尚未使用有资金的账户完成端到端支付测试。尚未发布安全审计报告。此外，和任何屏蔽支付一样，退款需要买家提供一个地址。

**上次核实：**2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" class="processor-logo" />
- **支持类型**：屏蔽（Sapling和Orchard）
- **简介**：ZGo是一个电子支付平台，客户可以直接向你付款，不涉及第三方。
- **网址**：[ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" width="200" hidden />

这是一个在浏览器中运行的收银台，因此笔记本电脑、平板电脑或手机都能用作结账设备。此外，它还提供WooCommerce插件和 REST API。该平台由 Vergara Technologies 构建，并由Zcash Community Grants资助，其中包括从zcashd迁移到Zebra的工作。

资金会从客户直接进入你的钱包，中间没有任何人经手。

支持屏蔽地址，包括通过统一地址使用Sapling和Orchard，并遵循ZIP 321。目前没有任何来源说明它支持透明地址，因此本页不再声称它支持透明地址。

你无法真正自行托管。ZGo为你运行Zcash基础设施，且没有发布部署指南。源代码托管在维护者自己的 Git 服务器上，但通常能找到的GitLab副本只是 2022 年的过时镜像。

它也不是免费的。ZGo出售预付会话，使用WooCommerce需要 Pro 会话，但其定价页面目前无法访问，因此这里不列出价格。

**上次核实：**2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa logo" class="processor-logo" />
- **支持类型**：客户使用屏蔽地址付款，未记录收款端情况
- **简介**：Flexa是一个支付网络，客户可以通过自行托管的钱包，在零售店使用包括Zcash在内的数字资产付款。
- **网址**：[Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa logo" width="200" hidden />

Flexa并不是结账网关，因此不能替代此处列出的其他服务。客户打开支持Flexa的钱包（例如Zodl），出示一次性代码，再由店铺扫描。它没有ZEC发票，也没有电商插件。

客户在付款前一直自行持有自己的币。作为商家，你不会收到ZEC。Flexa会按你选择的货币与你结算，因此加密货币部分由他们处理。

Flexa自己的公告将Zcash集成描述为使用屏蔽ZEC支付。没有任何公开信息说明Flexa会向哪种地址付款。

每笔支付的手续费为 1%，包含兑换和托管，不另收费。

该服务可在美国使用，并自 2026 年 7 月起扩展到 37 个SEPA国家和地区。未说明能否在欧洲使用ZEC付款。

**上次核实：**2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" class="processor-logo processor-logo-wide" />
- **支持类型**：仅支持透明地址
- **简介**：NOWPayments是一个加密货币支付网关，让商家轻松接受Zcash payments和捐款。
- **网址**：[NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" width="200" hidden />

不支持屏蔽地址。其文档要求你为Zcash设置透明地址，而ZEC是他们唯一特别说明这一点的币种。你收到的每笔支付都会公开在 blockchain 上。

默认采用非托管方式。其常见问题解答称，他们不会存储资金，也不会持有私钥。该服务提供可选的托管余额，如果你需要确认这一点，请检查账户设置。

直接支付的手续费为 0.5%；多币种、固定汇率或"由用户支付手续费"的支付手续费为 1%，另加网络手续费。

除法律禁止的地区外，全球均可使用。开始接受加密货币无需 KYC，只有提现法币时才需要。

**上次核实：**2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio logo" class="processor-logo processor-logo-wide" />

> **网站无法访问 — 于 2026 年 12 月 16 日核查。**plisio.net 已无法通过 DNS 解析，因此本页已移除指向该网站的链接。上次于 2026 年 11 月 12 日核查时，其主页称正在进行恢复工作，暂时停止处理收款和付款。在服务提供方恢复访问并确认支付已恢复之前，请勿向Plisio发送资金。以下手续费、托管方式和地址支持详情上次于 2026 年 7 月 29 日核查，此后未重新验证。

- **支持类型**：透明地址（未记录）
- **简介**：Plisio是一个曾列出支持Zcash的加密货币支付网关。目前已暂停支付处理，网站也无法访问；请参阅上方带日期的说明。
- **网址**：plisio.net（目前无法访问）
<img src="/content-images/plisio-wordmark.png" alt="Plisio logo" width="200" hidden />

应将其视为托管服务。Plisio的营销材料称其为非托管服务，但其帮助页面描述了平台持有的余额、冷存储和提现流程。非托管的说法无法得到确认。

Plisio从未说明其使用哪种Zcash地址类型，因此在得到确认前，应假定其使用透明地址。

钱包免费，网关和 API 的手续费为 0.5%，白标服务为 1.5%。白标是对其托管服务进行品牌重塑，并非自行托管。

收款无需 KYC，且该服务没有公布受限国家名单。

**上次核实：**2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" class="processor-logo" />
- **支持类型**：仅支持透明地址，拒绝屏蔽存款
- **简介**：Binance Pay 是一个支持Zcash payments的加密货币支付平台。
- **网址**：[Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" width="200" hidden />

Binance会拒绝从屏蔽地址发送的ZEC。这正是创建 TEX 地址的原因。

该服务完全采用托管模式。支付会在Binance Pay 钱包之间链下转移，你需要一个经过验证的Binance账户。

钱包间转账免费，商家提现手续费为 0.8%，最高收取 5 美元；小程序商家需支付 1% 的手续费。

使用前请确认你所在地区是否可用。Binance Pay 在某些国家和行业不可用；自 2023 年起，ZEC已停止向法国、西班牙、意大利和波兰的用户提供服务；MiCA 也导致欧洲经济区的服务受到影响。

**上次核实：**2026-07-29

---

### 不再接受ZEC

这两家服务之前都曾列在此处。于 2026 年 7 月 29 日核查两家服务提供方自己的实时币种列表后发现，两者均已不再支持Zcash。

**CoinPayments**的 v2 币种列表、旧版列表和实时币种 API 中均未列出ZEC，其Zcash文章目前也会重定向到主页。

**CoinGate**的支持币种页面和公开 API 中均未列出ZEC。该服务没有宣布下架，因此原因和日期均不明。

如果任何一家重新支持Zcash，请添加相关条目并重新核实日期。

### 保持本页信息准确

隐私币的支持情况会不断变化，因此本页内容是否准确取决于上次核查的时间。复核时请：

1. 查看服务提供方自己的币种列表或 API。对于上文移除的两家处理器，第三方列表都已过时。
2. 确认支持哪些Zcash地址类型。""支持Zcash""通常指仅支持透明地址。
3. 更新表格和该服务提供方条目中的核实日期。
