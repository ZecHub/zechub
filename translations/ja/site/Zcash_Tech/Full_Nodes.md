<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# フルノード（Full Nodes）

フルノードはZcashブロックチェーンの完全なコピーを保持し、新しいブロックとトランザクションがコンセンサスルールに従っているかをすべて確認します。自分でフルノードを運用すれば、他人のサーバーを信頼するのではなく、自分でチェーンを検証できます。

## 概要

<FaqGlance items='[{"label":"Zebra · 推奨","text":"Zcash Foundation（Rustで記述）。独立した実装です。ウォレットは別のプログラムです（Zallet）。","href":"/zcash-tech/zebra-full-node"},{"label":"Zakura · 代替","text":"Project Tachyonとともに開発されたValar Groupです。Zebraのコンセンサス互換フォークで、ウォレットは別のプログラムです。","href":"/zcash-tech/zakura-node"},{"label":"zcashd · 廃止済み","text":"Electric Coin Company。ウォレットを内蔵したオリジナルの実装です。2026年7月18日に停止しました。","href":"/guides/migration-guide-zcashd-to-zebrad-zallet"}]' />

> **どれを使うべきか：** 今すぐZebra（`zebrad`）をインストールしてください。zcashdは利用できません。サポート終了による停止は2026年7月18日、ブロック高3417100で発生し、これらのノードは起動しなくなりました。ノードとウォレットは別々のプログラムになり、Zalletはノードに接続して鍵を管理します。

## 同期と要件

| | Zebra | Zakura |
|---|---|---|
| **最新リリース** | 7.0.0（2026年10月30日） | 1.8.3（2026年11月5日） |
| **初回同期** | ジェネシスから、Zakura自身の比較によると約20時間 | Zakuraによると約5倍高速 |
| **すばやく開始** | なし | チェーンのスナップショット：アーカイブは約37分、プルーニング済みは2分未満 |
| **ディスク容量（メインネット）** | 約300 GBで、増加中 | プルーニング済みスナップショットで約11 GB |
| **ハードウェア** | 4コア、16 GB RAMを推奨（最小2コア、4 GB） | [ダウンロードガイド](https://zakura.com/download/)を参照してください |
| **ポート** | メインネットは8233、テストネットは18233 | 同じプロトコルポート |
| **詳細** | [Zebraフルノード](/zcash-tech/zebra-full-node) | [Zakuraノード](/zcash-tech/zakura-node) |

Zakuraの同期速度とスナップショットの所要時間は、独立したテスト結果ではなく、プロジェクト自身が公表している数値です。

> **NU7へのアップグレード：** NU7は2026年11月6日、ブロック高3,543,405でメインネット上で有効化され、Zebra 7.0.0はこれをサポートしています。メインネットのノードがコンセンサスチェーンを追跡するには、NU7をサポートするバージョンを実行する必要があります。Zebra 7は初回起動時にデータベースをフォーマットv28からv29に移行します。再同期は不要ですが、Zebra 6.xはv29を読み込めないため、ダウングレードすると全体を再同期する必要があります。アップグレード前に`state/v28`ディレクトリをバックアップしてください。現在のバージョンは[Zebraリリース](https://github.com/ZcashFoundation/zebra/releases)で確認してください。

## フルノードの役割

フルノードはブロックチェーンの完全なコピーを実行し、プロトコルの機能を利用できるようにします。ジェネシス以降のすべてのトランザクションの完全な記録を保持するため、新しいトランザクションやブロックが追加される際に、その有効性を検証できます。

## 実装

### Zebra

ZebraはZcash Foundationが開発した、独立した本番環境対応のフルノードで、Rustで記述されています。ブロックとトランザクションを検証し、ピアツーピアネットワークに参加し、アプリケーション向けにRPCインターフェースを提供します。

ウォレットは別のコンポーネントです。[Zallet](https://github.com/zcash/zallet)はZebraノードに接続し、鍵と残高を管理します。これは、ノードとウォレットを1つのプロセスにまとめていたzcashdに代わるものです。

シールドされたライトウォレットにサービスを提供するには、ノードをインデクサーと併せて実行します。実績のある[lightwalletd](https://github.com/zcash/lightwalletd)、または新しい[Zaino](/zcash-tech/zaino)を利用できます。

- [GitHub](https://github.com/ZcashFoundation/zebra/)
- セットアップ手順については、[Zebraブック](https://zebra.zfnd.org)を参照してください
- [Zebraフルノード](/zcash-tech/zebra-full-node)：インストール手順、設定、ハードウェア要件

### Zakura

Zakuraは、Zebraからフォークされ、Valar GroupとProject Tachyonが開発している、2つ目のコンセンサス互換フルノードです。同じプロトコルルールに従い、より高速な同期、ブロックのプルーニング、zcashdRPC互換レイヤーを追加しています。[Zakuraノード](/zcash-tech/zakura-node)を参照してください。

### zcashd（廃止済み）

> **zcashdは廃止されました。** Electric Coin Company [は廃止を発表しました](https://z.cash/support/zcashd-deprecation/)。サポート終了による自動停止は2026年7月18日、ブロック高3417100で発生しました。変更を加えていないzcashd 6.20.0のノードはすべてそのブロック高でシャットダウンし、再起動を拒否します。また、このソフトウェアはNU6.3をサポートしていません。Zebraを使用してください。zcashd `wallet.dat`をお持ちの場合は、[移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)に従ってください。

zcashdはZcashのオリジナルのフルノードで、Electric Coin Companyが開発・保守し、RPCインターフェースを通じてアプリケーションに機能を提供していました。[lightwalletd](https://github.com/zcash/lightwalletd)は、開発者がノードに直接接続せずにモバイル向けのシールドされたライトウォレットを提供できるよう、フルノード上に構築されたアプリケーションの一例です。参考資料：[zcashdブック](https://zcash.github.io/zcash/)。

## 自分でノードを運用する理由

- **ネットワークの健全性。** すべてのノードは分散化を支え、敵対的な支配を防ぎ、一部の妨害に対するネットワークの耐性を保つのに役立ちます。DNSシーダーは信頼できるノードの一覧を公開し、トランザクションの伝播を可能にします。
- **独立した検証。** すべてのトランザクションとブロックを自分で確認できるため、第三者のサービスに検証を任せることで生じるプライバシー上のリスクを一部回避できます。
- **プライベートな接続。** 自分のノードは[Tor](https://zcash.github.io/zcash/user/tor.html)経由でネットワークに接続でき、他のユーザーは.onionアドレスを通じてプライベートにノードへ接続できます。
- **マイニング。** マイナーは`getblocktemplate`や`getmininginfo`などのマイニング用RPCを利用するためにフルノードが必要です。[マイニングガイド](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)、またはコミュニティフォーラムの[Zcashマイナー](https://forum.zcashcommunity.com/c/mining/13)のページを参照してください。
- **ネットワークデータ。** プラットフォームの例：[Zcashブロックエクスプローラー](https://mainnet.zcashexplorer.app)および[Coin Metrics](https://docs.coinmetrics.io/info/assets/zec)。テストの実行、改善の提案、メトリクスの提供によって協力することもできます。

## よくある間違い

- zcashdをビルドまたはインストールして、動作するノードを期待すること。zcashdは廃止のブロック高で停止しており、再起動しません。
- ノードを実行しただけで、モバイルウォレットがそのノードを使うと思い込むこと。ライトウォレットは接続先を自分のノードに変更するまで、設定されたサーバーとの通信を続けます。[ライトウォレットノード](/zcash-tech/lightwallet-nodes)を参照してください。
- `zebrad`だけを実行して、ライトウォレットが接続できると思い込むこと。ノードの隣でインデクサーを実行する必要があります。lightwalletd、または[Zaino](/zcash-tech/zaino)を利用してください。
- ノードにウォレット用RPCがあると思い込むこと。鍵と残高はZalletに移りました。

## 関連ページ

- [Zebraフルノード](/zcash-tech/zebra-full-node) - 推奨ノードのインストール、設定、実行
- [Zakuraノード](/zcash-tech/zakura-node) - Zebraからフォークされた2つ目のノード実装
- [ライトウォレットノード](/zcash-tech/lightwallet-nodes) - ライトウォレットが問い合わせるサーバー
- [Zaino](/zcash-tech/zaino) - ライトウォレットにサービスを提供するRustインデクサー
- [Zinder](/zcash-tech/zinder) - Zcash FoundationのZebraおよびZakura向けアルファ版インデクサー
- [NixOSでZcashサービスを実行する](/guides/zcash-nixos) - zcash.nixを使い、Zebra、Zakura、インデクサーをサンドボックス化されたNixOSサービスとして実行します
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing) - 同期がこのように動作する理由

## さらに学ぶ

- [サポートドキュメント](https://zcash.readthedocs.io/en/latest/)
- [Discordサーバー](https://discord.gg/zcash)、または[X](https://X.com/ZecHub)でお問い合わせください
