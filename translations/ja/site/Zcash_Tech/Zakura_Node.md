<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zakura_Node.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zakuraノード（Node）

Zakuraは、スケーラビリティを重視して構築された、Zcash向けの無料オープンソースのフルノード（full node）実装です。[Zebra](/zcash-tech/zebra-full-node)からフォークされ、**Valar Group**と**Project Tachyon**の共同開発によって生まれたZakuraは、大幅に高速な同期、ネイティブなブロック（block）プルーニング、従来の`zcashd`ツールとの互換性レイヤーを提供します。バージョン1.0.0は2026年7月15日にリリースされ、バージョン1.7.0（2026年10月22日）ではNU7のサポートが追加されました。新しいリリースは頻繁に公開されるため、最新バージョンは[Zakuraリリース](https://github.com/zakura-core/zakura/releases)で確認してください。その後もリリースは続き、1.7.0（2026年10月22日）ではメインネットでNU7が有効化され、11月には1.8シリーズが登場しました。

---

## 要約

- Zakuraは、Zcash製のフルノード（full node）で、Rustで書かれており、Zebraからフォークされ、コンセンサス（consensus）互換です。
- NU7は2026年11月6日に有効化されました。メインネットのノード（node）には、Zakura 1.7.0以降、またはZebra 7.0.0以降が必要でした。
- プロジェクト独自の数値によると、ネイティブなブロック（block）プルーニングと公開済みスナップショットにより、ディスク使用量と同期時間が削減されます。
- オプションの互換モードでは、従来のzcashd RPCインターフェースを再現します。
- 実験的なP2Pトランスポートはデフォルトで無効になっており、まだ本番環境向けに十分な堅牢化がされていません。

---

## Zakuraとは？

Zakuraは、大規模環境で本番運用できるよう、基礎から設計されたZcashフルノードです。Zebraとコンセンサス互換性を共有しているため、同じZcashプロトコルのルールに従って検証し、チェーンを追跡します。一方でZakuraは、Zcashフルノードの運用開始のハードルを下げることを目的とした、重要なエンジニアリング上の改善を導入しています。

このプロジェクトは、**Project Tachyon**（Zcashの初期の暗号技術エンジニアの1人であるSean Boweが主導）と、**Valar Group**（Dev Ojhaが主導）の共同プロジェクトです。両者は次世代のZcashプロトコルの改善に取り組んでおり、Zakuraはその作業のリファレンスノードとして機能します。

---

## 主な機能

### チェーン同期が5倍高速

Zakuraは、Zebraと比べてブロックチェーン（blockchain）の同期を約5倍高速に実行します。そのため、ノードをすばやく立ち上げたり、停止後に復旧させたりする必要がある運用者にとって、実用性が大きく向上します。

### スナップショットによる初期化

Zakuraは、初期同期にかかる時間を短縮する、事前構築済みのチェーンスナップショットを公開しています。以下はプロジェクト独自の数値です。

| Bootstrap方式 | 所要時間 |
|-----------------|------|
| アーカイブスナップショット | 約37分 |
| プルーニング済みスナップショット | **2分未満** |
| Zebra（フル同期） | 約20時間 |

プルーニング済みスナップショットは約**11 GB**で、ジェネシスから同期する場合と比べて、ノードの初期化を**680倍高速化**できます。

### ネイティブなブロックプルーニング

Zakuraは、設定可能なブロックプルーニングに対応しており、ノード運用者は保持するチェーン履歴の量を指定できます。これにより、ストレージ容量が限られたハードウェアでもフルノードを実行できます。チェーンの全履歴を必要としないバリデーター、デベロッパー（developer）、インフラプロバイダーにとって便利です。

### zcashd RPC互換モード

Zakuraには、従来の`zcashd` JSON-RPCインターフェースを再現する互換モードが含まれています。`zcashd` RPCに依存する既存のウォレット（wallet）、取引所（exchange）、各種統合機能は、コードを変更せずにZakuraへ切り替えられます。

### 実験的なP2Pトランスポートレイヤー

Zakuraには、次世代のピアツーピアトランスポートレイヤーが含まれていますが、現在は**デフォルトで無効**です。有効にすると、次の機能を目指します。

- ネットワーク全体で、最悪の場合でも500 ms未満でブロックを伝播
- トランザクションの中継をより効率化するメンプール集約

READMEでは、このレイヤーには既知のサービス拒否リスクがあり、まだ本番環境向けの堅牢化は完了していないと警告しています。バージョン1.7.0ではZakuraが所有するQUICトランスポート（`zakura-quic`）に移行し、それ以前のリリースでは従来のZcashプロトコル経由でのみ接続します。

このレイヤーは、Project Tachyonのもとで開発中の、将来のZcashネットワークレベルの改善を先行して紹介するものです。

### NU7とIronwood

Zakuraは、2026年7月28日にメインネットで有効化されたIronwood（NU6.3）と互換性があります。2026年10月22日にリリースされたバージョン1.7.0では、ブロック3,543,405でNU7がメインネット上で有効化されます。リリースノートによると、それ以前のリリースはNU7の前に意図的に停止し、以前のzcashd互換サイドカーはNU7の有効化後にチェーンの追跡を停止します。以前のリリース系列のメインネットでのサポート終了はブロック3,640,098で、2026年12月4日（UTC）頃と見込まれています。

#### 1.7.0へのアップグレード

リリースノートには、ノードの起動を妨げる可能性のある変更が記載されています。アップグレード前に確認してください。

- `[network.zakura]`内の`nat_traversal = true`と`qlog_dir`は、起動時にエラーになります。`nat_traversal`をfalseに設定するか、削除してください。
- `tracing.endpoint_addr`は削除されました。代わりに、起動前に`tracing.filter`を設定してください。
- 週、月、年単位の期間は受け付けられません。日単位以下で記述してください。
- `rpc = []`のような、設定セクションとして使われるTOML配列は受け付けられません。
- ログターゲットが`iroh`から`zakura_quic`に変わったため、トレーシングフィルターを更新してください。
- プルーニング済みデータベースでは、公開型アドレスと支払い元のインデックスが保持されなくなりました。その場合、アドレスの残高、UTXO、履歴に関するクエリは、利用できないことを示す明示的なエラーを返します。データベースのアップグレードは既存の場所で実行され、古いバイナリーではアップグレード後の状態を開けません。

出典：[Zakura v1.7.0リリースノート](https://github.com/zakura-core/zakura/releases/tag/v1.7.0)。

---

## Zakura Common：ウォレットの暗号処理を高速化

2026年8月、ZakuraチームはZakura Commonをリリースしました。これは、Zcashのウォレットやノードが利用する暗号ライブラリーを高速化したフォークのセットです。Zakuraはバージョン1.3.0で新しいスタックに切り替え、Vizor Walletはこれを統合した最初期のウォレットの1つです。

![Private Zcash payment: zk-SNARK verification 4 to 8 times faster, transaction building from over 3 seconds to under 200 ms, proof generation over 14 times faster on mobile, hashing 21 times faster, trial decryption 1.5 times faster, and open source libraries that need no protocol upgrade](/content-images/zakuracommonspeedups.webp)

Zakura独自のベンチマークによると、次のとおりです。

| 処理 | 高速化 |
|--|--|
| モバイルでのプルーフ（proof）生成 | 14倍以上（デスクトップ：5倍以上） |
| Sinsemillaハッシュ | 21倍以上 |
| zk-SNARKの検証 | 4～8倍 |
| 試行復号 | 1.5倍以上 |

ユーザーにとって最もわかりやすい変化は、待ち時間です。以前は、プライベートトランザクションの構築にウォレットで3秒以上かかることがありました。Zakura Commonを使うと、多くの場合200 ms未満で完了します。これはデバイスがトランザクションを準備する時間であり、ネットワークが承認するまでの時間ではありません。


---

## Zakuraと他のZcashノードとの関係

以下の比較は、Zakuraプロジェクトによる各ノードの説明に基づいています。

| | zcashd | Zebra | Zakura |
|--|--------|-------|--------|
| 言語 | C++（Bitcoinからフォーク） | Rust | Rust（Zebraからフォーク） |
| 状態 | 非推奨 | アクティブ | アクティブ（v1.0.0 2026年7月、v1.8.8 2026年11月） |
| 同期速度 | 基準 | 参考値 | 約5倍高速（プロジェクトによる数値） |
| ブロックプルーニング | なし | なし | あり |
| スナップショットによる初期化 | なし | なし | あり（2分未満） |
| 実験的なP2P | なし | なし | あり（オプトイン） |

---

## はじめに

ダウンロード方法、スナップショット、設定に関するドキュメントは、以下から利用できます。

- **ダウンロードとセットアップガイド：** [zakura.com/download](https://zakura.com/download/)
- **チェーンスナップショット：** [zakura.com/snapshots](https://zakura.com/snapshots/)
- **ソースコード：** [github.com/zakura-core/zakura](https://github.com/zakura-core/zakura)
- **リリースノート：** [github.com/zakura-core/zakura/releases](https://github.com/zakura-core/zakura/releases)

### ライトウォレットへのサービス提供

Zakuraはライトウォレット（light wallet）用のサーバーではありません。Zodl（旧Zashi）などのライトウォレットが使用するgRPCプロトコルである`CompactTxStreamer`を実装していないため、ウォレットは`zakurad`に直接接続できません。ライトウォレットにサービスを提供するには、その前段で次のいずれかを実行してください:

- [Zaino](/zcash-tech/zaino)（推奨）
- [lightwalletd](/zcash-tech/lightwallet-nodes)
- [Ztreamer](https://github.com/zcashlabs/ztreamer)。Zcash Labsのインデクサー兼ライトウォレットサーバーで、Zakuraノードからチェーンデータを読み取ります。ノードは同じプロセスに組み込むことも、JSON-RPC経由でリモート接続することもできます。

Zakura独自のインデクサーgRPC（`[rpc]`セクションの`indexer_listen_addr`。デフォルトでは無効）は別のインターフェースです。自分で実行する信頼済みソフトウェア向けに、ブロック、メンプール、チェーン先端のストリームを提供するもので、ライトウォレット用プロトコルではありません。平文通信はループバックでのみ許可され、それ以外のアドレスでは相互TLSが必要です（[設定リファレンス](https://github.com/zakura-core/zakura/blob/v1.8.7/crates/zakura-rpc/src/config/rpc.rs)）。

### 実行する前に

1.8のリリースノートには、運用者が見落としやすい注意点がいくつかあります。

- **リリースには有効期限があります。** すべてのZakuraリリースにはサポート終了のブロック高が設定されており、そのリリースを実行しているメインネットノードは、そのブロックで停止します。1.8.xリリースは「メインネットでのサポートはブロック3,643,309まで（2026年12月3日頃）」で、約3日前からアップグレード警告が表示されます（[v1.8.8](https://github.com/zakura-core/zakura/releases/tag/v1.8.8)）。その日付より前に最新リリースを確認してください。また、更新計画なしに古いバージョンをスクリプトやデプロイ用テンプレートで固定しないでください。
- **1.8.0以降はx86-64 CPUが必要です。** リリースバイナリーとDockerイメージはBMI2/ADX命令を使用するため、Intel Broadwell、AMD Zen以降のCPUが必要です。古いCPUでは、`zakurad`は不足している拡張機能を示すエラーを出して起動時に終了します。そのようなマシンで実行するには、`--features portable`を使ってソースからビルドしてください（[v1.8.0](https://github.com/zakura-core/zakura/releases/tag/v1.8.0)）。
- **古い生成済み設定とネイティブP2P。** `zakurad generate`は以前、`peer_memory_budget_bytes = 8589934592`（8 GiB）を書き込んでいました。1.8.3以降、この設定ではネイティブP2P接続数が約半分に制限され、4 GiB以下ではネイティブP2Pを実行するノードを起動できません。`[network.zakura] peer_memory_budget_bytes`を少なくとも15 GiBに増やすか、行を削除して新しいデフォルト値の15 GiBを使用してください（[v1.8.3](https://github.com/zakura-core/zakura/releases/tag/v1.8.3)）。
- **状態ツールは`zakurad`に移動しました。** 1.8.3以降、スタンドアロンの`zakura-prune-state`および`zakura-rollback-state`バイナリーは、Dockerを含め、同梱されなくなりました。代わりに`zakurad prune-state`と`zakurad rollback-state`を使用してください。引数は同じですが、`zakura.toml`を読み込むため、特定の状態ディレクトリを指定するには`--cache-dir`を渡してください。

---

## 関連ページ

- [Zebraフルノード](Zebra_Full_Node.md) — Zakuraがフォークした上流のZcashフルノード
- [Zainoインデクサー](Zaino.md) — Zebraバリデーターからチェーンデータを読み取る、Rustベースのインデクサー
- [フルノード](/zcash-tech/full-nodes) — Zcashのフルノードの選択肢に関する概要
- [ライトウォレットノード](Lightwallet_Nodes.md) — 軽量クライアントの代替手段

## リソース

- [Zakuraの紹介 — 発表](https://zakura.com/announcements/introducing-zakura/)
- [Zakura GitHub](https://github.com/zakura-core/zakura)
- [Zakuraウェブサイト](https://zakura.com/)
- [Zakura（X/Twitter）](https://x.com/ZakuraZcash)
- [Project Tachyon](https://electriccoin.co/blog/)
- [Zakura Commonの発表](https://zakura.com/announcements/zakura-common/)
