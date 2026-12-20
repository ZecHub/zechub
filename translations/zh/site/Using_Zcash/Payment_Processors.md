<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash Payment处理器

作为商家接受 ZEC 的 8 种方式，逐一并排比较。我们于 **2026 年 7 月 29 日** 对照各服务商自己的网站和 API 核查了每种方式。对隐私币的支持经常变化，因此集成前请先在服务商网站上确认。

## 该选哪一种

若想获得最高程度的隐私和控制权，并且可以为网站添加少量代码，请使用 **BTCPay Server**、自托管的 **CipherPay** 或 **Zcash Payment Service**。这 3 种方式都支持屏蔽、开源，而且不会替你保管资金。

如果你要在实体店而非网上收款，请使用 **Flexa**。

如果你可以接受透明支付，并想使用托管式网关，请使用 **NOWPayments**。**Plisio** 已暂停支付（见下方条目中的日期说明），目前先别选它。

还有一点值得重申：仅支持透明支付的处理器会在 blockchain 上公布每笔支付的金额和地址。使用任何托管式非托管处理器时，你都需要交出 viewing key，因此即使公司无法花费你的资金，也能看到你的支付记录。自托管是唯一能避免这一点的方式。

**ZGo服务警告，2026 年 7 月 29 日。** 本页核查期间，api.zgo.cash 上的 ZGo后端在每个端点都返回 HTTP 503。该项目并未被放弃，其维护者本月仍活跃于社区，但在依赖它之前，请确认服务正在运行。

## 比较各项选择

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### 如何阅读卡片

- **托管**指处理器是否持有你的ZEC。非托管表示资金会进入由你控制的钱包。
- **屏蔽ZEC**指是否可以将款项支付到屏蔽 pool。仅支持透明支付表示金额和地址会在 blockchain 上公开。
- **自托管**指你能否自行运行软件，无需公司介入。
- **商家手续费**不包括 Zcash 网络手续费，无论哪种情况，都需要有人支付。

服务商未公布的信息会标注为“未说明”或“未记录”，而不是猜测。这与“没有”并不相同。

## [CipherPay](https://www.cipherpay.app)

*几分钟内接受 Zcash，非托管，不收集买家数据，无中间商。*

你向 CipherPay提供只读 viewing key，因此款项会直接进入你自己的钱包，它绝不会持有资金。每张发票都会使用一个新地址。

仅支持 Orchard。它不支持 Sapling或透明支付，尽管代码库 README 提到了 Sapling。

每笔支付收取 1%，自行运行则完全免费。整个软件开源，可作为带 SQLite 的 Rust二进制文件运行，也可使用 Docker镜像。无需 KYC，买家也不需要账户。

集成方式包括 Shopify、WooCommerce、REST API、托管结账、支付链接和线下二维码。

有两点需要权衡。它于 2026 年 2 月上线，尚未公布安全审计报告。托管版的运营方持有你的 viewing key，因此可以看到你的支付记录。自托管可以消除这一点。屏蔽支付也是最终的，因此退款需要买家向你提供一个地址。

**最后核查日期：**2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server 是一款开源、自托管的加密货币支付处理器。*

在托管方面，这是最稳妥的选择。它的钱包后端仅供查看，不持有助记词或秘密密钥，因此即使服务器遭到入侵，也无法花费你的资金。

仅支持屏蔽支付，包括 Sapling、Orchard和统一地址。不提供透明支付作为备用方式，因此不要把它纳入计划。

要安装它，你需要 feat/zec 分支上的 btcpay-zcash Docker分支版本，以及从 Zkool 或 Zingo 等钱包导出的 viewing key。默认情况下，它会连接远程 lightwalletd；你也可以自行运行 Zebra和 lightwalletd。

有一项限制需要注意：该插件会为同一实例上的所有商店使用一个 Zcash钱包，因此不要在共享服务器上运行它。目前正在开发按商店分别使用钱包的功能。

软件本身不收费。你需要支付 Zcash网络手续费和托管费用。

**最后核查日期：**2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*一款免费的自托管 Zcash payment处理器，面向线上商家，可作为 Docker容器运行，或作为 Rust crate 嵌入应用。*

这是一款免费开源（MIT）的处理器，由 Andrew Arnott 开发，他已经在自己的应用中用它处理真实支付。

它始终只持有一个入账 viewing key（UIVK）。它可以看到款项到账，但无法花费资金，因此即使服务器遭到入侵，也无法转移你的资金。密钥保存在你自己的服务器上，因此也没有公司能看到你的支付记录。

每次结账都会生成一个新的统一地址，带有 Sapling和 Orchard接收方，不包含透明接收方。款项会直接进入你自己的钱包。

它不收费，无需账户，也没有用量计量。你需要支付 Zcash网络手续费和托管费用。

它只能自托管：可以运行一个 Docker容器，也可以在你已运行的应用中使用 Rust crate。它会从你选择的 lightwalletd服务器读取链数据，因此你不需要全节点。

设置它需要编写代码，而非安装插件。结账时，网站会向服务请求支付地址和二维码；款项到账后，服务会通过经过签名的 webhook 通知网站。它提供用于 JavaScript和 TypeScript后端的 npm 客户端，还有一个可供参考的开源 [演示商店](https://github.com/nerdcash/zcash-payment-demo-store)。它没有 Shopify或 WooCommerce插件，因此你需要能控制网站代码，或找一位可以修改代码的开发者。

需要权衡的事项：它还很新，代码库于 2026 年 6 月创建，npm 客户端目前为 0.1 版，尚无已标记版本，也未公布安全审计报告。它的 API 没有自带登录功能，因此请将其放在私有网络中，绝不要开放到互联网。与任何屏蔽支付一样，退款需要买家向你提供一个地址。

**最后核查日期：**2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo 是一个电子支付平台，让客户直接向你付款，不涉及第三方。*

这是一个在浏览器中运行的收银台，笔记本电脑、平板电脑或手机都能变成结账终端。它还提供 WooCommerce插件和 REST API。该平台由 Vergara Technologies 开发，并由 Zcash Community Grants提供资金支持，其中包括从 zcashd迁移到 Zebra的工作。

资金从客户直接进入你的钱包，中间没有任何人经手。

支持屏蔽支付，可通过统一地址接收 Sapling和 Orchard，并遵循 ZIP 321。目前没有资料表明它支持透明地址，因此本页不再声称它支持透明地址。

你实际上无法自托管。ZGo会替你运行 Zcash基础设施，也没有发布部署指南。源码公开在维护者自己的 Git 服务器上，但人们通常找到的 GitLab副本只是一个过时的 2022 年镜像。

它也不是免费的。ZGo出售预付会话，WooCommerce需要 Pro 会话；但定价页面目前无法访问，因此这里不列出价格。

**最后核查日期：**2026-07-29

## [Flexa](https://flexa.co/)

*Flexa 是一个支付网络，让客户可以使用自托管钱包，在零售店消费包括 Zcash在内的数字资产。*

Flexa不是结账网关，因此不能替代这里列出的其他服务。客户打开支持 Flexa的钱包（例如 Zodl），出示一次性代码，再由商店扫描。它不提供 ZEC发票，也没有电商插件。

客户会一直保管自己的币，直到付款时才会花费。作为商家，你不会收到 ZEC。Flexa会按你选择的货币向你结算，因此加密货币相关流程由它处理。

Flexa自己的公告称，Zcash集成支持使用屏蔽 ZEC支付。款项会付至哪种地址，Flexa没有在任何地方公布。

每笔支付的手续费为 1%，包括兑换和托管服务，不额外收费。

它在美国可用；自 2026 年 7 月起，也在 37 个 SEPA国家和地区可用。资料没有说明 ZEC是否特别能在欧洲消费。

**最后核查日期：**2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments 是一种加密货币支付网关，让商家可以轻松接受 Zcash payments并收取捐款。*

不支持屏蔽支付。其文档要求为 Zcash设置透明地址，而 ZEC是它唯一特别以这种方式列出的币种。你收到的每笔支付都会在 blockchain 上公开。

默认情况下为非托管。其常见问题解答称，他们不会存储资金，也从不持有私钥。平台提供可选的托管余额；如需确认，请检查账户设置。

直接支付手续费为 0.5%；多币种、固定汇率或“由用户支付手续费”的支付则为 1%，另需支付网络手续费。

除法律禁止的地区外，全球均可使用。开始接受加密货币无需 KYC，只有提取法币时才需要。

**最后核查日期：**2026-07-29

## [Plisio](https://plisio.net/)

*Plisio 是一家曾列出支持 Zcash的加密货币支付网关。目前已暂停支付处理；请参阅上方带日期的说明。*

> **支付已暂停——2026 年 11 月 12 日核查。**Plisio的[主页](https://plisio.net/)称，恢复工作正在进行期间，入账和出账支付暂时暂停。转账前请向服务商确认。其Zcash专属页面目前返回 404；这并不能证明 ZEC已被下架。下方的手续费、托管和地址支持详情最后于 2026 年 7 月 29 日审核，尚未重新核实。

请将其视为托管服务。Plisio的宣传称其为非托管，但其帮助页面提到了平台余额、冷存储和提款流程。无法确认其非托管的说法。

Plisio从未说明使用哪种 Zcash地址类型，因此在得到其他确认前，请假设它使用透明地址。

钱包免费，网关和 API 收取 0.5%，White Label 收取 1.5%。White Label 是其托管服务的品牌重塑版本，并非自托管。

接收支付无需 KYC，也没有公布受限国家名单。

**最后核查日期：**2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay 是一个支持 Zcash payments的加密货币支付平台。*

Binance会拒绝来自屏蔽地址的 ZEC转账。这正是创建 TEX 地址的原因。

它完全由平台托管。支付会在 Binance Pay 钱包之间链下转移，你需要一个通过验证的 Binance账户。

钱包间转账免费，商家提款收取 0.8% 手续费，最高 5 USD；小程序商家则收取 1%。

依赖它之前，请先确认你所在地区是否可用。Binance Pay 在部分国家和行业无法使用；自 2023 年以来，ZEC已不再向法国、西班牙、意大利和波兰的用户提供服务，并且 MiCA 也导致其在欧洲经济区的服务受影响。

**最后核查日期：**2026-07-29

## 不再接受 ZEC

这两家服务商过去都曾列在此处。我们于 2026 年 7 月 29 日核查了各服务商自己的实时币种列表，发现两者都已移除 Zcash。

**CoinPayments**的 v2 币种列表、旧版列表和实时币种 API 中都没有列出 ZEC，而其Zcash文章现在会重定向到主页。

**CoinGate**的支持币种页面和公共 API 中都没有列出 ZEC。服务商没有宣布下架，因此原因和日期均未知。

如果其中任何一家重新支持 Zcash，请重新添加，并填写最新核查日期。

## 确保本页信息准确

隐私币支持情况变化频繁，因此本页内容的准确性取决于最近一次核查。审核时：

1. 查看服务商自己的币种列表或 API。上方移除的两家处理器，其第三方列表都已过时。
2. 查看支持哪些 Zcash地址类型。“支持 Zcash”通常只表示支持透明地址。
3. 更新表格和该服务商条目中的核查日期。
