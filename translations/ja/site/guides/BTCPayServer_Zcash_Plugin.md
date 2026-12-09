<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay ServerをZcashサポートとともに利用する方法：完全なインストールおよび統合ガイド

BTCPay Serverでは、加盟店が請求書を作成し、管理下にあるウォレットへ直接ZECを受け取れます。Zcashプラグインは、ビューイングキーを通じて各ストアを個別の受取アカウントに接続するため、支出に必要な鍵を保持せずに支払いを検出できます。

このガイドでは、**2026年11月30日**にリリースされた**Zcashプラグイン 2.0.0**と、公式のDockerデプロイメントを扱います。バージョン2.0では、複数のストアウォレット、ZkoolGraphQLバックエンド、およびメンプール通知が追加されています。宣言されている最小BTCPay Serverバージョンは**2.3.7**です。[リリースノート](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)および[プラグイン要件](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs)を参照してください。

> 古いプラグインですでにZECを受け入れていますか？プラグインまたはウォレットサービスを変更する前に、[既存ストアのアップグレード](#upgrading-an-existing-store)を読んでください。以前のグローバルウォレットは、独立したストアウォレットへ自動変換されません。

<a id="table-of-contents"></a>

## 目次

- [プライバシーと資金の管理](#privacy-and-control-of-funds)
- [BTCPay ServerをZcashでインストールする](#installing-btcpay-server-with-zcash)
- [lightwalletd接続を選択する](#choosing-a-lightwalletd-connection)
- [ストアウォレットを接続する](#connecting-a-store-wallet)
- [既存ストアをアップグレードする](#upgrading-an-existing-store)
- [支払いをテストする](#testing-a-payment)
- [ウェブサイトを接続する](#connecting-your-website)
- [自宅でホスティングする](#hosting-at-home)
- [ドキュメント](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## プライバシーと資金の管理 (Zcash payment)

完全にシールドされた（shielded）Zcash支払い (Zcash payment)は、送信者、受取人、および送金額を公開ブロックチェーンの観測者から隠します。トランザクション（transaction）は引き続きブロックチェーン上に存在し、手数料（fee）などの情報は公開されたままです。公開型（transparent）アドレスを伴う支払いでは、その公開型側の情報が露出します。[Zcashトランザクションの構造](https://zodl.com/anatomy-of-zcash/)を参照してください。

シールド化しても、顧客が店舗へ提供する情報は除去されません。加盟店は注文と支払いの詳細を引き続き把握し、チェックアウトサーバーおよびそのウェブトラフィックを処理するサービスも独自の可視性を持ちます。支払いデータだけでなく、顧客記録も保護してください。

<a id="how-btcpay-server-works"></a>

プラグイン2.0では、支払いの経路は次のとおりです。

1. ウェブサイトがBTCPay Serverに請求書の作成を依頼します。
2. プラグインが、ストアの監視専用Zkoolアカウントから受取アドレスを要求します。
3. Zkoolが、公開またはセルフホスト型の`lightwalletd`サービスから提供されるZcashデータをスキャンします。
4. BTCPayが支払いを追跡し、確認設定に従って請求書を更新します。
5. ウェブサイトが通知を受信するか、APIを通じて請求書を確認します。

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

支出用ウォレットとそのシードフレーズ（seed phrase）は、サーバーから分離して保管してください。BTCPayには**統合Full Viewing Key（UFVK）**のみをインポートします。ビューイングキー（viewing key）はウォレット情報を明らかにしますが、支出を承認することはできません。ただし依然として機密です。これを取得した人は、そのキーが対象とする活動を調べられます。

各ストアには、それぞれ異なるZcashアカウントが必要です。複数のストアでホストのZkoolサービスを共有できますが、ホスト管理者はそれらの支払い情報を確認できます。これは共有サービス内でストアアカウントを分離するものであり、サーバー運営者から秘匿するものではありません。[プラグインREADME](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration)では、この構成を説明しています。

支出鍵（spending key）をサーバーから隔離すると、盗まれたビューイングキーで既存資金が支出されることを防げます。ただし、チェックアウトが侵害されても無害になるわけではありません。ウェブサイトを制御する攻撃者は、今後の顧客に表示するアドレスを置き換えられる可能性があります。

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## BTCPay ServerをZcashでインストールする

### ホストを準備する

サポート対象のLinuxホスト、管理者シェルアクセス、ドメイン、およびBTCPayのデータベースとウォレットデータ用の永続ストレージを用意してください。プラグインと互換性のある最新のBTCPayリリースを使用してください。以下の公開HTTPS構成では、ドメインをホストに向け、BTCPayのポートおよびファイアウォール要件に従ってください。オペレーティングシステムの前提条件とDockerのインストールについては、[公式Dockerデプロイメント手順](https://docs.btcpayserver.org/Docker/installation/)に従ってください。

デフォルトのZcash構成では、公開`lightwalletd`サービスを使用し、完全なZcashノードをダウンロードしません。独自のZebraノードを実行するには、大幅に多くのメモリとディスク容量が必要です。そのホストのサイジングには、最新の[Zebra要件](https://zebra.zfnd.org/user/requirements.html)を使用してください。

### 新しいサーバーをインストールする

BTCPayのDocker手順で説明されている管理者シェルで、以下を実行してください。`btcpay.example.com`は自身のドメインに置き換えてください。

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

この例ではZECを有効にします。Bitcoinも受け入れるには、セットアップを実行する前に`export BTCPAYGEN_CRYPTO2="btc"`を実行し、追加ノードのためのリソースを確保してください。既存のインストールでは、有効な通貨やその他の設定を維持してください。未使用の`BTCPAYGEN_CRYPTO`スロットにZECを追加します。

**公式`btcpayserver/btcpayserver-docker`リポジトリ**を使用してください。現在の[Zcashフラグメント](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)は、ZkoolGraphQLを実行します。`btcpay-zcash`フォークの`feat/zec`ブランチを使用する古い手順は、以前のウォレットバックエンドを説明しています。

HTTPSアドレスを開き、最初のアカウントを速やかに登録してください。そのアカウントがサーバー管理者になります。ストアを作成し、**Plugins → Plugin Directory**を開いて**Zcash**をインストールします。[プラグインディレクトリエントリ](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin)に記載されているとおり、選択したパッケージが**2.0.0**であることを確認し、求められたらBTCPayを再起動してください。**Plugins → Installed Plugins**で結果を確認します。

### ウォレットサービスを確認する

現在のDockerフラグメントは、以下のBTCPay設定を提供します。

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

GraphQLエンドポイントは、公開チェックアウトエンドポイントではなくウォレット管理サービスです。デフォルトのフラグメントでは、Dockerネットワーク内の認証なしアクセスを許可し、ポート8000をホストへ公開しません。アクセスは信頼できるサービスに限定してください。専用の受取データベースを使用し、支出用ウォレットサービスを接続しないでください。

別管理のJWT認証済みZkoolサービスについては、プラグインが`BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`をサポートしています。接続を保護し、[構成リファレンス](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration)で説明されているとおりにトークンの有効期限を管理してください。

## lightwalletd接続を選択する

### デフォルトの公開サービスを使用する

標準の`zcash`フラグメントは、`--lwd-url https://zec.rocks:443`を使用してZkoolを開始します。追加のフラグメントは不要です。可用性と同期は、自身のホストだけでなく、そのサービスにも依存します。

<a id="connecting-to-an-external-lightwalletd-node"></a>

### 別のサービスに接続する

カスタマイズする前に、現在のZcashフラグメントをコピーしてください。

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

`zcash-external.custom.yml`で、`--lwd-url`の直後にあるURLを、選択した`lightwalletd`エンドポイントへ変更してください。Zkoolサービス、ボリューム、およびBTCPayのGraphQL設定はファイル内に保持してください。公開ネットワーク経由の接続ではTLSを使用してください。

それ以外にカスタマイズしていないデプロイメントでは、以下で選択します。

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

すでに他のオプションのフラグメントを使用している場合は、それらをセミコロン区切りのリストに保持し、競合するZcash選択を削除してください。`ZCASH_LIGHTWALLETD`という名前の`.env`エントリは、現在のフラグメントではエンドポイントを変更しません。

<a id="running-your-own-zcash-full-node"></a>

### 独自のノードを実行する

公式デプロイメントには、Zebra、`lightwalletd`、およびZkoolを含む[Zcashフルノード（full node）フラグメント](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml)も含まれます。有効にする前に、現在のイメージ、リソース要件、および構成を確認してください。他のオプションのフラグメントがない構成では、以下で選択します。

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

既存ホスト上では、無関係なフラグメント選択を維持してください。支払いを受け入れる前に、ノードと受取ウォレットの両方が同期するまで待機してください。ノードRPC、`lightwalletd`、およびウォレット管理インターフェースは非公開にしてください。バンドルされたローカル接続は暗号化されていません。信頼できるホストネットワークの外部へ`lightwalletd`を公開する場合は、[本番環境ガイダンス](https://github.com/zcash/lightwalletd#production-usage)に従ってください。

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## ストアウォレットを接続する

1. 支出用ウォレットで、このストア用の固有の受取アカウントを作成し、その復旧情報をバックアップしてください。そのアカウントの**UFVK**をエクスポートできるウォレットを使用してください。
2. BTCPayで正しいストアを選択し、**Wallets → ZEC**を開いてください。キーのインポートにはストアを変更する権限が必要です。
3. UFVKを貼り付けます。メインネットのUFVKは`uview1`で始まります。シードフレーズ、支出鍵、通常の支払いアドレス、または従来の単独Saplingビューイングキーを入力しないでください。
4. **Birth Height**を指定する場合は、アカウントの最初の活動時点以前のブロック高を使用してください。新規作成したアカウントでは、最初の支払いを受け取る前にチェーン高を記録してください。既存アカウントでは、以前の支払いがスキャンに含まれるよう、元の誕生時点またはそれより前の高を使用してください。
5. **Add account**をクリックしてキーをインポートします。受取アカウントが表示されたら、**Enabled**を選択し、確認ポリシーを選んで、**Save**をクリックしてください。顧客向け請求書を発行する前に、同期を待ってください。

たとえばZkoolでは、ストアのアカウントを開き、アカウントメニューから**Backup**を選択し、**Viewing Keys**ページで**Full**を選択します。受信専用キーではなく、統合フルビューイングキーをコピーしてください。[Zkoolのキーエクスポート手順](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys)を参照してください。

プラグインは受取アカウントがこのストアに属することを確認し、すでに別の場所に割り当てられた重複する受取キーを拒否します。独立したストアには異なるアカウントを使用してください。[ウォレットセットアップ実装](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs)を参照してください。

バージョン2.0では、マイニングされる前の支払いを検出できます。ZEC設定には、**Zero Confirmation**オプション、確認済み支払いオプション、およびカスタム確認しきい値が含まれます。マイニングを待つ構成では、**At Least One**またはそれ以上のしきい値を選択してください。ゼロ確認決済とは、ブロックに含まれる前に支払いを受け入れることです。フルフィルメントポリシーに合致する場合にのみ有効にしてください。

## 既存ストアをアップグレードする

[2.0.0リリースノート](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)では、既存の運営者に対し、ZEC支払いを無効化し、既存の請求書を期限切れにしてから、新しいウォレットとビューイングキーへ切り替えるよう指示しています。[移行ドキュメント](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20)では、従来の`walletd`インストールと、すでにZkoolを使用しているストアを区別しています。

従来のインストールの場合：

1. 新しいZEC請求書の作成を停止してください。未処理の請求書を完了または期限切れにし、その支払いを照合してください。
2. BTCPayのPostgreSQLデータベースと対応するウォレットデータを一緒にバックアップしてください。遅延支払いに備え、古いウォレットとその支出鍵のバックアップを利用可能な状態にしてください。復元したコピーでアップグレードをテストしてください。
3. プラグインを**2.0.0**へ更新し、公式Dockerデプロイメントで`btcpay-update.sh`を実行して新しいウォレットフラグメントを取得してください。カスタムフラグメントを使用している場合は、その構成も更新してください。
4. 新しい受取アカウントを作成してください。既存のBTCPayストアを再利用する場合は、**Wallets → ZEC**で新しいUFVKをインポートする前に、以下の説明に従って古いZEC構成を消去してください。
5. 新しい請求書をテストし、その後、未払い注文の代替請求書を発行して、ZECチェックアウトを再開してください。

古いZEC構成が残るストアを再利用するには、文書化されているGreenfield操作は`DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`です。切り替え準備を完了した後にこれを使用し、その後で新しいキーをインポートしてください。これは請求書履歴を保持したまま、ストアの支払い方法設定を削除します。通常のインストール手順ではなく、移行操作です。

古いアドレスに送られた支払いは、引き続き以前のウォレットに届きます。そこで照合してください。プラグインをアップグレードしても、古いアドレスのリダイレクトや資金移転は行われません。

すでにプレリリース版Zkoolバックエンドを使用しているストアでは、READMEの個別手順に従ってください。受取データベースとストア／アカウントIDを保持してください。検証済みのインポートではアドレスを保持できますが、古いアカウント番号とラベルだけでは、そのアカウントが監視専用としてインポートされたことを証明するには不十分です。ロールバックする場合は、対応するデータベース、ウォレットデータ、およびプラグインをまとめて復元してください。

<a id="test-your-zec-payment-flow"></a>

## 支払いをテストする

**ZEC**で少額の請求書を作成し、別のウォレットから支払ってください。金額とアドレス、受取ウォレットに表示される支払い、および最終的なBTCPay請求書の状態を確認してください。

確認済み支払いポリシーでは、通常、支払いが検出されると請求書は**New**から**Processing**へ移行し、必要な確認しきい値に達すると**Settled**へ移行します。視覚的なチェックアウトアニメーションは、請求書状態を確認する代わりにはなりません。ゼロ確認決済が有効な場合、**Settled**自体はブロックへの含有を証明しません。

顧客注文を接続する前に、統合が期限切れ請求書、部分支払い、および重複通知をどのように処理するかも確認してください。フルフィルメント前に、注文を請求書と照合し、支払い例外を確認してください。[BTCPay請求書ドキュメント](https://docs.btcpayserver.org/Users/invoices/)を参照してください。

<a id="integrating-btcpay-server-with-your-website"></a>

## ウェブサイトを接続する

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

請求書を作成および閲覧できる、ストアスコープのAPIキーを作成してください。バックエンドに保管してください。ブラウザのJavaScriptや公開ページには配置しないでください。統合で必要な場合にのみ、他の権限を追加してください。

<a id="example-creating-an-invoice-via-api"></a>

請求書リクエストを次へ送信してください。

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

例：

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

`ZEC-CHAIN`はプラグインの支払い方法IDです。応答には**`id`**と**`checkoutLink`**が含まれます。注文に対して請求書IDを保存し、そのチェックアウトリンクへ顧客を送ってください。新しい注文ごとに新しい請求書を作成してください。完了済みまたは期限切れの請求書を恒久的な支払いボタンとして使用しないでください。[Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice)を参照してください。

<a id="setting-up-a-webhook-optional"></a>

### 支払い通知

ストア設定でWebhookを追加し、バックエンドが請求書イベントを受信できるようにしてください。信頼性の高いポーリング統合では、APIを通じて請求書ステータスを読み取ることもできます。

Webhook統合の場合：

- Webhookシークレットと元のリクエスト本文の`HMAC-SHA256`を使用して、`BTCPay-Sig`ヘッダーを検証してください。
- 注文を二重にフルフィルメントしないよう、繰り返し配信を処理してください。
- フルフィルメント前に、`InvoiceSettled`を使用して請求書、想定注文、金額、通貨、および支払い例外を検証してください。検出イベントだけでは不十分です。
- 支払い処理をブラウザのリダイレクトから独立させてください。顧客はチェックアウトページを閉じる可能性があります。

[Greenfield統合ガイド](https://docs.btcpayserver.org/Developers/api/)では、請求書イベントおよびWebhook処理を扱っています。

<a id="cms-integration"></a>

### WooCommerce

維持管理されている**BTCPay Server for WooCommerce V2**統合を使用してください。WordPressで、**WooCommerce → Settings → BTCPay Settings**を開き、接続ウィザードに従ってください。認可フローにより、統合に必要なAPIキーとWebhookが作成されます。その後、**WooCommerce → Settings → Payments**でゲートウェイを有効にしてください。

接続先BTCPayストアでZECを有効にし、テスト注文を行って、支払いによってWooCommerce注文ステータスが意図どおりに変わることを確認してください。[公式WooCommerce V2ガイド](https://docs.btcpayserver.org/WooCommerce/)に従ってください。

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### ボタンと簡易ショップ

静的ウェブサイトまたは寄付ページでは、BTCPayで生成した**Pay Button**または**Point of Sale**アプリを使用してください。これらは支払い用の請求書を作成します。ボタンの場合は、**Plugins → Pay Button**を開き、指示に従ってストアの公開請求書作成を有効にし、生成されたフォームをコピーしてください。ストアでZECを有効にして、ボタンまたはアプリリンクをテストしてください。

通常の`/i/{invoiceId}`リンクは1つの請求書に属します。その支払いのためにその顧客へ送信できますが、すべての訪問者が再利用できるチェックアウトではありません。[Payment Button](https://docs.btcpayserver.org/Apps/#payment-button)および[Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app)を参照してください。

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## 自宅でホスティングする

顧客が支払う際に利用可能な状態を保てるなら、BTCPayは自宅サーバーで実行できます。Cloudflare Tunnelを使用すれば、受信ポートフォワーディングなしでウェブインターフェースに到達可能にできます。Dockerスタックに合うデプロイメントについては、[BTCPay Cloudflare Tunnel手順](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/)に従ってください。

手動管理のトンネルでは、`cloudflared tunnel login`がアカウント証明書を作成し、`cloudflared tunnel create`がトンネルの`<UUID>.json`認証情報ファイルを作成します。構成には実際のファイルパスを使用し、DNSルートを明示的に作成してください。これらは異なる認証情報と手順です。Cloudflareの[ローカルトンネルガイド](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/)を参照してください。

Cloudflareは、ウェブサイトのHTTPSトラフィックの仲介者になります。トンネルは通常の訪問者からオリジンアドレスを隠せますが、Cloudflareに対してチェックアウトを匿名化するものではありません。BTCPayのウェブインターフェースはトンネル経由で公開し、ZkoolGraphQLエンドポイントまたはノードRPCは公開しないでください。

<a id="conclusion"></a>
<a id="resources"></a>

## ドキュメント

- [Zcashプラグイン2.0.0リリース](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [プラグイン構成と移行](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [公式BTCPay Dockerデプロイメント](https://github.com/btcpayserver/btcpayserver-docker)
- [現在のZcashDockerフラグメント](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield APIリファレンス](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPayのバックアップと復元](https://docs.btcpayserver.org/Docker/backup-restore/)
