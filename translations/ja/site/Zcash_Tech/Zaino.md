<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zaino.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zaino インデクサー（Indexer）

## 要約

* **Zebra** はZcashチェーンを検証します。
* **Zaino** はZebraのチェーンデータをインデックス化し、クライアント向けAPIを提供します。
* **Zallet** はZ3スタックのウォレット（Wallet）コンポーネントです。デフォルトのZ3構成では、ZalletはZebraと直接通信し、単独のZainoサービスを必要としません。
* 単独のZainoサービスは、運用者がlightwalletd互換のgRPCエンドポイント、JSON-RPCプロキシ、またはライトウォレット、エクスプローラー、フォーセットなどのサービス向けインフラを必要とする場合に役立ちます。
* Zainoはバージョン0.6.0でIronwood（NU6.3）への対応を追加しました。リリースノートにNU7の記載はないため、実行前に最新リリースを確認してください。

## 基本的な説明

ZainoはZcashブロックチェーン向けのRustインデクサーです。Zebraフルノードからチェーンデータを読み取ります。Zebraにすべてのクライアント向けインデックスの管理を担わせることなく、ウォレット、エクスプローラー、フォーセット、その他のサービスに必要なデータを提供します。

### Zainoの役割

ZainoはZebraとクライアントソフトウェアの間に位置します。Zebraはコンセンサスノードです。Zcashブロックチェーンをダウンロード、検証し、その状態を追跡します。ZainoはZebraをチェーンデータの取得元として使い、クライアントアプリケーションが効率よく照会できるインデックス化されたビューを用意します。

この分離により、各コンポーネントの役割が明確になります。

| コンポーネント | 役割 |
|:--|:--|
| Zebra | フルノードとバリデーター |
| Zaino | インデクサーとクライアント向けAPIサービス |
| Zallet | ウォレットサービス |
| lightwalletd | Zainoが置き換える、または補完するよう設計された旧式のライトウォレットサーバー |

Zainoはライトクライアント、フルクライアントまたはウォレット、ブロックエクスプローラー向けの機能を提供します。確定済みチェーン、未確定のベストチェーン、およびZebraが保持するメモリプールデータにアクセスできます。

### 現在のZcash Stackにおける位置づけ

現在のZ3スタックは、Zebra、Zallet、およびオプションのZainoを中心に構成されています。

デフォルトのZ3デプロイでは、ZebraとZalletが連携して動作します。ZalletはZainoのインデクサーライブラリを組み込み、ZebraのJSON-RPCに接続するため、ローカルウォレットスタックのみを実行する運用者は、単独のZainoサービスを必要としません。[Z3スタック](/zcash-tech/z3-stack)および[Zallet](/zcash-tech/zallet)を参照してください。

運用者が外部クライアントにサービスを提供したい場合は、Zainoを追加します。Z3では、`indexer`Composeプロファイルの背後で動作し、以下を追加します。

* ライトウォレットクライアント向けのlightwalletd互換gRPCエンドポイント
* エクスプローラー、フォーセット、サービスバックエンド向けのJSON-RPCプロキシ
* Zebraのチェーン状態とは別のインデクサーデータベース

そのため、Zainoは特に、ウォレットバックエンド、公開インフラの運用者、エクスプローラー、フォーセット、およびインデックス化されたZcashチェーンデータを必要とするサービスをテストする開発者にとって重要です。

### リリース状況

Zainoチームは、[Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/t/zainod-release-announcements/55845)でリリースのお知らせを公開しています。ネットワークアップグレードに関連するものは以下のとおりです。

| バージョン | 日付 | 関連する変更 |
|---|---|---|
| 0.4.0 | 2026年6月18日 | lightwalletdとの完全な同等性を実現したとして発表された、NU6.2への対応 |
| 0.6.0 | 2026年7月13日 | Zebra 6.0.0をベースにした、完全なIronwood（NU6.3）への対応。運用者はブロック3,428,143より前にアップグレードする必要がありました |
| 0.8.0 | 2026年8月14日 | 脆弱性への緩和策を含むメモリプールのアップグレード |

どのお知らせにもNU7についての記載はありません。ネットワークアップグレード中にZainoを実行する前に、GitHubで最新リリースを確認してください。

## Zainoとlightwalletd

[lightwalletd](/zcash-tech/lightwallet-nodes)は、元祖のライトウォレットサーバーです。Zainoは、この役割を担うRustベースの後継経路です。ウォレットやサービスが一度に全面的な書き換えを行わずに移行できるよう、可能な範囲で互換性のあるAPIを提供することを目指しています。

ただし、すべてのlightwalletdデプロイがすでにZainoへ移行したという意味ではありません。運用者はZainoを現在のZebraベースのスタックの一部として扱い、何を実行するか決める前に、最新のプロジェクトドキュメント、リリース、サービスダッシュボードを確認してください。

## ビジュアル／たとえ

Zcashブロックチェーンを、台帳のページが大量に保管された巨大なアーカイブだと考えてみてください。

Zebraはアーキビストです。新しいページをすべて受け取り、そのページがルールに従っているかを確認し、正しい場所に保管します。

Zainoはアーカイブの入口にある案内カウンターです。Zebraが保管したものを読み取り、すばやく検索できる目録を作成して、来訪者の質問に素早く答えます。ライトウォレット、エクスプローラー、フォーセットは、「このブロックには何が含まれていますか？」や「メモリプールで待機しているトランザクションはどれですか？」といった質問をしに、このカウンターを訪れます。案内カウンターがページの真正性を判断することはありません。それはアーキビストの役割です。

デフォルトのZ3構成では、Zalletは同じ建物内で動作し、アーキビストのところへ直接向かいます。案内カウンターを必要としません。

### Zainoの仕組みを示す図

#### Zainoの内部アーキテクチャ

![Zaino Internal Architecture](/content-images/image-2025-01-02-190143429-3f3cc78fa5.webp)

#### Zainoの稼働サービスアーキテクチャ

![Zebra Live Service Architecture](/content-images/image-2025-01-02-190349017-892cb409ea.webp)

#### Zainoのシステムアーキテクチャ

![Zaino System Architecture](/content-images/image-2025-01-02-190448037-1e4e675ccb.webp)

## 詳細

### 運用者向けメモ

信頼できるデプロイ方法として最も簡単なのは、Z3リポジトリを利用することです。Z3には、オプションサービスとしてZainoが含まれています。

```bash
docker compose --env-file .env.<network> --profile indexer up -d
```

通常のZ3セットアップを先に実行し、メインネットまたはテストネットで依存サービスを起動する前に、Zebraの同期が完了するまで待ってください。

Zainoは、2種類のネットワークサービスを公開します。gRPCサービスはライトウォレット向けAPIです。JSON-RPCサービスは、外部レイヤーによる保護がない限り、ループバック接続または信頼できるプライベートネットワークでの利用を想定しています。認証も暗号化もされていないJSON-RPCエンドポイントを、パブリックインターネットに公開しないでください。

## よくある間違い

**Zainoをフルノードとして扱うこと。** Zainoはバリデーターではありません。Zebraがチェーンを検証し、ZainoはZebraからデータをインデックス化します。

**すべてのZ3デプロイで単独のZainoが必要だと思い込むこと。** デフォルトのZ3スタックでは、ZalletはZebraに直接接続できます。外部クライアント向けに単独のインデクサーサービスが必要な場合に、Zainoを起動してください。

**計画中の機能を、すでにデプロイ済みの機能として紹介すること。** ZainoのREADMEでは、gRPCとJSON-RPCへの対応がその対象範囲として説明されています。機能が利用可能だと説明する前に、最新のリリースノートとドキュメントを確認してください。

**JSON-RPCを不用意に公開すること。** 別のレイヤーで保護しない限り、ZainoのJSON-RPCインターフェースは、ループバック接続または信頼できるプライベートネットワークでの利用を想定しています。

## 関連ページ

- [ライトウォレットノード](/zcash-tech/lightwallet-nodes)：ライトウォレットが接続するサーバーであるlightwalletdとZaino、およびそれらの切り替え方法について説明します。
- [Zinder](/zcash-tech/zinder)：Zcash Foundationのもう1つのRustインデクサー（アルファ版）
- [Zebraフルノード](/zcash-tech/zebra-full-node)：Zainoがチェーンデータを読み取るノードです。
- [Zallet](/zcash-tech/zallet)：Z3スタックのフルノードウォレットです。
- [Z3スタック](/zcash-tech/z3-stack)：Zebra、Zallet、およびオプションのZainoインデクサーをまとめてパッケージ化しています。
- [インデクサーのベンチマーク：ZainoとZtreamer](/zcash-tech/indexer-benchmark-zaino-vs-ztreamer)：2つのライトウォレットインデクサーを再現可能な方法で比較します。
- [フルノード](/zcash-tech/full-nodes)：Zcashのフルノードソフトウェアの概要です。
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing)：シールドされたウォレットにそもそも同期プロセスが必要な理由を説明します。

### リソース

* [Zaino GitHubリポジトリ](https://github.com/zingolabs/zaino)
* [Zainoリリース](https://github.com/zingolabs/zaino/releases)
* [Zaino生成されたドキュメント](https://zingolabs.github.io/zaino/)
* [Z3デプロイリポジトリ](https://github.com/ZcashFoundation/z3)
* [Zebraドキュメント](https://zebra.zfnd.org/)
* [Zaino助成金とプロジェクトに関する議論](https://forum.zcashcommunity.com/t/zingo-labs-accelerates-zcashd-deprecation-with-zaino/48545)

**最終更新日：** 2026年11月
