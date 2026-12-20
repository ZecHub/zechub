<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zallet

ZalletはRustで書かれたフルノードZcashウォレットです。以前`zcashd`に組み込まれていたウォレットの後継です。`zcashd`が2026年7月18日にブロック高3417100でサポート終了となった後、コンセンサスとウォレットの役割は分離されました。**Zebra**または**Zakura**がチェーンを検証し、**Zallet**が鍵を保持してノートをスキャンし、ウォレットのJSON-RPCを提供します。

Zalletは現在**ベータ版**です。十分なレビューは完了していません。破壊的変更により、ウォレットを削除して再作成する必要が生じる場合があります。[The Zallet Book](https://zcash.github.io/zallet/)のセキュリティに関する警告を読まずに、多額のZECを保管する本番環境用のカストディとして扱わないでください。

---

## 要約

- Zalletは**フルノードRPCウォレット**であり、モバイルのライトウォレットでもコンセンサスノードでもありません。
- `zcashd`のウォレット部分を置き換えます。ノード部分は[Zebra](/zcash-tech/zebra-full-node)または[Zakura](/zcash-tech/zakura-node)です。
- **Rust**で書かれており、MIT / Apache-2.0のデュアルライセンスです。[zcash/zallet](https://github.com/zcash/zallet)で保守されています。
- 最新の公開リリース：**v0.1.0-beta.4**（2026年11月2日）。[NU7](NU7.md)を引き継いでおり、`zebrad` **7.0.0以降**が必要です。
- チェーンデータは1つのバックエンド、**zebra**経由で読み取ります。`zebrad`の状態ディレクトリに対する`ReadStateService`は同じホスト上で実行し、ZebraのJSON-RPCも使用します。Zainoバックエンドはv0.1.0-beta.4で削除されました。
- **zcashd互換のJSON-RPC**サブセットを提供します。一部のメソッドは変更され、一部は意図的に省略されています。
- 鍵データは常に**age**で暗号化されます。トランザクション履歴、アドレス、ビューイングキーは`wallet.db`内に平文で保存されます。
- 署名済みアーカイブ1つに2つのバイナリが含まれます。`zallet`（ランチャー）と`zallet-zebra`です。ウォレットの同期に使えるのは**Linuxのみ**です。macOSやWindowsではチェーンバックエンドはまだ実行できません。
- `zallet backup`（beta.4で追加）は、実行中または停止中のウォレットの一貫性のあるスナップショットを作成します。
- 公式ドキュメント：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zalletが存在する理由

`zcashd`は、Bitcoin Core派生のコンセンサスノードとウォレットを1つのプロセスに同梱していました。その設計は廃止されました。

| 役割 | 旧スタック | 現在のスタック |
|------|-----------|---------------|
| コンセンサス / P2P | `zcashd` | Zebra (`zebrad`) または Zakura |
| ウォレット / 鍵 / 残高 | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| ライトクライアント用インデクサー | `lightwalletd` | Zaino または `lightwalletd` |

ウォレットをノードから分離すると、次のことが可能になります。

- 鍵を移動せずにノードソフトウェアを切り替えられます（ZebraとZakura）。
- ウォレットのスキャンと支出権限を、個別にセキュリティを強化できるプロセスに置けます。
- RPCの仕様を`zcashd`の制約に固定せず、ZIPの32アカウント、ユニファイドアドレス、PCZTへと進化させられます。

Zalletは、以前`zcashd`をホットウォレット、取引所のバックエンド、フォーセット、またはマイニング報酬の支払い用ウォレットとして運用していた事業者向けのウォレットです。

---

## ステータス

Zalletは**ベータ版**です。[Zcash Community Forumのウォレットトラッカー](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557)では、Zallet v0.1.0-beta.2（2026年7月28日）がIronwood対応として掲載されています。そのトラッカーにもZallet Bookにも、NU7についての記載はありません。

実際には、次のことを意味します。

- どのベータ版でも破壊的変更が入る可能性があります。データディレクトリを削除して、最初からやり直す必要が生じる場合があります。
- `zcashd`ウォレットRPCのすべてが移植されているわけではありません。
- 移植済みメソッドの一部は、`zcashd`とは動作が異なります。統合する場合は[altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)を確認してください。
- クレートは開発中であり、十分なレビューは完了していません。
- Zalletは**Rustライブラリではありません**。ライブラリとして依存した場合の保証はありません。

フィードバックは[GitHub issues](https://github.com/zcash/zallet/issues/new)、または[Zcash R&D Discord](https://discord.gg/xpzPR53xtU)の`#wallet-dev`チャンネルにお寄せください。

意図したRPCの範囲が整った後、安定版へ移行する予定です。その際、呼び出し側には、文書化された意味の違いを含め、Zalletのメソッドへの移行が求められます。

---

## アーキテクチャ

ZalletはCargoワークスペースに分割されており、各チェーンバックエンドが独自の依存関係グラフを管理できます。v0.1.0-beta.4以降、同梱されるのはzebraバックエンドのみです。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

どちらのバイナリも同じ`wallet.db`を開きます。v0.1.0-beta.3までは`zallet-zaino`バックエンドもありました。`zallet.toml`に`backend = "zaino"`と書かれている場合は、`backend = "zebra"`に変更してください。ウォレットデータベースの移行は不要です。データディレクトリ内の古い`zaino`フォルダは削除できます。

zebraバックエンドは`zebrad`の状態データベースを直接読み取るため、`indexer`機能を有効にしてビルドした`zebrad`が必要です。また、その状態ディレクトリは**同じホスト上**になければなりません。あるコンテナのZalletがネットワーク越しに別のコンテナの`zebrad`と通信する構成は、ネットワーク専用バックエンドが実装されるまでサポートされません（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

一般的なデプロイ構成：

```
zebrad  (or Zakura)
   │  JSON-RPC / ReadStateService
   ▼
Zallet  (zallet-zebra)
   │  JSON-RPC on 127.0.0.1
   ▼
Your application, exchange, faucet, or operator scripts
```

Zalletは**フルノードウォレット**であり、ローカルで検証を行うノードを必要とします。ライトクライアントではありません。ライトウォレットやコンパクトブロックサーバーについては、[Zaino](/zcash-tech/zaino)および[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください。

Zcash Foundationの[Z3](https://github.com/ZcashFoundation/z3)のComposeスタックは、ZebraとZalletを一緒に実行し、外部のライトクライアント向けにZainoを単独で追加することもできます。固定されたイメージはNU7とZallet beta.4より前のものです。使用する前に[Z3 Stack](Z3_Stack.md)を確認してください。

---

## アカウント、アドレス、鍵

Zalletは`zcashd`の暗黙の単一アカウントではなく、ZIPの32アカウントを基盤に構築されています。

- ウォレットには**複数のBIP 39ニーモニック**を保持できます。各ニーモニックは独立した支出ルートであり、**シードフィンガープリント**（`zip32seedfp1…`）で識別されます。
- **アカウント**は、ZIPの32アカウントインデックスを使ってシードから導出されます。1つのZalletインスタンス内では、ローカルの**UUID**も割り当てられます。アカウントの移植可能な識別子は`(seedfp, account index)`です。
- アドレスは`z_getaddressforaccount`で生成される**ZIP 316ユニファイドアドレス**です。1つのアカウントで複数の多様化アドレスを利用でき、シールドされた受信者はオンチェーンで関連付けられません。
- インポートした支出鍵（`z_importkey`）と閲覧専用アドレス（`z_importaddress`）は、ニーモニックに紐付かないUUIDアカウントになります。
- ビューイングキーはエクスポートおよびインポートできます（`z_exportviewingkey`、`z_importviewingkey`）。ユニファイドフルビューイングキーとインカミングビューイングキーも対象です。

`getnewaddress`は実装されていません。`z_getnewaccount`と`z_getaddressforaccount`を使用してください。

`keystore.require_backup`が有効な場合（`zcashd`の`walletrequirebackup`を移行した設定です）、バックアップが確認されていないニーモニックから新しい支出権限を導出することをZalletが拒否します。

---

## 暗号化とバックアップ

鍵データは**常に**暗号化されます。暗号化しないモードはなく、`encryptwallet`RPCもありません。その`zcashd`メソッドは完全にはサポートされていませんでした。

- セットアップ時に**age**アイデンティティが作成されます。デフォルトのパスは`{datadir}/encryption-identity.txt`です。
- ニーモニックとインポートした支出鍵は、`wallet.db`にage暗号文として保存されます。
- データベースの残りの部分は**暗号化されません**。ファイルを入手した人は、履歴、アドレス、ビューイングキーを読み取れます。
- アイデンティティはパスフレーズで保護できます（`generate-encryption-identity -p`）。`walletpassphrase`RPCでロックを解除し、`walletlock`でロックします。
- アイデンティティファイルまたはそのパスフレーズを失うと、支出鍵を復元できません。アイデンティティ、すべてのニーモニック、そして保管している`wallet.db`のコピー（別途暗号化したもの）をバックアップしてください。

Zalletの実行中に`wallet.db`を手作業でコピーしても、安全なバックアップにはなりません。SQLiteのデータが破損する可能性があります。v0.1.0-beta.4以降は、[`backup`コマンド](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)を使用してください。

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

実行中または停止中のウォレットから、トランザクション整合性を保ち、整合性を検証したスナップショットを作成します。ディレクトリを指定するとファイル名は`zallet-wallet-backup-<UTC time>.db`になり、既存のファイルを上書きすることはありません。ウォレットへの書き込みが絶えず続き（たとえば初回同期中）、コピーが何度もやり直しになる場合は、10分後にエラーを明示して終了します。その場合は後で再試行するか、先にウォレットを停止してください。バックアップにageアイデンティティファイルは含まれません。アイデンティティファイルは一度バックアップし、データベースのバックアップとは別の場所に保管してください。両方を持つ人は鍵を復号できます。

---

## JSON-RPC

ZalletはHTTP Basic認証で`zcashd`ウォレットRPCのサブセットを実装します。バインド先はループバックにしてください。リモート利用には暗号化トンネルを使用してください。`rpc.allow_insecure_remote_bind`は存在しますが、安全ではありません。

`zcashd`との主な違い：

- `getwalletinfo`の残高フィールドは空です。`z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`を使用してください。
- 手数料は**ZIP 317**に準拠します。`settxfee`はありません。
- 支出の構築は**PCZT**（Partially Created Zcash Transactions、ZIP 374）へ移行中です。PCZTRPCはベータ系列で追加されました。
- ウォレットの同期中または再編成からの復旧中は、グローバルな**同期ロック**により残高と支出のRPCがブロックされます（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

意図的に省略されているメソッドには、`createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet`、`encryptwallet`があります。代替手段は[Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)に記載されています。

---

## 要件と既知の問題

[ZebraのZallet](https://zebra.zfnd.org/user/zallet.html)に関するブックのページより：

- **バージョンを合わせてください。** Zallet 0.1.0-beta.3は、Zebra 6.xが書き込むデータベース形式28を読み取ります。Zebra 7.0.0は形式29を書き込むため、beta.3の`zebra`バックエンドはその状態を読み取れません（Zebraのアップグレードガイドによると、`zaino`バックエンドには影響しません）。NU7にはZebra 7.0.0以降が必要です。どちらかをアップグレードする前に、Zalletのリリースノートで対応するZebraのバージョンを確認してください。
- **同じマシンで実行してください。** Zalletはzebradのキャッシュディレクトリを直接読み取るため、zebradと同じマシンで実行する必要があります。リモートバックエンドは提案段階にすぎません（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **インデクサーのビルド。** zebradは`indexer`機能を有効にしてビルドする必要があります。リリースバイナリと公開済みのDockerイメージには、この機能が含まれていません。有効にしなくてもZalletは起動しますが、支出トランザクションのインデックスは空のままです。
- **インデクサーを外部に公開しないでください。** インデクサーのgRPCサービスには認証がありません。ループバックにバインドしてください（ブックでは127.0.0.1:8230を使用し、JSON-RPCは127.0.0.1:8232で待ち受けます）。
- **バックエンド。** ブックによると、beta.3の次のリリースから、ZebraはZalletの唯一のチェーンバックエンドです。以下で説明するZainoバックエンドはbeta.3以前に適用されます。

---

## はじめに

公式のインストール方法（Debianパッケージ、Docker、リリースバイナリ）は[installation guide](https://zcash.github.io/zallet/guide/installation/index.html)に記載されています。リリースアーカイブの名前は`zallet-v<version>-linux-<amd64|arm64>.tar.gz`で、`zallet`と`zallet-zebra`が含まれます。Dockerイメージは`zodlinc/zallet`として公開されています。

新しいウォレットを作成する最小限の手順：

```bash
# data directory; default is $HOME/.zallet
zallet -d /path/to/zallet/datadir example-config > /path/to/zallet/datadir/zallet.toml
# edit zallet.toml: network, indexer.validator_address, [indexer.read_state_service], rpc.bind

zallet -d /path/to/zallet/datadir generate-encryption-identity
zallet -d /path/to/zallet/datadir init-wallet-encryption
zallet -d /path/to/zallet/datadir generate-mnemonic
zallet -d /path/to/zallet/datadir confirm-backup
zallet -d /path/to/zallet/datadir start
```

`[indexer]`に`validator_address`を指定して、ローカルの`zebrad` JSON-RPCエンドポイントを設定してください。この指定は必須で、localhostはデフォルト値ではありません。zebraバックエンドには`[indexer.read_state_service]`と`indexer`機能を有効にしてビルドした`zebrad` 7.0.0以降も必要です。その状態ディレクトリは同じホスト上になければならず、Zalletがチェーンの状態を直接読み取れるようにします。`indexer.db_path`で設定されていたのは、削除済みのZainoバックエンドのみです。現在は警告を出して無視されます。

再現可能なイメージは[StageX](https://codeberg.org/stagex/stagex/)でビルドできます（Docker 25以降、containerdイメージストア、GNU Makeが必要です）。

---

## zcashdからの移行

残高を確認し、復元テストが完了するまで、古い`zcashd`のデータディレクトリを保持してください。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`は`zcashd-import`機能を有効にしたビルドでのみ利用できます。`wallet.dat`を読み取るには、`zcashd`が使用していたバージョンである**Berkeley DB 6.2**の`db_dump`が必要です。

運用担当者向けの手順：[Migration Guide: zcashdからZebrad/Zalletへ](/guides/migration-guide-zcashd-to-zebrad-zallet)。

---

## Zalletと他のソフトウェアの関係

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 概要 | フルノードRPCウォレット | シールド優先のウォレットサーバー | エンドユーザー向けウォレット | コンセンサスノード | インデクサー / lightwalletdの代替 |
| 置き換えるもの | `zcashd`ウォレット | そのまま置き換えられる`zcashd`クローンではない | モバイル / デスクトップアプリ | `zcashd`ノード | `lightwalletd` |
| ローカルノードが必要か | はい | はい（デフォルトはZebra） | いいえ（ライトクライアント） | それ自体がノードです | はい |
| zcashdRPC互換性 | 互換性を保つ経路として設計 | 選択された一部のみ | 該当なし | 部分対応 / Zakura互換モード | 異なるAPI |
| カストディモデル | 運用者が`wallet.db`で鍵を保持 | シードから復元可能なサーバー | ユーザーデバイス上の鍵 | ウォレットなし | 鍵なし |

Zalletと**zecd**は、どちらもZebraの前段に配置できます。`wallet.dat`からの移行経路と`z_*`ウォレットの機能が必要な場合は、Zalletを選んでください。`zcashd`クローンではない、シールド優先のサーバーを求める場合は、zecdを選んでください。

同じ名前を使った別の消費者向け製品が[zallet.io](https://www.zallet.io/)にあります。そのアプリはこのプロジェクトとは別のものです。

---

## 関連ページ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra、Zakura、および廃止された`zcashd`ノード
- [Zebra Full Node](/zcash-tech/zebra-full-node) — ノードZalletがデフォルトで読み取るバックエンド
- [Zakura Node](/zcash-tech/zakura-node) — 代替の検証ノード
- [Zaino](/zcash-tech/zaino) — インデクサーおよびライトクライアント用サーバー（beta.4以降、Zalletバックエンドではありません）
- [Z3 Stack](Z3_Stack.md) — ZebraとZalletのComposeスタック
- [zecd](/zcash-tech/zecd) — librustzcash上で動作する別のウォレットサーバー設計
- [ZcashWallet Syncing](/zcash-tech/zcash-wallet-syncing) — シールドされたウォレットがチェーンをスキャンする仕組み
- [Viewing Keys](/zcash-tech/viewing-keys)

## リソース

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [リリース](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4変更履歴](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPCの動作変更](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Piガイド（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zallet Composeスタック）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
