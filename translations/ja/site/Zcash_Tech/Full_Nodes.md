<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# フルノード

フルノードはZcashブロックチェーンの完全なコピーを保持し、新しいブロックとトランザクションをすべてコンセンサスルールに照らして検証します。自分でノードを運用すれば、他人のサーバーを信頼せず、自分でチェーンを検証できます。

## 概要

<FaqGlance items='[{"label":"Zebra · 推奨","text":"Zcash Foundation（Rustで記述）。独立した実装です。ウォレットは別です（Zallet）。","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · 代替","text":"Project TachyonとValar Group。Zebraとコンセンサス互換のフォークで、ウォレットは別です。","href":"/zcash-tech/zakura-node"},{"label":"zcashd · 廃止済み","text":"Electric Coin Company。ウォレットを内蔵した初期の実装です。2026年7月18日に停止しました。","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **使用するもの:** 今日からZebra（`zebrad`）をインストールしてください。zcashdは利用できません。2026年7月18日にブロック高3417100でサポート終了による停止に達し、これらのノードは起動しなくなりました。現在、ノードとウォレットは別々のプログラムです。Zalletはノードに接続して鍵を保持します。

## 同期と要件

| | Zebra | Zakura |
|---|---|---|
| **最新リリース** | 7.0.0（2026年10月30日） | 1.8.3（2026年11月5日） |
| **初回同期** | ジェネシスから、Zakura独自の比較によると約20時間 | Zakuraによると約5倍高速 |
| **高速起動** | なし | チェーンスナップショット: アーカイブで約37分、プルーニング済みなら2分未満 |
| **ディスク容量（メインネット）** | 約300 GBで、増加中 | プルーニング済みスナップショットで約11 GB |
| **ハードウェア** | 4コア、RAM 16 GBを推奨（最低2コア、4 GB） | [ダウンロードガイド](https://zakura.com/download/)を参照 |
| **ポート** | メインネット8233、テストネット18233 | 同じプロトコルポート |
| **詳細** | [Zebraフルノード](/zcash-tech/zebra-full-node) | [Zakuraノード](/zcash-tech/zakura-node) |

Zakuraの同期速度とスナップショット所要時間は、独立したテストではなく、プロジェクト独自の数値です。

> **NU7アップグレード:** NU7は2026年11月6日、ブロック高3,543,405でメインネット上で有効化され、Zebra 7.0.0はこれに対応しています。メインネットのノードがコンセンサスチェーンに追従するには、NU7に対応するバージョンを実行する必要があります。Zebra 7では初回起動時にデータベース形式がv28からv29に移行しますが、再同期は不要です。一方、Zebra 6.xはv29を読み取れないため、ダウングレードすると全て再同期する必要があります。アップグレード前に`state/v28`ディレクトリをバックアップしてください。現在のバージョンは[Zebraリリース](https://github.com/ZcashFoundation/zebra/releases)で確認してください。

## フルノードの役割

フルノードはブロックチェーンの完全なコピーを実行し、プロトコルの機能を利用できるようにします。ジェネシス以降のすべてのトランザクションの完全な記録を保持するため、新しいトランザクションやブロックが追加されるたびに、その有効性を検証できます。

## 実装

### Zebra

ZebraはZcash Foundationが開発した、Rustで記述された独立した本番運用可能なフルノードです。ブロックとトランザクションを検証し、ピアツーピアネットワークに参加して、アプリケーション向けにRPCインターフェースを提供します。

ウォレットは別のコンポーネントです。[Zallet](https://github.com/zcash/zallet)はZebraノードに接続し、鍵と残高を管理します。これは、ノードとウォレットを1つのプロセスにまとめていたzcashdに代わるものです。

シールドされたライトウォレットにサービスを提供するには、ノードとインデクサーを併用します。既存の[lightwalletd](https://github.com/zcash/lightwalletd)、または新しい[Zaino](/zcash-tech/zaino)を使用できます。

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- セットアップ手順は[The Zebra Book](https://zebra.zfnd.org)を参照してください
- [Zebraフルノード](/zcash-tech/zebra-full-node): インストール手順、設定、ハードウェア要件

### Zakura

ZakuraはZebraからフォークされ、Project TachyonとともにValar Groupが開発する、2つ目のコンセンサス互換フルノードです。同じプロトコルルールに従い、同期の高速化、ブロックのプルーニング、zcashdRPC互換レイヤーを追加しています。[Zakuraノード](/zcash-tech/zakura-node)を参照してください。

### zcashd（廃止済み）

> **zcashdは廃止されました。** Electric Coin Company [廃止を発表しました](https://z.cash/support/zcashd-deprecation/)。自動サポート終了による停止は2026年7月18日、ブロック高3417100で発生しました。変更されていないzcashd 6.20.0のノードはすべてその高さで停止し、再起動できません。また、このソフトウェアはNU6.3に対応していません。Zebraを使用してください。zcashd `wallet.dat`をお持ちの場合は、[移行ガイド: zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)に従ってください。

zcashdはZcashの初期のフルノードで、Electric Coin Companyが開発・保守し、RPCインターフェースを通じてアプリケーションに機能を提供していました。[lightwalletd](https://github.com/zcash/lightwalletd)はフルノード上に構築されたアプリケーションの一例です。開発者はこれを使うことで、ノードに直接接続せずに、モバイル向けのシールドされたライトウォレットを提供できます。参考: [The zcashd book](https://zcash.github.io/zcash/)。

## 自分でノードを運用する理由

- **ネットワークの健全性。** すべてのノードが分散化を支え、敵対的な支配の防止に役立ち、いくつかの種類の障害に対するネットワークの耐性を保ちます。DNSシーダーは信頼できるノードの一覧を公開し、トランザクションの伝播を可能にします。
- **独立した検証。** すべてのトランザクションとブロックを自分で検証できるため、検証を第三者のサービスに任せる場合に生じるプライバシー上のリスクを一部回避できます。
- **プライベートな接続。** 自分のノードを[Tor](https://zcash.github.io/zcash/user/tor.html)経由でネットワークに接続できます。ほかのユーザーは、その.onionアドレスを通じてノードにプライベートに接続できます。
- **マイニング。** マイナーは`getblocktemplate`や`getmininginfo`などのマイニング用RPCを使うためにフルノードが必要です。[マイニングガイド](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)、または[Zcashマイナー](https://forum.zcashcommunity.com/c/mining/13)のコミュニティフォーラムページを参照してください。
- **ネットワークデータ。** プラットフォームの例: [Zcashブロックエクスプローラー](https://mainnet.zcashexplorer.app)と[Coin Metrics](https://docs.coinmetrics.io/info/assets/zec)。テストの実行、改善案の提案、メトリクスの提供によっても協力できます。

## よくある間違い

- zcashdをビルドまたはインストールすれば、動作するノードが使えると思い込むこと。zcashdは廃止のブロック高で停止しており、再起動しません。
- ノードを実行すれば、モバイルウォレットが自動的にそれを使うと思い込むこと。ライトウォレットは接続先を自分のノードに変更するまで、設定済みのサーバーと通信し続けます。[ライトウォレットノード](/zcash-tech/lightwallet-nodes)を参照してください。
- `zebrad`だけを実行して、ライトウォレットが接続できると思い込むこと。ノードのほかに、lightwalletdまたは[Zaino](/zcash-tech/zaino)のいずれかのインデクサーが必要です。
- ノードにウォレット用RPCがあると思って探すこと。鍵と残高はZalletに移りました。

## 関連ページ

- [Zebraフルノード](/zcash-tech/zebra-full-node) - 推奨ノードのインストール、設定、実行
- [Zakuraノード](/zcash-tech/zakura-node) - Zebraからフォークされた2つ目のノード実装
- [ライトウォレットノード](/zcash-tech/lightwallet-nodes) - ライトウォレットが照会するサーバー
- [Zaino](/zcash-tech/zaino) - ライトウォレットにサービスを提供するRustインデクサー
- [Zinder](/zcash-tech/zinder) - Zcash FoundationのZebraとZakura向けアルファ版インデクサー
- [ZcashサービスをNixOSで実行する](/guides/zcash-nixos) - zcash.nixを使ってZebra、Zakura、インデクサーをサンドボックス化されたNixOSサービスとして実行する方法
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing) - 同期がこのように動作する理由

## さらに学ぶ

- [サポートドキュメント](https://zcash.readthedocs.io/en/latest/)
- [Discordサーバー](https://discord.gg/zcash)、または[X](https://X.com/ZecHub)でお問い合わせください
