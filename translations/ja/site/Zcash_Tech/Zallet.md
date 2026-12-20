<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zallet

ZalletはRustで書かれたフルノードのZcashウォレットです。以前`zcashd`に組み込まれていたウォレットの後継です。`zcashd`が2026年7月18日、ブロック高3417100でサポート終了に伴い停止した後、コンセンサスとウォレットの役割は分割されました。**Zebra**または**Zakura**がチェーンを検証し、**Zallet**が鍵を保持し、ノートをスキャンして、ウォレットのJSON-RPCを公開します。

Zalletは現在**ベータ版**です。十分なレビューは完了していません。破壊的変更により、ウォレットを削除して再作成する必要が生じる場合があります。[The Zallet Book](https://zcash.github.io/zallet/)のセキュリティに関する警告を読まずに、多額のZECを預ける本番用カストディとして扱わないでください。

---

## 要約

- Zalletは**フルノードRPCウォレット**です。モバイル向けライトウォレットでも、コンセンサスノードでもありません。
- `zcashd`のウォレット部分を置き換えます。ノード部分は[Zebra](/zcash-tech/zebra-full-node)または[Zakura](/zcash-tech/zakura-node)です。
- **Rust**で書かれており、MIT / Apache-2.0のデュアルライセンスです。[zcash/zallet](https://github.com/zcash/zallet)で保守されています。
- 最新の公開リリース：**v0.1.0-beta.4**（2026年11月2日）。[NU7](NU7.md)に対応し、`zebrad` **7.0.0以降**が必要です。
- チェーンデータは1つのバックエンド、**zebra**を通じて読み取ります。`zebrad`の状態ディレクトリに対して`ReadStateService`を同じホスト上で実行し、さらにZebraのJSON-RPCを使用します。Zainoバックエンドはv0.1.0-beta.4で削除されました。
- **zcashd互換のJSON-RPC**の一部を提供します。一部のメソッドは変更され、一部は意図的に省かれています。
- 鍵の素材は常に**age**で暗号化されます。トランザクション履歴、アドレス、ビューイングキーは`wallet.db`に平文で保存されます。
- 署名済みアーカイブ1つに2つのバイナリが含まれます。`zallet`（ランチャー）と`zallet-zebra`です。ウォレットの同期に使えるのは**Linuxのみ**です。macOSやWindowsでは、まだチェーンバックエンドを実行できません。
- `zallet backup`（beta.4で追加）は、実行中または停止中のウォレットの整合性のあるスナップショットを取得します。
- 公式ドキュメント：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zalletが存在する理由

`zcashd`では、Bitcoin Core由来のコンセンサスノードとウォレットが1つのプロセスにまとめられていました。この設計は廃止されました。

| 役割 | 旧スタック | 現在のスタック |
|------|-----------|---------------|
| コンセンサス / P2P | `zcashd` | Zebra（`zebrad`）またはZakura |
| ウォレット / 鍵 / 残高 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| ライトクライアント用インデクサー | `lightwalletd` | Zainoまたは`lightwalletd` |

ウォレットをノードから分離することで、次のことが可能になります。

- 鍵を移動せずにノードソフトウェアを入れ替えられます（ZebraとZakura）。
- ウォレットのスキャンと支出権限を、個別にセキュリティを強化できるプロセスに置けます。
- RPCの仕様を、`zcashd`の仕様に固定するのではなく、ZIP 32アカウント、Unified Address、PCZTに向けて進化させられます。

Zalletは、以前`zcashd`をホットウォレット、取引所のバックエンド、フォーセット、またはマイニング報酬の受取ウォレットとして運用していたオペレーター向けのウォレットです。

---

## ステータス

Zalletは**ベータ版**です。[Zcash Community Forumのウォレットトラッカー](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557)では、Zallet v0.1.0-beta.2（2026年7月28日）がIronwood対応として掲載されています。このトラッカーにもZallet Bookにも、NU7への言及はありません。

実際には、次のことを意味します。

- どのベータ版でも破壊的変更が入る可能性があります。データディレクトリを削除して、最初からやり直す必要が生じる場合があります。
- `zcashd`ウォレットRPCのすべてが移植されているわけではありません。
- 移植済みのメソッドでも、仕様が`zcashd`と異なる場合があります。インテグレーションでは[altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)を確認してください。
- クレートは開発中で、十分なレビューは完了していません。
- Zalletは**Rustライブラリではありません**。ライブラリとして依存しても、何の保証もありません。

フィードバックは[GitHubのissues](https://github.com/zcash/zallet/issues/new)、または[Zcash R&D Discord](https://discord.gg/xpzPR53xtU)の`#wallet-dev`チャンネルにお寄せください。

想定するRPCの範囲がそろった後、安定版の段階に進む予定です。その際、呼び出し側には、文書化された仕様の違いを含め、Zalletのメソッドへの移行が求められます。

---

## アーキテクチャ

ZalletはCargoワークスペースを分けており、各チェーンバックエンドがそれぞれ独自の依存関係グラフを追跡できます。v0.1.0-beta.4以降、同梱されるのはzebraバックエンドのみです。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

どちらのバイナリも同じ`wallet.db`を開きます。v0.1.0-beta.3までは`zallet-zaino`バックエンドもありました。`zallet.toml`に`backend = "zaino"`と記載されている場合は、`backend = "zebra"`に変更してください。ウォレットデータベースの移行は不要で、データディレクトリ内の古い`zaino`フォルダーは削除できます。

zebraバックエンドは`zebrad`の状態データベースを直接読み取るため、`indexer`機能を有効にしてビルドした`zebrad`と、その状態ディレクトリが**同じホスト上**に必要です。別々のコンテナで動作するZalletと`zebrad`をネットワーク越しに接続する構成は、ネットワーク専用バックエンドが追加されるまでサポートされません（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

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

Zalletは**フルノードウォレット**で、ローカルの検証ノードを必要とします。ライトクライアントではありません。ライトウォレットやコンパクトブロックサーバーについては、[Zaino](/zcash-tech/zaino)および[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください。

Zcash Foundationの[Z3](https://github.com/ZcashFoundation/z3) ComposeスタックはZebraとZalletを一緒に実行し、外部のライトクライアント向けにZainoを単独で実行する構成も選べます。同スタックで固定されているイメージはNU7とZallet beta.4より前のものです。利用する前に[Z3 Stack](Z3_Stack.md)を確認してください。

---

## アカウント、アドレス、鍵

Zalletは、`zcashd`の単一の暗黙的アカウントではなく、ZIP 32アカウントを中心に設計されています。

- 1つのウォレットに**複数のBIP 39ニーモニック**を保持できます。それぞれのニーモニックは独立した支出ルートで、**シードフィンガープリント**（`zip32seedfp1…`）によって識別されます。
- **アカウント**は、ZIP 32のアカウントインデックスを使ってシードから導出されます。同じZalletのインスタンス内では、ローカルな**UUID**も割り当てられます。アカウントのポータブルな識別子は`(seedfp, account index)`です。
- アドレスは`z_getaddressforaccount`を使って生成される**ZIP 316 Unified Address**です。1つのアカウントで多くの多様化アドレスを持てます。シールドされた受信者同士はオンチェーンで関連付けられません。
- インポートした支出鍵（`z_importkey`）と監視専用アドレス（`z_importaddress`）は、どのニーモニックにも紐付かないUUIDアカウントになります。
- ビューイングキーはエクスポートおよびインポートできます（`z_exportviewingkey`、`z_importviewingkey`）。統合フルビューイングキーとインカミングビューイングキーも対象です。

`getnewaddress`は実装されていません。`z_getnewaccount`と`z_getaddressforaccount`を使ってください。

`keystore.require_backup`が有効な場合（`zcashd`の`walletrequirebackup`を移行した設定です）、Zalletは、バックアップの確認が済んでいないニーモニックから新たな支出権限を導出しません。

---

## 暗号化とバックアップ

鍵の素材は**常に**暗号化されます。暗号化しないモードはなく、`zcashd`メソッドが完全にはサポートされたことのない`encryptwallet`RPCもありません。

- セットアップ時にage IDが作成されます。既定のパスは`{datadir}/encryption-identity.txt`です。
- ニーモニックとインポートした支出鍵は、`wallet.db`にage暗号文として保存されます。
- データベースの残りの部分は**暗号化されません**。ファイルを入手されると、履歴、アドレス、ビューイングキーを読み取られる可能性があります。
- IDはパスフレーズで保護できます（`generate-encryption-identity -p`）。`walletpassphrase`RPCでロックを解除し、`walletlock`でロックします。
- IDファイルまたはそのパスフレーズを失うと、支出鍵を復元できません。ID、各ニーモニック、および手元に保管している`wallet.db`のコピー（別途暗号化してください）をバックアップしてください。

Zalletの実行中に`wallet.db`を手動でコピーする方法は、安全なバックアップではありません。SQLiteのデータが破損するおそれがあります。v0.1.0-beta.4以降は、[`backup`コマンド](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)を使ってください。

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

このコマンドは、実行中または停止中のウォレットについて、トランザクション整合性を保ち、整合性を検証したスナップショットを書き出します。ディレクトリを指定すると、ファイル名は`zallet-wallet-backup-<UTC time>.db`になります。既存のファイルを上書きすることはありません。初回同期中などウォレットへの書き込みが続き、コピーの再試行が繰り返される場合は、10分後にエラーを明示して処理を中断します。その場合は後で再試行するか、先にウォレットを停止してください。バックアップにはage IDファイルは含まれません。IDファイルもバックアップし、データベースのバックアップとは別の場所に保管してください。両方を持つ人は鍵を復号できます。

---

## JSON-RPC

Zalletは、`zcashd`ウォレットRPCの一部をHTTPとBasic認証で実装しています。待受先はループバックアドレスにしてください。リモートから利用する場合は、暗号化トンネルを経由してください。`rpc.allow_insecure_remote_bind`も存在しますが、安全ではありません。

`zcashd`との主な違い：

- `getwalletinfo`の残高フィールドは空です。`z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`を使ってください。
- 手数料は**ZIP 317**に従います。`settxfee`はありません。
- 支出の構築は**PCZT**（Partially Created Zcash Transactions、ZIP 374）へ移行中です。ベータ版ではPCZTRPCが追加されました。
- ウォレットの同期中、または再編成からの復旧中は、グローバルな**同期ロック**が残高RPCと支出RPCをブロックします（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

意図的に省かれているメソッドには、`createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet`、`encryptwallet`があります。代替手段は[The Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)に記載されています。

---

## 要件と既知の問題

[ZebraのZallet](https://zebra.zfnd.org/user/zallet.html)に関するブックのページより：

- **バージョンを合わせてください。** Zallet 0.1.0-beta.3はデータベース形式28を読み取ります。この形式はZebra 6.xが書き込みます。Zebra 7.0.0は形式29を書き込むため、beta.3の`zebra`バックエンドはその状態データを読み取れません（Zebraのアップグレードガイドによると、`zaino`バックエンドには影響しません）。NU7にはZebra 7.0.0以降が必要です。どちらかをアップグレードする前に、Zalletのリリースノートで対応するZebraのバージョンを確認してください。
- **同じマシンを使ってください。** Zalletはzebradのキャッシュディレクトリを直接読み取るため、zebradと同じマシンで実行する必要があります。リモートバックエンドは提案段階です（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **インデクサーをビルドしてください。** zebradは`indexer`機能を有効にしてビルドする必要があります。リリースバイナリと公開されているDockerイメージには、この機能が含まれていません。有効でない場合、Zalletは起動しますが、支出トランザクションのインデックスが空のまま読み取られます。
- **インデクサーを非公開にしてください。** インデクサーのgRPCサービスには認証機能がありません。待受先はループバックアドレスにしてください（ブックでは127.0.0.1:8230を使い、JSON-RPCは127.0.0.1:8232で待ち受けます）。
- **バックエンド。** ブックによると、beta.3の次のリリース以降、ZebraではZalletが唯一のチェーンバックエンドです。以下で説明するZainoバックエンドはbeta.3以前に適用されます。

---

## はじめに

公式のインストール方法（Debianパッケージ、Docker、リリースバイナリ）は、[installation guide](https://zcash.github.io/zallet/guide/installation/index.html)に記載されています。リリースアーカイブの名前は`zallet-v<version>-linux-<amd64|arm64>.tar.gz`で、`zallet`と`zallet-zebra`が含まれます。Dockerイメージは`zodlinc/zallet`として公開されています。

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

`validator_address`を使って、`[indexer]`をローカルの`zebrad` JSON-RPCエンドポイントに接続してください。この指定は必須で、localhostは既定値ではありません。zebraバックエンドには`[indexer.read_state_service]`と、`indexer`機能を有効にしてビルドした`zebrad` 7.0.0以降が必要です。その状態ディレクトリを同じホストに置くことで、Zalletがチェーンの状態を直接読み取れるようになります。`indexer.db_path`では削除済みのZainoバックエンドのみが設定されていました。現在は警告とともに無視されます。

再現可能なイメージは、Docker 25以降、containerdイメージストア、GNU Makeを使い、[StageX](https://codeberg.org/stagex/stagex/)でビルドできます。

---

## zcashdからの移行

残高を確認し、復元テストを済ませるまで、古い`zcashd`のデータディレクトリはそのまま保管してください。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`は`zcashd-import`機能を有効にしたビルドでのみ利用できます。`wallet.dat`の読み取りには、`zcashd`が使用していたバージョンである**Berkeley DB 6.2**の`db_dump`が必要です。

オペレーター向けの手順：[Migration Guide: zcashdからZebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ。

---

## Zalletと他のソフトウェアとの関係

| | Zallet | zecd | ZODL（Zashi） / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 概要 | フルノードRPCウォレット | シールド優先のウォレットサーバー | エンドユーザー向けウォレット | コンセンサスノード | インデクサー / lightwalletdの代替 |
| 置き換えるもの | `zcashd`ウォレット | そのまま置き換えられる`zcashd`クローンではありません | モバイル / デスクトップアプリ | `zcashd`ノード | `lightwalletd` |
| ローカルノードが必要か | はい | はい（既定ではZebra） | いいえ（ライトクライアント） | それ自体がノードです | はい |
| zcashdRPCとの互換性 | 互換性を意図した経路として設計 | 選定された一部のみ | 該当なし | 部分的 / Zakura互換モード | APIが異なります |
| カストディの方式 | オペレーターが`wallet.db`に鍵を保持 | シードから復元できるサーバー | ユーザーのデバイス上の鍵 | ウォレット機能なし | 鍵なし |

Zalletと**zecd**は、どちらもZebraの前段に配置できます。`wallet.dat`からの移行経路と`z_*`ウォレットのAPIが必要な場合は、Zalletを選んでください。`zcashd`のクローンではないことが明確な、シールド優先のサーバーを使いたい場合は、zecdを選んでください。

[zallet.io](https://www.zallet.io/)には、同じ名称を使う別の一般消費者向け製品があります。このアプリは本プロジェクトとは別のものです。

---

## 関連ページ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra、Zakura、および廃止された`zcashd`ノード
- [Zebra Full Node](/zcash-tech/zebra-full-node) — Zalletが既定のバックエンドとして読み取るノード
- [Zakura Node](/zcash-tech/zakura-node) — 代替の検証ノード
- [Zaino](/zcash-tech/zaino) — インデクサーとライトクライアント向けサーバー（beta.4以降、Zalletバックエンドではありません）
- [Z3 Stack](Z3_Stack.md) — ZebraとZalletのComposeスタック
- [zecd](/zcash-tech/zecd) — librustzcash上の別のウォレットサーバー設計
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — シールドウォレットがチェーンをスキャンする仕組み
- [Viewing Keys](/zcash-tech/viewing-keys)

## 参考資料

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet の GitHub](https://github.com/zcash/zallet)
- [リリース](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 の変更履歴](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC のセマンティクス変更](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub 移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi ガイド (Zebra + Zallet)](/guides/raspberry-pi-4-full-node)
- [Z3 (Zebra + Zallet compose スタック)](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
