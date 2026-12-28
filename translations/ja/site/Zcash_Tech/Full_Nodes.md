<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Full_Nodes.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# フルノード

## 要約

- フルノードはZcashブロックチェーンの完全なコピーを保持し、新しいブロックとトランザクションがコンセンサスルールに従っているかすべて検証します。
- Zebra（`zebrad`）は現在インストールすべきノードです。ZakuraはZebraからフォークした2つ目の実装です。
- zcashdは廃止されました。サポート終了時の停止は2026年7月18日、ブロック高3417100で発生し、これらのノードは起動しなくなりました。
- ノードとウォレットは現在、別々のプログラムです。[Zallet](https://github.com/zcash/zallet)はノードに接続して動作し、キーを保持します。
- 自分でノードを運用すると、独立した検証ができ、他者のサーバーを信頼する必要がなくなります。


## バージョンとネットワークアップグレード

プロジェクトのGitHubリリースページから、必ず**最新リリース**をインストールしてください。ZebraとZakuraのリリースは、組み込みのサポート終了ブロック高に達するとメインネットで動作を停止します（多くの場合、リリースから数週間後です）。そのため、ガイドに記載されたバージョン番号はすぐに古くなります。

- [Zebraリリース](https://github.com/ZcashFoundation/zebra/releases)
- [Zakuraリリース](https://github.com/zakura-core/zakura/releases)

> **NU8アップグレード**  
> NU8はメインネットでブロック**3,685,000**（2026年12月17日03:22 UTC頃）に有効になります。  
> - Zebra 8.0.0以降はこれに対応しています。メインネットでコンセンサスチェーンをこのブロック高以降も追跡するには、NU8に対応したバージョンをノードで実行する必要があります。  
> - Zakura 1.10.0以降はこれに対応しています。  
>  
> NU8ではV7トランザクションと耐量子公開型支払い（Bonsai署名）が追加されます。すでにSaplingにある資金は引き続き移動できますが、新たな価値をSaplingプールに入れることはできません。  
>  
> **データベース（Zebra）：** Zebra 8.0.0では、初回起動時に状態データベースがフォーマットv29からv30に移行します（再同期は不要です）。この移行は一方向で、以前のリリースではv30を読み取れません。アップグレード前に`state/v29`をバックアップしてください（キャッシュディレクトリの外に保存してください）。Zebra 6.xから直接アップグレードするには、完全な再同期が必要です。  
>  
> 現在のバージョンと、今後予定されているサポート終了の期限については、上記のリリースページを確認してください。

## 基本説明

フルノードとは、暗号通貨のブロックチェーン全体のコピーを実行するソフトウェアで、プロトコルの機能を利用できるようにします。

ジェネシス以来発生したすべてのトランザクションの完全な記録を保持するため、ブロックチェーンに追加される新しいトランザクションとブロックの有効性を検証できます。

## ノードの実装

### Zebra

Zebraは、Zcash Foundationが開発したZcashプロトコルの独立した本番環境対応フルノード実装で、Rustで書かれています。zcashdは廃止されたため、新しい導入にはZebra（`zebrad`）が推奨フルノードです。

Zebraはブロックとトランザクションを検証し、ピアツーピアネットワークに参加し、アプリケーション向けのRPCインターフェースを提供します。ウォレットは別のコンポーネントです。[Zallet](https://github.com/zcash/zallet)はZebraノードに接続して動作し、キーと残高を管理します。これは、ノードとウォレットを1つのプロセスにまとめていたzcashdに代わるものです。

シールド型ライトウォレットにサービスを提供するには、ノードをインデクサーと併せて実行します。インデクサーには、実績のある[lightwalletd](https://github.com/zcash/lightwalletd)、または新しい[Zaino](/zcash-tech/zaino)を使用できます。

[GitHub](https://github.com/ZcashFoundation/zebra/)  
[Zebraブック](https://zebra.zfnd.org)  
[Zebraフルノード](/zcash-tech/zebra-full-node) — インストール手順、設定、ハードウェア要件

### Zakura

Zakuraは、Zebraからフォークし、Valar GroupがProject Tachyonと共同開発している、コンセンサス互換の2つ目のフルノードです。同じプロトコルルールに従い、同期の高速化、ブロックのプルーニング、zcashdRPC互換レイヤーを追加しています。[Zakuraノード](/zcash-tech/zakura-node)を参照してください。

### zcashd（廃止）

> **注記：** zcashdは廃止されました。Electric Coin Company [が廃止を発表し](https://z.cash/support/zcashd-deprecation/)、自動サポート終了時の停止は2026年7月18日、ブロック高3417100で発生しました。変更されていないzcashd 6.20.0ノードはすべてそのブロック高でシャットダウンし、再起動を拒否します。このソフトウェアはNU6.3に対応していません。Zebraを使用してください。zcashd `wallet.dat`をお持ちの場合は、[移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)に従ってください。

zcashdはZcash向けの最初のフルノード実装で、Electric Coin Companyが開発・保守していました。メインネットではもう使用できません。

[zcashdブック](https://zcash.github.io/zcash/)（過去の資料）  
[RPCドキュメント](https://zcash.github.io/rpc/)（過去の資料）

## 実用面での影響

### ネットワーク

フルノードを運用すると、分散化を支えることでZcashネットワークの強化に貢献できます。これにより、敵対的な主体による支配を防ぎ、ネットワークが一部の障害に対しても耐性を保てます。

DNSシーダーは、信頼できる他のノードの一覧を公開します。Zcash Foundationのシーダーは、CoreDNSベースのdnsseederに代わる、Rustで書かれたDNSシーダー[Zeeder](https://github.com/ZcashFoundation/zeeder)を実行しています。そのイメージは`zfnd/zeeder`として公開されており、旧`zfnd/dnsseeder`名は廃止予定です。

### ネットワーク統計

Zcashネットワークデータを利用できるプラットフォームの例：

- [ZecHubダッシュボード](https://zechub.wiki/dashboard)
- [ZecHubチェーン統計](https://zechub.wiki/chain-stats)
- [ZEC Stats](https://zecstats.com/)
- [Coin Metricsネットワークデータ](https://docs.coinmetrics.io/network-data/network-data-overview)

テストの実行、改善案の提案、またはメトリクスの提供によって貢献することもできます。

### マイニング

マイナーが`getblocktemplate`や`getmininginfo`など、マイニング関連のRPCを利用するにはフルノードが必要です。

[マイニングガイド](https://zcash.readthedocs.io/en/latest/rtd_pages/zcash_mining_guide.html)を読むか、[Zcashマイナー](https://forum.zcashcommunity.com/c/mining/13)フォーラムのセクションに参加してください。

### プライバシー

フルノードを運用すると、Zcashネットワーク上のすべてのトランザクションとブロックを独立して検証でき、サードパーティサービスに伴う一部のプライバシーリスクを回避できます。

[Tor](https://zcash.github.io/zcash/user/tor.html)経由でネットワークに接続すると、他のユーザーがあなたのノードの`.onion`アドレスに接続できます。

## よくある間違い

- 古い手順でzcashdをビルドし、ノードが動作すると思い込むこと。これらのバイナリは廃止時のブロック高で停止します。
- ノードを実行すれば、モバイルウォレットもそのノードを使うと思い込むこと。ライトウォレットは、接続先を自分のノードに変更するまで、設定済みのサーバーと通信し続けます。[ライトウォレットノード](/zcash-tech/lightwallet-nodes)を参照してください。
- `zebrad`だけを実行し、ライトウォレットが接続できると思い込むこと。ノードのそばでlightwalletdまたは[Zaino](/zcash-tech/zaino)のいずれかのインデクサーを実行する必要があります。
- ノードでウォレットRPCを探すこと。キーと残高はZalletに移りました。

## 関連ガイド

**セットアップと各種構成**
- [Zebraフルノード](/zcash-tech/zebra-full-node) — 推奨ノードのインストール、設定、実行
- [Raspberry Pi 4でフルノードを実行する（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [強化版Zebraフルノード](/guides/hardened-zebrad) — systemdサンドボックス化
- [Z3スタック](/zcash-tech/z3-stack) — パッケージ化されたZebra + Zallet（+ 任意のZaino）
- [NixOSでZcashサービスを実行する](/guides/zcash-nixos)
- [Zakuraノード](/zcash-tech/zakura-node)

**移行と運用**
- [移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [実践ガイド：ZcashノードRPCとブロックチェーンのインデックス作成](/guides/zcash-node-rpc-and-indexing)
- [Zcash Stack](/guides/zcash-stack) — Kubernetes / Docker Composeによるデプロイ

**関連コンポーネント**
- [ライトウォレットノード](/zcash-tech/lightwallet-nodes)
- [Zaino](/zcash-tech/zaino)
- [Zinder](/zcash-tech/zinder)
- [Zallet](/zcash-tech/zallet)
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing)
- [Zcashマイニングガイド](/using-zcash/zcash-mining-guide)

## さらに学ぶ

- [サポートドキュメント](https://zcash.readthedocs.io/en/latest/)
- [Discordサーバー](https://discord.gg/zcash)
- [X](https://x.com/ZecHub)
