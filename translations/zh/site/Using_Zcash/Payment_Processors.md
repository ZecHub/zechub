<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="编辑页面"/>
</a>

# Zcash Payment 处理器

作为商家接受 ZEC 的 8 种方式，逐项并排比较。我们已于 **2026 年 7 月 29 日**根据各服务商自己的网站和 API 核实了每项信息。隐私币的支持情况经常变化，因此集成前请先查看服务商的网站确认。

## 该选哪个

如果最看重隐私和控制权，并且能为网站添加少量代码，请使用 **BTCPay Server**、自托管的 **CipherPay** 或 **Zcash Payment Service**。这三者都支持屏蔽交易、采用开源代码，也不会替你持有资金。

如果要在实体店而非网上收款，请使用 **Flexa**。

如果可以接受透明支付，想使用托管式网关，请使用 **NOWPayments**。**Plisio**已暂停支付（见下方条目中的注明日期的公告），目前先不要选它。

再提醒一点：只支持透明支付的处理器会在 blockchain 上公开每笔支付的金额和地址。使用任何托管式非托管处理器时，你都需要交出 viewing key，因此公司可以看到你的支付信息，尽管它无法动用你的资金。只有自托管才能避免这一点。

**ZGo服务警告，2026 年 7 月 29 日。**检查本页面时，api.zgo.cash 上的 ZGo后端所有端点均返回 HTTP 503。该项目并未弃用，其维护者本月仍活跃于社区，但依赖该服务前请确认它正在运行。

## 比较各个选项

[[处理器：W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### 如何阅读卡片

- **托管**指处理器是否持有你的ZEC。非托管意味着资金会进入由你控制的钱包。
- **屏蔽 ZEC**指是否可以向屏蔽 pool 收款。仅支持透明交易意味着金额和地址会公开在 blockchain 上。
- **自托管**指你能否自行运行软件，无需公司介入。
- **商家手续费**不包括Zcash网络手续费，任何情况下都有人需要支付这笔费用。

如果服务商没有公开某项信息，条目会写明"未注明"或"未记录"，而不会猜测。这并不等于"没有"。

## [CipherPay](https://www.cipherpay.app)

*几分钟内接受 Zcash，非托管，不收集买家数据，没有中间人。*

你向 CipherPay提供只读 viewing key，因此支付会直接进入你自己的钱包，而且它不会持有资金。每张发票都会使用一个新地址。

仅支持 Orchard。它不支持 Sapling或透明交易，尽管仓库的 README 提到了 Sapling。

每笔支付收取 1%，自行运行则完全免费。整个项目均为开源，可以作为 Rust二进制文件配合 SQLite 运行，也可以使用 Docker镜像。无需 KYC，买家也不需要账户。

集成方式包括 Shopify、WooCommerce、REST API、托管结账、支付链接和线下 QR 码。

有两点需要权衡。它于 2026 年 2 月上线，尚未发布安全审计报告。在托管服务层级中，运营方持有你的 viewing key，因此可以看到你的支付信息。自行托管即可避免这一点。屏蔽支付也是不可撤销的，因此退款需要买家提供一个地址。

**最近核实日期：**2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server是一款开源、自托管的加密货币支付处理器。*

它在资金托管方面最可靠。其钱包后端仅供查看，不持有 seed 或密钥，因此即使服务器遭到入侵，也无法动用你的资金。

仅支持屏蔽交易，涵盖 Sapling、Orchard和统一地址。不支持透明支付，因此不要指望有这类选项。

要安装它，你需要 feat/zec 分支上的 btcpay-zcash Docker分支，以及从 Zkool或 Zingo等钱包导出的 viewing key。默认情况下，它会连接远程lightwalletd；你也可以自行运行 Zebra和 lightwalletd。

需要了解一项限制：该插件会让同一实例上的所有商店共用一个 Zcash钱包，因此不要在共享服务器上运行。开发者正在开发每个商店使用独立钱包的功能。

软件本身不收费。你需要支付 Zcash网络手续费以及托管费用。

**最近核实日期：**2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*一款免费的自托管 Zcash payment支付处理器，供线上商家使用，可作为 Docker容器运行，也可作为 Rust crate 嵌入。*

这是一款免费的开源（MIT）处理器，由 Andrew Arnott 开发，他已经在自己的应用中用它处理真实支付。

它只会持有一个入站 viewing key（UIVK）。它能看到支付到账，但不能动用资金，因此即使服务器遭到入侵，也无法转走你的资金。密钥保存在你自己的服务器上，因此没有公司能看到你的支付信息。

每次结账都会生成一个新的统一地址，带有 Sapling和 Orchard接收方，且不包含透明接收方。支付会直接进入你自己的钱包。

没有手续费、账户或用量计费。你需要支付 Zcash网络手续费和托管费用。

它只能自托管：可以运行一个 Docker容器，也可以将 Rust crate 嵌入你已经运行的应用。它会从你选择的 lightwalletd服务器读取链上数据，因此你不需要全节点。

设置需要编写代码，而不是安装插件。结账时，你的网站向服务请求支付地址和 QR 码；款项到账后，服务会通过签名 webhook 通知网站。它提供适用于 JavaScript和 TypeScript后端的 npm 客户端，还有一个开源[示例商店](https://github.com/nerdcash/zcash-payment-demo-store)可供参考。它没有 Shopify或 WooCommerce插件，因此你需要能控制网站代码，或者请一位能够修改代码的开发者帮忙。

需要权衡以下几点。它还很新：仓库于 2026 年 6 月创建，npm 客户端版本为 0.1，目前还没有标记版本，也没有公开的安全审计报告。它的 API 没有自己的登录功能，因此请将它放在专用网络中，绝不要开放到互联网。和所有屏蔽支付一样，退款需要买家提供一个地址。

**最近核实日期：**2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo是一个电子支付平台，可让客户直接向你支付，无需第三方参与。*

这是一个在浏览器中运行的收银台，可将笔记本电脑、平板电脑或手机变成结账设备。它还提供 WooCommerce插件和 REST API。该平台由 Vergara Technologies 开发，并由 Zcash Community Grants资助，包括从 zcashd迁移到 Zebra的工作。

资金从客户直接进入你的钱包，中间没有其他人经手。

支持屏蔽交易，通过统一地址接收 Sapling和 Orchard，并遵循 ZIP 321。目前没有资料表明它能处理透明地址，因此本页面不再声称它支持透明地址。

你实际上无法自行托管。ZGo为你运行 Zcash基础设施，也没有发布部署指南。源代码公开在维护者自己的 Git 服务器上，不过大家通常找到的 GitLab副本只是一个过时的 2022 年镜像。

它也不是免费的。ZGo销售预付会话，使用 WooCommerce则需要 Pro 会话。不过目前无法访问定价页面，因此这里不列出具体价格。

**最近核实日期：**2026-07-29

## [Flexa](https://flexa.co/)

*Flexa是一个支付网络，让客户可以在零售商店使用自我托管钱包消费包括 Zcash在内的数字资产。*

Flexa不是结账网关，因此不能替代这里介绍的其他选项。客户打开支持 Flexa的钱包（如 Zodl），出示一次性代码，店铺扫描该代码即可。它不需要 ZEC发票，也没有电子商务插件。

客户会一直自行保管币，直到付款时才会转出。作为商家，你不会收到 ZEC。Flexa会按你选择的货币结算，因此加密货币部分由他们处理。

Flexa自己的公告将Zcash集成描述为使用屏蔽ZEC进行支付。Flexa接收款项的地址类型没有在任何地方公布。

每笔支付收取 1% 手续费，包含兑换和托管，不额外收费。

它可在美国使用；自 2026 年 7 月起，也可在 37 个 SEPA国家和地区使用。资料没有说明 ZEC能否在欧洲使用。

**最近核实日期：**2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments是一种加密货币支付网关，让商家可以轻松接受 Zcash payments和捐款。*

不支持屏蔽交易。其文档指示用户为 Zcash设置透明地址，而 ZEC是他们唯一明确这样列出的币种。你收到的每笔支付都会公开在 blockchain 上。

默认情况下为非托管。其常见问题说明他们不存储资金，也绝不持有私钥。平台提供可选的托管余额；如需确认，请检查你的账户设置。

直接支付的手续费为 0.5%；多币种、固定汇率或"由用户支付手续费"的支付则收取 1%，另加网络手续费。

除法律禁止的地区外，全球均可使用。开始接受加密货币无需 KYC，只有提取法币时才需要。

**最近核实日期：**2026-07-29

## [Plisio](https://plisio.net/)

*Plisio是一种加密货币支付网关，曾列出支持 Zcash。目前已暂停支付处理；请参阅上方注明日期的公告。*

> **支付已暂停 — 核实于 2026 年 11 月 12 日。**Plisio的[主页](https://plisio.net/)称，恢复工作正在进行，期间暂时暂停收款和付款。转入资金前请向服务商确认。其Zcash专属页面目前返回 404；这并不能证明 ZEC已被下架。下方关于手续费、托管和地址支持的信息最近一次审查日期为 2026 年 7 月 29 日，此后尚未重新核实。

应将其视为托管服务。Plisio的营销材料称其为非托管，但其帮助页面描述了平台持有的余额、冷存储和提款流程。其非托管声明无法得到确认。

Plisio从未说明使用哪种 Zcash地址类型，因此在有人确认之前，应假定它使用透明地址。

钱包免费，网关和 API 收取 0.5%，白标服务收取 1.5%。白标服务是对其托管服务重新贴牌，并非自托管。

接收支付无需 KYC，也没有公开受限制国家的名单。

**最近核实日期：**2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay 是一个支持 Zcash payments的加密货币支付平台。*

Binance会拒绝来自屏蔽地址的 ZEC。正是因为这类拒绝，才创建了 TEX 地址。

它是完全托管式服务。支付会在 Binance Pay 钱包之间进行链下转账，你还需要一个经过验证的 Binance账户。

钱包间转账免费，商家提现收取 0.8% 手续费，最高不超过 5 USD；小程序商家则支付 1%。

使用前请确认你所在地区是否能使用。Binance Pay 在某些国家和行业不提供服务；自 2023 年起，ZEC已在法国、西班牙、意大利和波兰对用户下架，且 MiCA 规定导致 EEA 地区的服务受到干扰。

**最近核实日期：**2026-07-29

## 不再接受 ZEC

这两项之前都曾列在这里。我们于 2026 年 7 月 29 日检查了各服务商当前的币种列表，发现两者都已不再支持 Zcash。

**CoinPayments**的 v2 币种列表、旧版列表和实时币种 API 都没有列出 ZEC，其Zcash文章现在会重定向到主页。

**CoinGate**的支持币种页面和公开 API 均未列出 ZEC。官方没有宣布将其下架，因此原因和日期均未知。

如果其中任何一家重新支持 Zcash，请在确认后重新添加，并更新核实日期。

## 确保此页面内容准确

隐私币的支持情况不断变化，因此本页面的信息是否准确取决于最近一次核查的时间。审核时请：

1. 查看服务商自己的币种列表或 API。上面移除的两个处理器，其第三方列表都已过时。
2. 查看支持哪些 Zcash地址类型。"支持 Zcash"通常只表示支持透明地址。
3. 更新表格和对应服务商章节中的核实日期。
