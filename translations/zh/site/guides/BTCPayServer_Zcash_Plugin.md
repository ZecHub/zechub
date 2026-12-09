<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# 在 Zcash 支持下使用 BTCPay Server：完整安装与集成指南

BTCPay Server 让商家能够创建发票，并将 ZEC 直接接受到其自行控制的钱包 [wallet] 中。Zcash 插件通过 viewing key 将每个商店连接到独立的收款账户，使支付服务器能够检测支付 [payment]，而无需持有花费这些资金所需的密钥。

本指南涵盖于 **2026 年 11 月 30 日**发布的 **Zcash 插件 2.0.0**，以及官方 Docker 部署。2.0 版本增加了多个商店钱包、Zkool GraphQL 后端以及内存池通知。其声明的最低 BTCPay Server 版本为 **2.3.7**。请参阅 [发行说明](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) 和 [插件要求](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs)。

> 已通过较旧插件接受 ZEC？在更改插件或钱包服务前，请阅读 [升级现有商店](#upgrading-an-existing-store)。旧的全局钱包不会自动转换为独立的商店钱包。

<a id="table-of-contents"></a>

## 目录

- [隐私与资金控制](#privacy-and-control-of-funds)
- [使用 Zcash 安装 BTCPay Server](#installing-btcpay-server-with-zcash)
- [选择 lightwalletd 连接](#choosing-a-lightwalletd-connection)
- [连接商店钱包](#connecting-a-store-wallet)
- [升级现有商店](#upgrading-an-existing-store)
- [测试支付](#testing-a-payment)
- [连接你的网站](#connecting-your-website)
- [在家托管](#hosting-at-home)
- [文档](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## 隐私 [privacy] 与资金控制 (Zcash payment)

完全屏蔽 [shielded] 的 Zcash 支付 (Zcash payment)会向公开 blockchain 观察者隐藏发送方、接收方和转账金额。该交易 [transaction] 仍然存在于 blockchain 上，而其手续费 [fee] 等信息仍然公开。涉及透明 [transparent] 地址的支付会暴露透明一侧的信息。请参阅 [Zcash 交易的剖析](https://zodl.com/anatomy-of-zcash/)。

屏蔽不会消除客户提供给商店的信息。商家仍然知道订单和支付详情；结账服务器以及处理其网络流量的任何服务也各自具有可见性。请保护客户记录以及支付数据。

<a id="how-btcpay-server-works"></a>

在插件 2.0 中，支付路径如下：

1. 你的网站请求 BTCPay Server 创建发票。
2. 插件从商店仅监视 Zkool 账户请求一个收款地址 [address]。
3. Zkool 扫描由公共或自行托管的 `lightwalletd` 服务提供的 Zcash 数据。
4. BTCPay 跟踪支付，并根据其确认设置更新发票。
5. 你的网站接收通知，或通过 API 检查发票。

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

请将花费钱包及其助记词 [seed phrase] 与服务器分开。仅将 **统一 Full Viewing Key (UFVK)** 导入 BTCPay。viewing key 会揭示钱包信息，但不能授权花费。它仍然敏感：获得它的人可以检查其涵盖的活动。

每个商店都需要独有的 Zcash 账户。多个商店可以共享主机的 Zkool 服务，但主机管理员能够看到其支付信息。这是在共享服务内对商店账户的隔离，而非对服务器运营者保密。[插件 README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) 描述了这种安排。

将花费密钥保留在服务器外，可防止现有资金因 viewing key 被盗而遭到花费。这并不能让被入侵的结账流程变得无害：控制网站的攻击者可能将向未来客户显示的地址替换掉。

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## 使用 Zcash 安装 BTCPay Server

### 准备主机

使用受支持的 Linux 主机、管理 shell 访问权限、域名，以及用于 BTCPay 数据库和钱包数据的持久存储。请使用与该插件兼容的当前 BTCPay 版本。对于下面的公共 HTTPS 设置，请将域名指向主机，并遵循 BTCPay 的端口和防火墙要求。有关操作系统先决条件和 Docker 的安装，请遵循 [官方 Docker 部署说明](https://docs.btcpayserver.org/Docker/installation/)。

默认的 Zcash 配置使用公共 `lightwalletd` 服务，且不下载完整的 Zcash 节点 [node]。运行自己的 Zebra 节点需要显著更多内存和磁盘空间；在确定该主机规格时，请使用当前的 [Zebra 要求](https://zebra.zfnd.org/user/requirements.html)。

### 安装新服务器

请在 BTCPay Docker 说明所描述的管理 shell 中运行以下命令。将 `btcpay.example.com` 替换为你的域名：

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

此示例启用 ZEC。如还要接受 Bitcoin，请在运行安装程序之前运行 `export BTCPAYGEN_CRYPTO2="btc"`，并为额外节点预留资源。在现有安装中，请保留其已启用的货币和其他设置；在未使用的 `BTCPAYGEN_CRYPTO` 槽位中添加 ZEC。

请使用**官方 `btcpayserver/btcpayserver-docker` 仓库**。其当前的 [Zcash 片段](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) 运行 Zkool GraphQL。使用 `btcpay-zcash` 分叉的 `feat/zec` 分支的旧说明描述的是先前的钱包后端。

打开你的 HTTPS 地址，并尽快注册第一个账户；它将成为服务器管理员。创建一个商店，然后打开**插件 → 插件目录**并安装 **Zcash**。确认所选软件包为 **2.0.0**，如 [插件目录条目](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin) 所列，并在提示时重启 BTCPay。在**插件 → 已安装插件**下检查结果。

### 检查钱包服务

当前 Docker 片段提供以下 BTCPay 设置：

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQL 端点是钱包管理服务，而不是公共结账端点。默认片段允许在 Docker 网络内进行未经身份验证的访问，并且不会将端口 8000 发布到主机。请将访问限制为可信服务。使用专用收款数据库；不要附加花费钱包服务。

对于单独管理、采用 JWT 身份验证的 Zkool 服务，该插件支持 `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`。请保护连接，并按照 [配置参考](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) 所述管理代币 [token] 过期时间。

## 选择 lightwalletd 连接

### 使用默认公共服务

标准 `zcash` 片段使用 `--lwd-url https://zec.rocks:443` 启动 Zkool。无需额外片段。可用性和同步取决于该服务以及你自己的主机。

<a id="connecting-to-an-external-lightwalletd-node"></a>

### 连接至其他服务

在自定义之前，请复制当前 Zcash 片段：

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

在 `zcash-external.custom.yml` 中，将 `--lwd-url` 后紧跟的 URL 改为你选择的 `lightwalletd` 端点。请在文件中保留 Zkool 服务、卷和 BTCPay GraphQL 设置。对于通过公共网络的连接，请使用 TLS。

对于未作其他自定义的部署，请使用以下命令选择它：

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

如果你已使用其他可选片段，请将它们保留在以分号分隔的列表中，并移除冲突的 Zcash 选择。名为 `ZCASH_LIGHTWALLETD` 的 `.env` 条目不会更改当前片段中的端点。

<a id="running-your-own-zcash-full-node"></a>

### 运行自己的节点

官方部署还包含一个 [Zcash 全节点 [full node] 片段](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml)，其中包含 Zebra、`lightwalletd` 和 Zkool。启用前，请检查其当前镜像、资源要求和配置。在没有其他可选片段的配置中，请使用以下命令选择它：

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

在现有主机上保留无关的片段选择。在接受支付前，请等待节点和收款钱包都完成同步。请将节点 RPC、`lightwalletd` 和钱包管理接口保持为私有；捆绑的本地连接未加密。如果你将 `lightwalletd` 暴露到可信主机网络之外，请遵循其 [生产环境指导](https://github.com/zcash/lightwalletd#production-usage)。

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## 连接商店钱包

1. 在你的花费钱包中，为此商店创建一个独立的收款账户，并备份其恢复信息。请使用能够为该账户导出 **UFVK** 的钱包。
2. 在 BTCPay 中选择正确的商店，然后打开**钱包 → ZEC**。导入密钥需要修改商店的权限。
3. 粘贴 UFVK。主网 UFVK 以 `uview1` 开头。不要输入助记词、花费密钥、普通支付地址或旧式独立 Sapling viewing key。
4. 如提供**出生高度**，请使用该账户首次活动所在区块 [block] 或之前的区块高度。对于新创建的账户，请在收到第一笔支付前记录链 [chain] 高度。对于现有账户，请使用其原始生日或更早的高度，以便扫描包含早期支付。
5. 单击**添加账户**以导入密钥。显示收款账户后，选择**已启用**，选择确认策略，然后单击**保存**。在向客户开具发票前，请等待同步完成。

例如，在 Zkool 中，打开商店账户，从账户菜单中选择**备份**，然后在**Viewing Keys**页面上选择**完整**。复制统一完整 viewing key，而非仅传入密钥。请参阅 [Zkool 的密钥导出说明](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys)。

该插件会检查收款账户是否属于此商店，并拒绝已分配到其他位置的重叠收款密钥。请为独立商店使用不同账户。请参阅 [钱包设置实现](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs)。

2.0 版本可在支付被挖矿 [mining] 前检测到支付。其 ZEC 设置包括**零确认**选项、已确认支付选项和自定义确认阈值。对于等待挖矿的设置，请选择**至少一个**或更高阈值。零确认结算意味着在支付被纳入区块前接受它；仅当这符合你的履约策略时才启用它。

## 升级现有商店

[2.0.0 发行说明](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) 指示现有运营者禁用 ZEC 支付、让现有发票过期，并切换到新钱包和 viewing key。[迁移文档](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) 区分旧式 `walletd` 安装和已使用 Zkool 的商店。

对于旧式安装：

1. 停止创建新的 ZEC 发票。让未结发票完成或过期，并核对其支付。
2. 将 BTCPay PostgreSQL 数据库及匹配的钱包数据一并备份。请保留旧钱包及其花费密钥备份，以处理迟到的支付。在恢复的副本上测试升级。
3. 将插件更新到 **2.0.0**，并在官方 Docker 部署中运行 `btcpay-update.sh`，以获取新的钱包片段。如果你使用自定义片段，也请更新该配置。
4. 创建新的收款账户。如果复用现有 BTCPay 商店，请按如下说明清除其旧 ZEC 配置，然后在**钱包 → ZEC**下导入新 UFVK。
5. 测试新发票，然后为未付款订单开具替代发票，并重新开放 ZEC 结账。

若要复用仍保留旧 ZEC 配置的商店，文档所述的 Greenfield 操作为 `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`。在完成切换准备后使用它，然后导入新密钥。它会移除商店的支付方式设置，同时保留发票历史记录。这是迁移动作，而不是常规安装步骤。

发送到旧地址的支付仍会到达先前的钱包。请在那里核对它；升级插件不会重定向旧地址或转移资金。

对于已使用预发布 Zkool 后端的商店，请遵循 README 的单独说明：保留收款数据库以及商店/账户身份。已验证的导入可保留其地址，而旧账户编号和标签本身不足以证明该账户以仅监视方式导入。如果回滚，请一并恢复匹配的数据库、钱包数据和插件。

<a id="test-your-zec-payment-flow"></a>

## 测试支付

在 **ZEC** 中创建一张小额发票，并从另一个钱包支付。检查金额和地址、收款钱包中显示的支付，以及最终的 BTCPay 发票状态。

使用已确认支付策略时，发票通常会在检测到支付后从**新建**变为**处理中**，然后在达到所需确认阈值时变为**已结算**。可视化结账动画不能替代检查发票状态。如果启用了零确认结算，**已结算**本身并不能证明已纳入区块。

在连接客户订单前，还应检查你的集成如何处理过期发票、部分支付和重复通知。履约前，请将订单与其发票匹配，并检查支付异常。请参阅 [BTCPay 发票文档](https://docs.btcpayserver.org/Users/invoices/)。

<a id="integrating-btcpay-server-with-your-website"></a>

## 连接你的网站

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

创建一个可创建和查看发票的商店范围 API 密钥。请将其保留在后端。不要将其放入浏览器 JavaScript 或公共页面。仅在集成需要时添加其他权限。

<a id="example-creating-an-invoice-via-api"></a>

向以下地址发送发票请求：

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

例如：

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` 是插件的支付方式标识符。响应包含 **`id`** 和 **`checkoutLink`**。请将发票 ID 与订单一同保存，并将客户发送到该结账链接。为每个新订单创建新发票；不要将一张已完成或过期的发票用作永久支付按钮。请参阅 [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice)。

<a id="setting-up-a-webhook-optional"></a>

### 支付通知

在商店设置中添加 webhook，以便你的后端接收发票事件。可靠的轮询集成也可以通过 API 读取发票状态。

对于 webhook 集成：

- 使用 webhook 密钥和原始请求正文的 `HMAC-SHA256` 验证 `BTCPay-Sig` 标头。
- 处理重复投递，避免重复履行订单。
- 使用 `InvoiceSettled`，并在履约前验证发票、预期订单、金额、货币和支付异常。仅检测事件并不足够。
- 使支付处理独立于浏览器重定向；客户可能关闭结账页面。

[Greenfield 集成指南](https://docs.btcpayserver.org/Developers/api/) 涵盖发票事件和 webhook 处理。

<a id="cms-integration"></a>

### WooCommerce

使用受维护的 **BTCPay Server for WooCommerce V2** 集成。在 WordPress 中，打开**WooCommerce → 设置 → BTCPay 设置**，并遵循其连接向导。授权流程会创建该集成所需的 API 密钥和 webhook。然后在**WooCommerce → 设置 → 支付**下启用网关。

在已连接的 BTCPay 商店中启用 ZEC，然后下一个测试订单，并验证支付是否按预期改变 WooCommerce 订单状态。请遵循 [官方 WooCommerce V2 指南](https://docs.btcpayserver.org/WooCommerce/)。

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### 按钮和简单商店

对于静态网站或捐款页面，请使用 BTCPay 生成的**支付按钮**或**销售点**应用。这些会为支付创建发票。对于按钮，请打开**插件 → 支付按钮**，按说明为商店启用公共发票创建，并复制生成的表单。在商店中启用 ZEC 后，测试按钮或应用链接。

普通的 `/i/{invoiceId}` 链接属于一张发票。它可以为该笔支付发送给该客户，但不是适用于每位访客的可复用结账方式。请参阅 [支付按钮](https://docs.btcpayserver.org/Apps/#payment-button) 和 [销售点](https://docs.btcpayserver.org/Apps/#point-of-sale-app)。

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## 在家托管

如果家用服务器在客户支付时始终可用，BTCPay 可以运行在其上。Cloudflare Tunnel 可以在无需入站端口转发的情况下使 Web 界面可访问。请遵循 [BTCPay Cloudflare Tunnel 说明](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/)，以进行与 Docker 堆栈匹配的部署。

对于手动管理的隧道，`cloudflared tunnel login` 会创建账户证书；`cloudflared tunnel create` 会创建隧道的 `<UUID>.json` 凭据文件。请在配置中使用该实际文件路径，并明确创建 DNS 路由。这些是不同的凭据和步骤；请参阅 Cloudflare 的 [本地隧道指南](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/)。

Cloudflare 成为网站 HTTPS 流量的中介。隧道可以向普通访客隐藏源地址，但不会使结账流程对 Cloudflare 匿名。请通过隧道公开 BTCPay Web 界面，而不是 Zkool GraphQL 端点或节点 RPC。

<a id="conclusion"></a>
<a id="resources"></a>

## 文档

- [Zcash 插件 2.0.0 发行版](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [插件配置和迁移](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [官方 BTCPay Docker 部署](https://github.com/btcpayserver/btcpayserver-docker)
- [当前 Zcash Docker 片段](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API 参考](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay 备份和恢复](https://docs.btcpayserver.org/Docker/backup-restore/)
