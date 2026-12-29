<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zallet

ZalletはZcashウォレットで、Rustで書かれています。以前は`zcashd`に組み込まれていたウォレットの後継です。`zcashd`が2026年7月18日にブロック高3417100でサポート終了に達した後、コンセンサスとウォレットの役割は分離されました。チェーンの検証は**Zebra**または**Zakura**が行い、**Zallet**が鍵を保持し、ノートをスキャンして、ウォレットのJSON-RPCを提供します。

Zalletは現在**ベータ**版です。まだ十分なレビューを受けていません。破壊的変更により、ウォレットを削除して再作成する必要が生じる場合があります。[The Zallet Book](https://zcash.github.io/zallet/)のセキュリティ警告を読まずに、多額のZECを預ける本番用カストディとして扱わないでください。

---

## TL;DR

- Zalletは**フルノードRPCウォレット**であり、モバイルのライトウォレットでもコンセンサスノードでもありません。
- `zcashd`のウォレット部分を置き換えます。ノード部分は[Zebra](/zcash-tech/zebra-full-node)または[Zakura](/zcash-tech/zakura-node)です。
- **Rust**で書かれており、MIT / Apache-2.0のデュアルライセンスです。[zcash/zallet](https://github.com/zcash/zallet)で保守されています。
- 最新の公開リリース：**v0.1.0-beta.4**（2026年11月2日）。[NU7](NU7.md)に追随しており、`zebrad` **7.0.0以降**が必要です。
- チェーンデータは1つのバックエンド、**zebra**を通じて読み込みます。`zebrad`の状態ディレクトリに対する`ReadStateService`（同一ホスト上）と、ZebraのJSON-RPCを使用します。Zainoバックエンドはv0.1.0-beta.4で削除されました。
- **zcashd互換のJSON-RPC**のサブセットを提供します。一部のメソッドは変更され、一部は意図的に省かれています。
- 鍵素材は常に**age**で暗号化されます。トランザクション履歴、アドレス、ビューイングキーは`wallet.db`に平文で保存されます。
- 署名済みアーカイブ1つに2つのバイナリが含まれています。`zallet`（ランチャー）と`zallet-zebra`です。ウォレットの同期に使えるのは**Linuxのみ**です。macOSやWindowsではチェーンバックエンドは動作しません。
- `zallet backup`（beta.4で追加）は、実行中または停止中のウォレットの一貫性のあるスナップショットを作成します。
- 公式ドキュメント：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zalletが存在する理由

`zcashd`は、Bitcoin Core由来のコンセンサスノードとウォレットを1つのプロセスにまとめていました。この設計はなくなりました。

| 役割 | 旧スタック | 現在のスタック |
|------|-----------|---------------|
| コンセンサス / P2P | `zcashd` | Zebra（`zebrad`）またはZakura |
| ウォレット / 鍵 / 残高 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| ライトクライアントのインデクサー | `lightwalletd` | Zainoまたは`lightwalletd` |

ウォレットをノードから分離すると、次のことが可能になります。

- 鍵を移動せずにノードソフトウェアを切り替えられます（ZebraとZakura）。
- ウォレットのスキャンと支出権限を、個別にロックダウンできるプロセスに置けます。
- RPCの仕様を、`zcashd`の癖に固定したままにせず、ZIPの32アカウント、ユニファイドアドレス、PCZTに向けて進化させられます。

Zalletは、以前`zcashd`をホットウォレット、取引所のバックエンド、フォーセット、またはマイニング報酬の支払いウォレットとして運用していたオペレーター向けのウォレットです。

---

## ステータス

Zalletは**ベータ**版です。

実際には、次のことを意味します。

- どのベータ版でも破壊的変更が入る可能性があります。データディレクトリを削除して最初からやり直す必要が生じることがあります。
- `zcashd`ウォレットRPCのすべてが移植されているわけではありません。
- 移植されたメソッドの一部は、`zcashd`とは動作が異なります。インテグレーションでは[altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)を確認してください。
- クレートは開発中であり、まだ十分なレビューを受けていません。
- Zalletは**Rustライブラリではありません**。ライブラリとして依存しても、何の保証もありません。

フィードバックは[GitHub issues](https://github.com/zcash/zallet/issues/new)、または[Zcash R&Dの`#wallet-dev`チャンネルDiscord](https://discord.gg/xpzPR53xtU)にお寄せください。

意図したRPCの範囲が整った後、安定版の段階に移行する予定です。その時点で、呼び出し側は、文書化された動作の違いも含め、Zalletのメソッドに移行することが求められます。

---

## アーキテクチャ

ZalletはCargoワークスペースに分割されており、各チェーンバックエンドがそれぞれの依存関係グラフを管理できます。v0.1.0-beta.4以降、同梱されるのはzebraバックエンドのみです。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

両方のバイナリは同じ`wallet.db`を開きます。v0.1.0-beta.3までは`zallet-zaino`バックエンドもありました。`zallet.toml`に`backend = "zaino"`と記載されている場合は、`backend = "zebra"`に変更してください。ウォレットデータベースの移行は不要で、データディレクトリ内の古い`zaino`フォルダーは削除できます。

zebraバックエンドは`zebrad`の状態データベースを直接読み込むため、`indexer`機能を有効にしてビルドした`zebrad`と、その状態ディレクトリが**同一ホスト上**に必要です。あるコンテナ内のZalletが、ネットワーク越しに別のコンテナ内の`zebrad`と通信する構成は、ネットワーク専用バックエンドが実装されるまでサポートされません（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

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

Zalletは**フルノードウォレット**であり、ローカルで検証を行うノードを必要とします。ライトクライアントではありません。ライトウォレットとコンパクトブロックサーバーについては、[Zaino](/zcash-tech/zaino)および[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください。

Zcash Foundationの[Z3](https://github.com/ZcashFoundation/z3)コンポーズスタックは、Zebra + Zalletを一緒に実行し、外部のライトクライアント向けにZainoを単独で実行するオプションもあります。固定されたイメージはNU7とZalletbeta.4より前のものです。使用前に[Z3 Stack](Z3_Stack.md)を確認してください。

---

## アカウント、アドレス、鍵

Zalletは`zcashd`の暗黙の単一アカウントではなく、ZIPの32アカウントを中心に構成されています。

- 1つのウォレットに**複数のBIP 39ニーモニック**を保持できます。各ニーモニックは独立した支出ルートであり、**シードフィンガープリント**（`zip32seedfp1…`）で識別されます。
- **アカウント**は、シードからZIPの32アカウントインデックスを使って導出されます。1つのZalletインスタンス内では、ローカルの**UUID**も持ちます。アカウントの持ち運び可能な識別子は`(seedfp, account index)`です。
- アドレスは**ZIP 316ユニファイドアドレス**で、`z_getaddressforaccount`を使って生成されます。1つのアカウントに多数の多様化アドレスを持たせることができ、シールドされた受信先はオンチェーンでリンクできません。
- インポートした支出鍵（`z_importkey`）と監視専用アドレス（`z_importaddress`）は、ニーモニックに紐づかないUUIDアカウントになります。
- ビューイングキーをエクスポートおよびインポートできます（`z_exportviewingkey`、`z_importviewingkey`）。ユニファイドのフルビューイングキーとインカミングビューイングキーも対象です。

`getnewaddress`は実装されていません。`z_getnewaccount`と`z_getaddressforaccount`を使ってください。

`keystore.require_backup`が有効な場合（`zcashd`の`walletrequirebackup`を移行した形式）、バックアップの確認が済んでいないニーモニックから新しい支出権限を導出することをZalletは拒否します。

---

## 暗号化とバックアップ

鍵素材は**常に**暗号化されます。暗号化しないモードはなく、`encryptwallet`RPCもありません。この`zcashd`メソッドは完全にはサポートされていませんでした。

- セットアップ時にageアイデンティティが作成されます。デフォルトのパスは`{datadir}/encryption-identity.txt`です。
- ニーモニックとインポートした支出鍵は、age暗号文として`wallet.db`に保存されます。
- データベースの残りの部分は**暗号化されません**。ファイルを入手した人は、履歴、アドレス、ビューイングキーを読み取れます。
- アイデンティティはパスフレーズで保護できます（`generate-encryption-identity -p`）。`walletpassphrase`RPCでロック解除し、`walletlock`でロックします。
- アイデンティティファイルまたはそのパスフレーズを失うと、支出鍵を復元できません。アイデンティティとすべてのニーモニックをバックアップしてください。また、保管している`wallet.db`のコピーも別途暗号化してバックアップしてください。

Zalletの実行中に`wallet.db`を手作業でコピーしても、安全なバックアップにはなりません。SQLiteが破損するおそれがあります。v0.1.0-beta.4以降は、[`backup`コマンド](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)を使ってください。

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

実行中または停止中のウォレットについて、トランザクション整合性があり、完全性が検証されたスナップショットを作成します。ディレクトリを指定すると`zallet-wallet-backup-<UTC time>.db`というファイル名が付けられ、既存のファイルを上書きすることはありません。ウォレットへの書き込みが絶えず続いて（たとえば初回同期中に）コピーが何度もやり直される場合は、10分後に明確なエラーを出して終了します。その場合は後で再試行するか、先にウォレットを停止してください。バックアップにはageアイデンティティファイルは含まれません。アイデンティティは1度バックアップし、データベースのバックアップとは別に保管してください。両方を持つ人は鍵を復号できます。

---

## JSON-RPC

Zalletは、HTTPとBasic認証を使って`zcashd`ウォレットRPCのサブセットを実装しています。ループバックにバインドしてください。リモートから使用する場合は、暗号化トンネルを経由してください。`rpc.allow_insecure_remote_bind`は存在しますが、安全ではありません。

`zcashd`との主な違い：

- `getwalletinfo`の残高フィールドは空です。`z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`を使ってください。
- 手数料は**ZIP 317**に準拠します。`settxfee`はありません。
- 支出の構築は**PCZT**（Partially Created Zcash Transactions、ZIP 374）への移行中です。PCZTRPCはベータ系列で追加されました。
- ウォレットの追いつき処理中や再編成からの復旧中は、グローバルな**同期ロック**により残高RPCと支出RPCがブロックされます（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

意図的に省かれているメソッドには、`createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet`、`encryptwallet`があります。代替手段は[Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)に記載されています。

---

## 要件と既知の問題

[ZebraのZallet](https://zebra.zfnd.org/user/zallet.html)に関する書籍ページより：

- **バージョンを一致させてください。** Zallet 0.1.0-beta.4はNU7に追随しており、`zebra`バックエンドにはzebrad 7.0.0以降が必要です（[release notes](https://github.com/zcash/zallet/releases/tag/v0.1.0-beta.4)）。以前のベータ版（0.1.0-beta.3）はデータベース形式28を読み込みます。これはZebra 6.xが書き込む形式であり、Zebra 7.0.0が書き込む形式29の状態は読み込めません。
- **同じマシンを使ってください。** Zalletはzebradのキャッシュディレクトリを直接読み込むため、zebradと同じマシンで実行する必要があります。リモートバックエンドは提案段階です（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **インデクサーのビルド。** zebradは`indexer`機能を有効にしてビルドする必要があります。リリースバイナリと公開済みのDockerイメージには、この機能が含まれていません。機能がない場合、Zalletは起動しますが、支出トランザクションのインデックスは空のままです。
- **インデクサーを非公開にしてください。** インデクサーのgRPCサービスには認証がありません。ループバックにバインドしてください（書籍の設定例では127.0.0.1:8230、JSON-RPCは127.0.0.1:8232です）。
- **バックエンド。** 0.1.0-beta.4以降、ZalletのチェーンバックエンドはZebraのみです。Zainoバックエンドは削除されました。

---

## 使い始める

公式のインストール方法（Debianパッケージ、Docker、リリースバイナリ）は[installation guide](https://zcash.github.io/zallet/guide/installation/index.html)に記載されています。リリースアーカイブの名前は`zallet-v<version>-linux-<amd64|arm64>.tar.gz`で、`zallet`と`zallet-zebra`が含まれています。Dockerイメージは`zodlinc/zallet`として公開されています。

新しいウォレットの最小限の手順：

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

`[indexer]`で`validator_address`を使い、ローカルの`zebrad` JSON-RPCエンドポイントを指定してください。これは必須で、localhostはデフォルト値ではありません。zebraバックエンドには`[indexer.read_state_service]`と、`indexer`機能を有効にしてビルドした`zebrad` 7.0.0以降が必要です。状態ディレクトリは同一ホスト上に置く必要があり、Zalletがチェーン状態を直接読み込めるようにします。`indexer.db_path`で設定できたのは、削除済みのZainoバックエンドのみです。現在は警告とともに無視されます。

再現可能なイメージは[StageX](https://codeberg.org/stagex/stagex/)でビルドできます（Docker 25以降、containerdイメージストア、GNU Make）。

---

## zcashdからの移行

残高を確認し、復元テストが完了するまで、古い`zcashd`のデータディレクトリは保持してください。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`は`zcashd-import`機能を有効にしたビルドでのみ利用できます。`wallet.dat`を読み込むには、`zcashd`が使用していたバージョンである**Berkeley DB 6.2**の`db_dump`が必要です。

オペレーター向けの手順：[Migration Guide: zcashdからZebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ。

---

## Zalletと他のソフトウェアとの関係

| | Zallet | zecd | ZODL（Zashi） / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 概要 | フルノードRPCウォレット | シールド優先のウォレットサーバー | エンドユーザー向けウォレット | コンセンサスノード | インデクサー / lightwalletdの代替 |
| 置き換えるもの | `zcashd`のウォレット | そのまま置き換えられる`zcashd`クローンではない | モバイル / デスクトップアプリ | `zcashd`ノード | `lightwalletd` |
| ローカルノードが必要か | はい | はい（デフォルトはZebra） | いいえ（ライトクライアント） | それ自体がノード | はい |
| zcashdRPCとの互換性 | 互換性を目指した移行経路 | 選定された小規模なサブセットのみ | 該当なし | 部分対応 / Zakura互換モード | APIが異なります |
| カストディの方式 | オペレーターが`wallet.db`で鍵を保持 | シードから復元できるサーバー | ユーザーデバイス上の鍵 | ウォレットなし | 鍵なし |

Zalletと**zecd**は、どちらもZebraの前面に配置できます。`wallet.dat`からの移行経路と`z_*`ウォレットのユーザー向けインターフェースが必要なら、Zalletを選んでください。`zcashd`のクローンではないことが明示された、シールドを優先するサーバーを求めるなら、zecdを選んでください。

---

## 関連ページ

- [フルノード](/zcash-tech/full-nodes) — Zebra、Zakura、および廃止された`zcashd`ノード
- [Zebraフルノード](/zcash-tech/zebra-full-node) — Zalletのデフォルトバックエンドが読み込むノード
- [Zakuraノード](/zcash-tech/zakura-node) — もう1つの検証ノード
- [Zaino](/zcash-tech/zaino) — インデクサーとライトクライアントサーバー（beta.4以降、Zalletバックエンドではありません）
- [Z3 Stack](Z3_Stack.md) — Zebra + Zalletのコンポーズスタック
- [zecd](/zcash-tech/zecd) — librustzcash上に構築された別のウォレットサーバー設計
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing) — シールドされたウォレットがチェーンをスキャンする仕組み
- [ビューイングキー](/zcash-tech/viewing-keys)

## リソース

- [The Zallet Book](https://zcash.github.io/zallet/)
- [GitHub上のzcash/zallet](https://github.com/zcash/zallet)
- [リリース](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4変更履歴](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPCの動作の違い](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Piガイド（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zalletのコンポーズスタック）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
