<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment处理器

作为商家接受 ZEC 的 8 种方式，横向对比。我们已于 **2026 年 7 月 29 日**对照各服务提供商的官网和 API 逐一核实。隐私[privacy]币的支持情况经常变化，因此集成前请先在服务提供商的网站上确认。

## 该选哪一种

如果最看重隐私和控制权，请使用 **BTCPay Server**、自行托管的 **CipherPay**，或者 **Zcash Payment Service**（如果你愿意为网站添加少量代码）。这 3 种方式都支持屏蔽[shielded]交易、采用开源软件，而且不会代你持有资金。

如果要在实体店而非网上收款，请使用 **Flexa**。

如果可以接受透明交易，请使用托管式支付网关 **NOWPayments**。**Plisio**已暂停支付（详情见下方条目中的带日期通知），因此目前不要选择它。

值得再次提醒的一点：只支持透明交易的处理器会在 blockchain 上公布每笔支付的金额和地址。使用任何托管式非托管处理器时，你都需要交出 viewing key，因此即使公司无法动用资金，也能看到你的支付记录。只有自行托管才能避免这一点。

**ZGo服务警告，2026 年 7 月 29 日。** 检查此页面时，api.zgo.cash 上的 ZGo后端在所有端点都返回了 HTTP 503。该项目并未被弃用，其维护者本月仍活跃于社区，但在依赖该服务前，请确认服务正在运行。

## 选项对比

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### 如何阅读卡片

- **托管情况**指处理器是否持有你的 ZEC。非托管意味着资金会进入由你控制的钱包[wallet]。
- **屏蔽[shielded] ZEC**指是否可以将款项存入屏蔽 pool。仅支持透明交易则意味着金额和地址会公开在 blockchain 上。
- **自行托管**指你是否可以自己运行软件，不经过任何中间公司。
- **商家手续费[fee]**不包括 Zcash 网络手续费，任何情况下都需要有人支付这笔费用。

如果服务提供商没有公布某项信息，条目会注明"未说明"或"未记录"，而不会猜测。这并不等同于"没有"。

## [CipherPay](https://www.cipherpay.app)

*只需几分钟即可接受 Zcash，非托管，不收集买家数据，没有中间人。*

你需要向 CipherPay提供一个仅可查看的密钥，因此款项会直接进入你自己的钱包，而且它不会持有资金。每张发票都会使用一个全新的地址。

仅支持 Orchard。不支持 Sapling或透明交易，尽管代码仓库的 README 提到了 Sapling。

每笔支付收取 1% 的费用；如果自行运行，则完全免费。整个软件都是开源的，可作为 Rust二进制文件搭配 SQLite 使用，也可作为 Docker镜像运行。不需要 KYC，买家也无需注册账户。

集成方式包括 Shopify、WooCommerce、REST API、托管式结账、支付链接和线下 QR 码。

有两点需要权衡。该服务于 2026 年 2 月推出，尚未发布安全审计报告。托管服务会由运营方持有你的 viewing key，因此运营方可以查看你的支付记录。自行托管则可以避免这一点。屏蔽支付也是不可撤销的，因此退款时买家需要向你提供一个地址。

**上次核实：**2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server是一款开源、自行托管的加密货币支付处理器。*

在资金托管方面，这是最稳妥的选择。它的钱包后端仅可查看，不持有助记词或密钥，因此即使服务器遭到入侵，也无法动用你的资金。

仅支持屏蔽交易，涵盖 Sapling、Orchard和统一地址。不提供透明地址作为备用选项，因此不要指望能使用这类地址。

安装时需要使用 feat/zec 分支上的 btcpay-zcash Docker分支，以及从 Zkool或 Zingo等钱包导出的 viewing key。默认情况下，它会连接到远程 lightwalletd；你也可以自行运行 Zebra和 lightwalletd。

需要注意一个限制：该插件会在同一个实例的所有商店中使用一个 Zcash钱包，因此不要在共享服务器上运行。开发者正在开发按商店区分的钱包功能。

软件本身不收费。你只需支付 Zcash网络手续费以及托管费用。

**上次核实：**2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*面向线上商家的免费、自行托管 Zcash payment处理器，可作为 Docker容器运行，也可作为 Rust crate 嵌入。*

这是一款免费开源（MIT）的处理器，由 Andrew Arnott 开发。他已经在自己的应用中用它处理真实支付。

它只会持有一个传入 viewing key（UIVK）。它可以查看款项到账，但不能动用资金，因此即使服务器遭到入侵，也无法转移你的资金。密钥保存在你自己的服务器上，因此也没有公司能查看你的支付记录。

每次结账都会生成一个全新的统一地址，其中包含 Sapling和 Orchard接收者，不含透明接收者。款项会直接进入你自己的钱包。

没有手续费、账户或用量限制。你只需支付 Zcash网络手续费和托管费用。

只能自行托管：可以运行一个 Docker容器，或在你已运行的应用中使用一个 Rust crate。它会从你指定的 lightwalletd服务器读取链[chain]数据，因此不需要全节点[full node]。

设置需要编写代码，而非安装插件。结账时，网站会向服务请求一个支付地址和 QR 码；款项到账后，服务会通过带签名的 webhook 通知网站。JavaScript和 TypeScript后端可以使用 npm 客户端，也可以参考开源的 [示例商店](https://github.com/nerdcash/zcash-payment-demo-store)。目前没有 Shopify或 WooCommerce插件，因此你需要能够控制网站代码，或者请一位可以修改代码的开发者帮忙。

需要权衡的事项：这是一个新项目，代码仓库于 2026 年 6 月创建，npm 客户端版本为 0.1，尚无正式发布版本，也没有公开的安全审计报告。其 API 没有内置登录功能，因此请将它放在私有网络中，切勿向互联网开放。和任何屏蔽支付一样，退款时买家需要向你提供一个地址。

**上次核实：**2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo是一种电子支付平台，让客户可以直接向你付款，无需第三方介入。*

这是一个在浏览器中运行的收银台，笔记本电脑、平板电脑或手机都可以用来结账。此外还提供 WooCommerce插件和 REST API。它由 Vergara Technologies 开发，并由 Zcash Community Grants提供资金支持，其中包括从 zcashd迁移到 Zebra的工作。

资金会从客户直接进入你的钱包，中间没有任何人经手。

支持屏蔽交易，涵盖 Sapling和 Orchard，通过统一地址收款，并遵循 ZIP 321。目前没有资料表明它支持透明地址，因此本页面不再声称它支持透明地址。

你无法真正自行托管。ZGo会为你运行 Zcash基础设施，也没有发布部署指南。源代码公开在维护者自己的 Git 服务器上，不过大家通常能找到的 GitLab副本只是一个过时的 2022 年镜像。

它也不是免费的。ZGo出售预付时段，使用 WooCommerce需要 Pro 时段；但其定价页面目前无法访问，因此这里不列出具体价格。

**上次核实：**2026-07-29

## [Flexa](https://flexa.co/)

*Flexa是一个支付网络，客户可以使用自托管钱包，在零售店消费包括 Zcash在内的数字资产。*

Flexa不是结账网关，不能替代这里介绍的其他选项。客户打开支持 Flexa的钱包（例如 Zodl），出示一次性代码，再由商店扫描。这里没有 ZEC发票，也没有电商插件。

客户在付款前始终自行保管币。作为商家，你不会收到 ZEC。Flexa会按你选择的货币向你结算，因此加密货币相关流程由他们处理。

Flexa自己的公告称，Zcash集成支持使用屏蔽 ZEC付款。Flexa实际接收款项时使用哪种地址类型，目前没有任何公开信息。

每笔支付的手续费为 1%，包含兑换和托管服务，不另收费。

该服务在美国可用；自 2026 年 7 月起，也在 37 个 SEPA国家和地区提供。ZEC是否可以在欧洲消费，目前没有说明。

**上次核实：**2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments是一个加密货币支付网关，让商家能够轻松接受 Zcash payments和捐款。*

不支持屏蔽交易。其文档要求你为 Zcash设置一个透明地址，而 ZEC是他们唯一特别指出需要这样设置的币种。你收到的每笔支付都会公开在 blockchain 上。

默认情况下为非托管模式。他们的常见问题说明不会存储资金，也不会持有私钥。平台提供可选的托管余额；如果你需要确认资金托管方式，请检查账户设置。

直接支付的手续费为 0.5%；多币种、固定汇率或"由用户支付手续费"的支付，手续费为 1%，此外还需支付网络手续费。

除法律禁止的地区外，全球均可使用。开始接受加密货币无需 KYC，只有提现法币时才需要。

**上次核实：**2026-07-29

## [Plisio](https://plisio.net/)

*Plisio是一个曾列出支持 Zcash的加密货币支付网关。目前已暂停处理支付；请参阅上方带日期的通知。*

> **支付已暂停——2026 年 11 月 12 日核实。** Plisio的[主页](https://plisio.net/)称，恢复工作正在进行，期间暂时暂停了收款和付款。转入资金前请向服务提供商确认。其专门介绍 Zcash的页面目前返回 404；这并不能证明 ZEC已被下架。下方列出的手续费、托管方式和地址支持详情最后一次核实是在 2026 年 7 月 29 日，之后尚未重新核实。

请将其视为托管服务。Plisio的宣传材料称其为非托管服务，但其自有帮助页面描述了平台持有的余额、冷存储和提现流程。我们无法确认其非托管这一说法。

Plisio从未说明会使用哪些 Zcash地址类型，因此在有人确认之前，请假定它只支持透明地址。

钱包免费，网关和 API 收取 0.5% 的费用，白标服务收取 1.5%。白标服务只是对其托管服务重新贴牌，并非自行托管。

收款无需 KYC，且平台没有公布受限国家名单。

**上次核实：**2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay 是一个支持 Zcash payments的加密货币支付平台。*

Binance会拒绝来自屏蔽地址的 ZEC。这种拒绝正是创建 TEX 地址的原因。

该服务完全采用托管模式。款项会在 Binance Pay 钱包之间进行链下转移，你需要一个经过验证的 Binance账户。

钱包间转账免费，商家提现手续费为 0.8%，最高 5 USD；小程序商家则需支付 1%。

使用前请确认你所在地区是否可以使用该服务。Binance Pay 在部分国家和行业不可用，ZEC自 2023 年起已对法国、西班牙、意大利和波兰的用户下架；根据 MiCA 规定，该服务在 EEA 的运营也受到影响。

**上次核实：**2026-07-29

## 不再接受 ZEC

这两家服务提供商此前都曾列在此处。我们于 2026 年 7 月 29 日检查了两家提供商各自的实时币种列表，发现两者都已不再支持 Zcash。

**CoinPayments**的 v2 币种列表、旧版列表和实时币种 API 中都没有列出 ZEC，其 Zcash文章现在也会重定向到主页。

**CoinGate**的支持币种页面和公开 API 中都没有列出 ZEC。该服务没有宣布下架，因此下架原因和日期均不清楚。

如果它们恢复支持 Zcash，请在重新添加时更新为最新的核实日期。

## 确保本页面信息准确

隐私币的支持情况时常变化，因此本页面的信息是否准确取决于最近一次核实的结果。审核时请：

1. 检查服务提供商自己的币种列表或 API。上文移除的两家处理器，其第三方列表都已过时。
2. 检查支持哪些 Zcash地址类型。"支持 Zcash"通常只表示支持透明地址。
3. 更新表格和对应服务提供商条目中的核实日期。
