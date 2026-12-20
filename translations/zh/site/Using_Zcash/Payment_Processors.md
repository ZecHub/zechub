<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash Payment处理商

作为商家接受 ZEC 的 8 种方式并排比较。我们于 **2026 年 7 月 29 日**根据各服务商自己的网站和 API 对每种方式进行了核查。隐私币支持情况经常变化，因此集成前请先查看服务商的网站确认。

## 该选哪一个

若想获得最多的隐私和控制权，可以使用 **BTCPay Server**、自托管的 **CipherPay**，或者在你能为网站添加少量代码时使用 **Zcash Payment Service**。这三种方式都支持屏蔽支付、采用开源代码，也不会替你持有资金。

若要在店铺而非网上收款，请使用 **Flexa**。

若能接受透明支付，可以使用托管式网关 **NOWPayments**。**Plisio** 已暂停支付（见下方条目中的日期注明），暂时不要选择它。

有一点值得再强调：仅支持透明支付的处理商会在 blockchain 上公开每笔支付的金额和地址。使用任何托管式非托管处理商时，你都需要交出自己的 viewing key，因此即使公司无法动用资金，也能看到你的支付。只有自托管才能避免这一点。

**ZGo 服务警告，2026 年 7 月 29 日。** 检查本页面期间，ZGo 后端 api.zgo.cash 的所有端点均返回 HTTP 503。该项目并未弃置，其维护者本月仍活跃于社区，但在依赖该服务前，请先确认它正在运行。

## 选项比较

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJcywgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsgLnBuZyIsImluaXRpYWwiOiJCIn1dXQ==]]

### 如何阅读卡片

- **托管** 指处理商是否持有你的 ZEC。非托管意味着资金会进入由你控制的钱包。
- **屏蔽 ZEC** 指是否可以向屏蔽 pool 收款。仅透明意味着金额和地址会在 blockchain 上公开。
- **自托管** 指是否可以自行运行软件，不经过任何公司。
- **商家手续费** 不包括 Zcash 网络手续费；无论哪种情况，这笔费用都由某方支付。

服务商未公开的信息会标为“未说明”或“未记录”，而不是靠猜测填写。这不等于“没有”。

## [CipherPay](https://www.cipherpay.app)

*几分钟内接受 Zcash，非托管，不收集买家数据，没有中间方。*

你向 CipherPay 提供只读密钥，因此支付会直接进入你自己的钱包，它也不会持有资金。每张发票都会使用一个新地址。

仅支持 Orchard。不支持 Sapling 或透明支付，尽管代码库 README 提到了 Sapling。

每笔支付手续费为 1%，自行运行则完全免费。整个项目均为开源，既可作为带 SQLite 的 Rust 二进制运行，也可使用 Docker 镜像。无需 KYC，买家也不需要账户。

集成方式包括 Shopify、WooCommerce、REST API、托管式结账、支付链接和线下 QR 码。

需要权衡两点。它于 2026 年 2 月上线，尚无公开的安全审计。此外，托管版本的运营方持有你的 viewing key，因此能看到你的支付。自托管可以避免这一点。屏蔽支付也是不可撤销的，因此退款需要买家提供一个地址。

**最后核实：** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server 是一款开源、自托管的加密货币支付处理器。*

在资金托管方面，这是最稳妥的选择。它的钱包后端只能查看数据，不持有种子或密钥，因此即使服务器遭到入侵，也无法动用你的资金。

仅支持屏蔽支付，涵盖 Sapling、Orchard 和统一地址。不提供透明支付回退选项，因此不要把它纳入计划。

安装时需要在 feat/zec 分支使用 btcpay-zcash Docker 分支版本，并从 Zkool 或 Zingo 等钱包导出 viewing key。默认情况下，它会连接远程 lightwalletd；你也可以自行运行 Zebra 和 lightwalletd。

有一项限制需要了解：该插件会让同一实例上的所有商店共用一个 Zcash 钱包，因此不要在共享服务器上运行。开发者正在开发每个商店独立使用的钱包。

软件本身不收手续费。你需要支付 Zcash 网络手续费和托管费用。

**最后核实：** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*一款免费的自托管 Zcash payment 处理器，面向在线商家，可作为 Docker 容器运行，或嵌入为 Rust crate。*

这是一款免费的开源（MIT）处理器，由 Andrew Arnott 开发，他已经在自己的应用中用它处理真实支付。

它始终只持有 incoming viewing key（UIVK）。它可以看到支付到账，但无法动用资金，因此即使服务器遭到入侵，也无法转移你的资金。密钥保存在你自己的服务器上，所以没有公司能看到你的支付。

每次结账都会生成一个新的统一地址，其中包含 Sapling 和 Orchard 接收端，不含透明接收端。支付会直接进入你自己的钱包。

不收手续费，不需要账户，也没有用量计费。你需要支付 Zcash 网络手续费和托管费用。

它只支持自托管：可使用一个 Docker 容器，也可在你已有的应用中使用 Rust crate。它从你选择的 lightwalletd 服务器读取链上数据，因此不需要全节点。

设置需要编写代码，而不是安装插件。结账时，网站向该服务请求支付地址和 QR 码；收到款项后，该服务会通过签名的 webhooks 通知网站。它提供适用于 JavaScript 和 TypeScript 后端的 npm 客户端，以及一个可供参考的开源 [示例商店](https://github.com/nerdcash/zcash-payment-demo-store)。它没有 Shopify 或 WooCommerce 插件，因此你需要能够修改网站代码，或者请一位能做到这一点的开发者帮忙。

需要权衡的事项：它还很新，代码库于 2026 年 6 月创建，npm 客户端目前为 0.1 版，还没有任何带标签的发行版本，也没有公开的安全审计。它的 API 没有自己的登录功能，因此应将其放在私有网络中，绝不要对互联网开放。和任何屏蔽支付一样，退款需要买家提供一个地址。

**最后核实：** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo 是一个电子支付平台，客户可以直接向你付款，无需第三方参与。*

这是一个可在浏览器中运行的收银台，笔记本电脑、平板电脑或手机都能变成结账设备。此外，它还提供 WooCommerce 插件和 REST API。该平台由 Vergara Technologies 开发，并由 Zcash Community Grants 提供资金，包括从 zcashd 迁移到 Zebra 的工作。

资金由客户直接转入你的钱包，中间没有其他方。

支持屏蔽支付，涵盖 Sapling 和 Orchard（通过统一地址），并遵循 ZIP 321。目前没有来源表明它支持透明地址，因此本页面不再声称它支持这类地址。

你无法真正自行托管。ZGo 为你运行 Zcash 基础设施，也没有发布部署指南。维护者在自己的 Git 服务器上公开了源代码，不过人们通常能找到的 GitLab 副本只是一个过时的 2022 年镜像。

它也不是免费的。ZGo 销售预付会话，使用 WooCommerce 需要 Pro 会话；但目前无法访问定价页面，因此这里不列出具体价格。

**最后核实：** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa 是一个支付网络，让客户可以通过自托管钱包，在零售店使用包括 Zcash 在内的数字资产消费。*

Flexa 不是结账网关，因此不能用来替代这里介绍的其他服务。客户打开启用了 Flexa 的钱包（例如 Zodl），出示一次性代码，再由商店扫描。它没有 ZEC 发票，也没有电商插件。

客户会一直自行保管币，直到付款时才会转出。你作为商家不会收到 ZEC。Flexa 会按你选择的货币结算，因此加密货币部分由它处理。

Flexa 自己发布的公告将 Zcash 集成描述为使用屏蔽 ZEC 付款。Flexa 实际接收款项时使用哪种地址类型，没有公开说明。

每笔支付手续费为 1%，包含兑换和托管，不另行收费。

该服务在美国可用；自 2026 年 7 月起，也在 37 个 SEPA 国家和地区提供服务。未说明 ZEC 是否能在欧洲使用。

**最后核实：** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments 是一个加密货币支付网关，让商家轻松接受 Zcash payments 和捐款。*

不支持屏蔽支付。其文档要求为 Zcash 设置透明地址，而 ZEC 是他们唯一特别指出的币种。你收到的每笔支付都会公开在 blockchain 上。

默认非托管。其常见问题解答称，他们不会存储资金，也不会持有私钥。平台提供可选的托管余额；如需确认，请检查账户设置。

直接支付手续费为 0.5%；多币种、固定汇率或“由用户支付手续费”的支付，手续费为 1%，另加网络手续费。

除法律禁止的地区外，全球均可使用。开始接受加密货币无需 KYC，只有提取法币时才需要。

**最后核实：** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio 是一个曾列出支持 Zcash 的加密货币支付网关。目前已暂停支付处理；请参阅上方注明日期的公告。*

> **支付已暂停 — 2026 年 11 月 12 日核查。** Plisio 的 [主页](https://plisio.net/)称，恢复工作正在进行，期间暂时暂停了收款和付款。转账前请先向服务商确认。其 Zcash 专属页面目前返回 404；这并不能证明 ZEC 已被下架。以下手续费、托管和地址支持详情最后于 2026 年 7 月 29 日核查，尚未重新核实。

应将其视为托管服务。Plisio 的营销资料称其为非托管，但其帮助页面介绍了平台托管余额、冷存储和提现流程。无法确认其非托管的说法。

Plisio 从未说明其使用哪些 Zcash 地址类型，因此在得到确认之前，应假设它使用透明地址。

钱包免费，网关和 API 收取 0.5% 手续费，白标服务收取 1.5%。白标服务是对其托管服务进行品牌重塑，并非自托管。

收款无需 KYC，也没有公布受限国家名单。

**最后核实：** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay 是一个支持 Zcash payments 的加密货币支付平台。*

Binance 会拒绝来自屏蔽地址的 ZEC。这正是创建 TEX 地址的原因。

该平台完全托管。支付会在 Binance Pay 钱包之间进行链下转移，你需要一个通过验证的 Binance 账户。

钱包间转账免费，商家提现手续费为 0.8%，最高 5 USD；小程序商家则需支付 1%。

使用前请先确认你所在地区是否提供服务。Binance Pay 不向部分国家和行业提供服务；自 2023 年起，法国、西班牙、意大利和波兰的用户无法使用 ZEC；此外，MiCA 规则也导致 EEA 地区的服务受到影响。

**最后核实：** 2026-07-29

## 不再接受 ZEC

这两家服务商此前都列在此处。我们于 2026 年 7 月 29 日核对了各服务商当前公布的币种列表，Zcash 已从两者的列表中消失。

**CoinPayments** 的 v2 币种列表、旧版列表和实时币种 API 均未列出 ZEC，其 Zcash 文章现在会重定向到主页。

**CoinGate** 的支持币种页面和公开 API 均未列出 ZEC。服务商没有宣布下架，因此原因和日期均未知。

如果其中任何一家恢复接受 Zcash，请重新添加，并填写最新核实日期。

## 保持本页面准确

隐私币支持情况时有变化，因此本页面的信息是否准确取决于上次核查的时间。复核时请：

1. 查看服务商自己的币种列表或 API。上文移除的两家处理商，其第三方列表都已过时。
2. 查看支持哪些 Zcash 地址类型。“支持 Zcash”通常只表示支持透明地址。
3. 同时更新表格和该服务商章节中的核实日期。
