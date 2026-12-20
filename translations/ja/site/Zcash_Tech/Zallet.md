<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zallet

ZalletはRustで書かれたフルノードZcashウォレットです。以前は`zcashd`に組み込まれていたウォレットの後継です。`zcashd`が2026年7月18日、高さ3417100のブロックでサポート終了に伴い停止した後、コンセンサスとウォレットの役割は分離されました。チェーンを検証するのは**Zebra**または**Zakura**で、鍵を保持し、ノートをスキャンし、ウォレットJSON-RPCを提供するのは**Zallet**です。

Zalletは現在**ベータ**版です。十分なレビューは完了していません。破壊的変更により、ウォレットを削除して作り直す必要が生じる場合があります。[The Zallet Book](https://zcash.github.io/zallet/)のセキュリティに関する警告を読まずに、多額のZECを預ける本番環境のカストディとして扱わないでください。

---

## 要約

- Zalletは**フルノードRPCウォレット**であり、モバイルライトウォレットでもコンセンサスノードでもありません。
- `zcashd`のウォレット部分を置き換えます。ノード部分は[Zebra](/zcash-tech/zebra-full-node)または[Zakura](/zcash-tech/zakura-node)です。
- **Rust**で書かれ、MIT / Apache-2.0のデュアルライセンスで、[zcash/zallet](https://github.com/zcash/zallet)で保守されています。
- 最新の公開リリース：**v0.1.0-beta.4**（2026年11月2日）。[NU7](NU7.md)に準拠し、`zebrad` **7.0.0以降**が必要です。
- チェーンデータは1つのバックエンド、**zebra**から読み込みます。`zebrad`の状態ディレクトリに対する`ReadStateService`と、ZebraのJSON-RPCを使用します。Zainoバックエンドはv0.1.0-beta.4で削除されました。
- **zcashd互換のJSON-RPC**の一部を提供します。一部のメソッドは変更され、一部は意図的に省略されています。
- 鍵のマテリアルは常に**age**で暗号化されます。トランザクション履歴、アドレス、ビューイングキーは`wallet.db`に暗号化されずに保存されます。
- 署名済みアーカイブ1つに2つのバイナリが含まれます：`zallet`（ランチャー）と`zallet-zebra`です。ウォレットの同期に使えるのは**Linuxのみ**です。macOSとWindowsではチェーンバックエンドはまだ動作しません。
- `zallet backup`（beta.4で追加）を使うと、実行中または停止中のウォレットの一貫性のあるスナップショットを作成できます。
- 公式ドキュメント：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zalletが存在する理由

`zcashd`は、Bitcoin Core由来のコンセンサスノードとウォレットを1つのプロセスにまとめていました。この設計は廃止されました。

| 役割 | 以前の構成 | 現在の構成 |
|------|-----------|---------------|
| コンセンサス / P2P | `zcashd` | Zebra（`zebrad`）またはZakura |
| ウォレット / 鍵 / 残高 | `zcashd` `wallet.dat` | **Zallet**（`wallet.db`） |
| ライトクライアント用インデクサー | `lightwalletd` | Zainoまたは`lightwalletd` |

ウォレットをノードから分離することで、次のことが可能になります。

- 鍵を移さずにノードソフトウェアを切り替えられます（ZebraとZakura）。
- ウォレットのスキャンと支出権限を、個別に制限できるプロセスに置けます。
- RPCの仕様を`zcashd`の制約に固定せず、ZIP 32アカウント、統合アドレス、PCZTへと発展させられます。

Zalletは、以前`zcashd`をホットウォレット、取引所のバックエンド、フォーセット、またはマイニング報酬の支払い用ウォレットとして運用していた事業者向けのウォレットです。

---

## 状況

Zalletは**ベータ**版です。[Zcash Community Forumのウォレットトラッカー](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557)では、Zallet v0.1.0-beta.2（2026年7月28日）がIronwood対応として掲載されています。そのトラッカーにもZallet Bookにも、NU7についての記載はありません。

実際には、次のことを意味します。

- どのベータ版でも破壊的変更が入る可能性があります。データディレクトリを削除して、最初からやり直さなければならない場合があります。
- `zcashd`ウォレットRPCのすべてが移植されているわけではありません。
- 移植済みメソッドの一部は、`zcashd`と動作が異なります。連携する場合は[altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)を確認してください。
- クレートは開発中で、十分なレビューは完了していません。
- Zalletは**Rustライブラリではありません**。ライブラリとして依存する場合の保証はありません。

フィードバックは[GitHub issues](https://github.com/zcash/zallet/issues/new)または[Zcash R&D Discord](https://discord.gg/xpzPR53xtU)の`#wallet-dev`チャンネルにお寄せください。

想定されるRPC機能がそろった後、安定版へ移行する予定です。その段階では、呼び出し側は文書化された動作上の差異を含め、Zalletのメソッドへ移行することが求められます。

---

## アーキテクチャ

ZalletはCargoワークスペースに分かれており、各チェーンバックエンドがそれぞれの依存関係グラフを管理できます。v0.1.0-beta.4以降、同梱されるのはzebraバックエンドのみです。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

両方のバイナリは同じ`wallet.db`を開きます。v0.1.0-beta.3までは`zallet-zaino`バックエンドもありました。`zallet.toml`が`backend = "zaino"`の場合は、`backend = "zebra"`に変更してください。ウォレットデータベースの移行は不要で、データディレクトリ内の古い`zaino`フォルダーは削除できます。

zebraバックエンドは`zebrad`の状態データベースを直接読み込むため、`indexer`機能付きでビルドされた`zebrad`と、その状態ディレクトリが**同じホスト上**に必要です。あるコンテナ内のZalletがネットワーク越しに別のコンテナ内の`zebrad`と通信する構成は、ネットワーク専用バックエンドが追加されるまでサポートされません（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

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

Zalletは**フルノードウォレット**であり、ローカルで検証を行うノードを必要とします。ライトクライアントではありません。ライトウォレットとコンパクトブロックサーバーについては、[Zaino](/zcash-tech/zaino)と[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください。

Zcash Foundationの[Z3](https://github.com/ZcashFoundation/z3) Compose構成では、ZebraとZalletを一緒に実行し、外部ライトクライアント向けのZainoを単独で追加することもできます。固定されたイメージはNU7およびZallet beta.4より前のものです。使用前に[Z3 Stack](Z3_Stack.md)を確認してください。

---

## アカウント、アドレス、鍵

Zalletは、`zcashd`の暗黙の単一アカウントではなく、ZIP 32アカウントを中心に構成されています。

- ウォレットには**複数のBIP 39ニーモニック**を保持できます。それぞれ独立した支出ルートであり、**シードフィンガープリント**（`zip32seedfp1…`）で識別されます。
- **アカウント**は、ZIP 32アカウントインデックスを使ってシードから導出されます。1つのZalletインスタンス内では、ローカルの**UUID**も持ちます。アカウントのポータブルな識別子は`(seedfp, account index)`です。
- アドレスは**ZIP 316統合アドレス**で、`z_getaddressforaccount`を使って生成されます。1つのアカウントに複数の多様化アドレスを持たせることができ、シールドされた受信先はオンチェーンで互いに関連付けられません。
- インポートした支出鍵（`z_importkey`）と監視専用アドレス（`z_importaddress`）は、ニーモニックに紐付かないUUIDアカウントになります。
- ビューイングキーはエクスポートおよびインポートできます（`z_exportviewingkey`、`z_importviewingkey`）。統合フルビューイングキーとインカミングビューイングキーにも対応しています。

`getnewaddress`は実装されていません。`z_getnewaccount`と`z_getaddressforaccount`を使ってください。

`keystore.require_backup`が有効な場合（`zcashd`の`walletrequirebackup`を移行した設定です）、Zalletはバックアップの確認が済んでいないニーモニックから、新たな支出権限を導出しません。

---

## 暗号化とバックアップ

鍵のマテリアルは**常に**暗号化されます。暗号化しないモードはなく、`encryptwallet` RPCもありません。`zcashd`メソッドは完全にサポートされたことがありません。

- セットアップ時にage IDが作成されます。デフォルトのパスは`{datadir}/encryption-identity.txt`です。
- ニーモニックとインポートした支出鍵は、`wallet.db`にage暗号文として保存されます。
- データベースのその他の部分は暗号化されません。ファイルを入手した人は、履歴、アドレス、ビューイングキーを読み取れます。
- IDはパスフレーズで保護できます（`generate-encryption-identity -p`）。`walletpassphrase` RPCでロック解除し、`walletlock`でロックします。
- IDファイルまたはそのパスフレーズを失うと、支出鍵を復元できません。ID、すべてのニーモニック、および保管する`wallet.db`のコピー（別途暗号化したもの）をバックアップしてください。

Zalletの実行中に`wallet.db`を手作業でコピーするのは安全なバックアップ方法ではありません。SQLiteのデータが破損する可能性があります。v0.1.0-beta.4以降は、[`backup`コマンド](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)を使ってください。

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

このコマンドは、実行中または停止中のウォレットから、トランザクション整合性があり、整合性検査済みのスナップショットを書き出します。ディレクトリを指定すると、ファイル名は`zallet-wallet-backup-<UTC time>.db`になり、既存のファイルを上書きしません。ウォレットへの書き込みが絶えず行われ（初回同期中など）、コピーが再試行され続ける場合は、10分後にエラーを出して終了します。その場合は、後でもう一度試すか、先にウォレットを停止してください。バックアップにはage IDファイルは含まれません。IDファイルは1度バックアップし、データベースのバックアップとは別に保管してください。両方を持つ人は鍵を復号できます。

---

## JSON-RPC

Zalletは、HTTPとBasic認証を使って`zcashd`ウォレットRPCの一部を実装しています。バインド先はループバックにしてください。リモートで使う場合は暗号化トンネルを経由してください。`rpc.allow_insecure_remote_bind`は存在し、安全ではありません。

`zcashd`との主な違い：

- `getwalletinfo`の残高フィールドは空です。`z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`を使ってください。
- 手数料は**ZIP 317**に従います。`settxfee`はありません。
- 支出の構築は**PCZT**（部分作成済みZcashトランザクション、ZIP 374）へ移行中です。PCZT RPCはベータ版で追加されました。
- ウォレットの同期中または再編成からの復旧中は、グローバルな**同期ロック**により、残高と支出のRPCがブロックされます（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

意図的に省略されたメソッドには、`createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet`、`encryptwallet`があります。代替手段は[Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)に記載されています。

---

## 要件と既知の問題

[ZebraのZallet](https://zebra.zfnd.org/user/zallet.html)に関するブックページより：

- **バージョンを一致させてください。** Zallet 0.1.0-beta.3はデータベース形式28を読み込みます。この形式はZebra 6.xが書き込みます。Zebra 7.0.0は形式29を書き込むため、beta.3の`zebra`バックエンドはその状態を読み込めません（Zebraのアップグレードガイドによると、`zaino`バックエンドには影響しません）。NU7にはZebra 7.0.0以降が必要です。いずれかをアップグレードする前に、Zalletのリリースノートで対応するZebraのバージョンを確認してください。
- **同じマシンを使ってください。** Zalletはzebradのキャッシュディレクトリを直接読み込むため、zebradと同じマシンで実行する必要があります。リモートバックエンドは提案段階です（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **インデクサーをビルドしてください。** zebradは`indexer`機能付きでビルドする必要があります。リリースバイナリと公開済みのDockerイメージには、この機能が含まれません。この機能がないとZalletは起動しますが、空の支出トランザクションインデックスを読み込みます。
- **インデクサーを非公開にしてください。** インデクサーのgRPCサービスには認証がありません。ループバックにバインドしてください（ブックではJSON-RPCを127.0.0.1:8232、インデクサーを127.0.0.1:8230に設定しています）。
- **バックエンド。** ブックによると、beta.3の次のリリースから、ZalletのチェーンバックエンドはZebraのみです。以下に記載するZainoバックエンドが適用されるのはbeta.3以前です。

---

## はじめに

Debianパッケージ、Docker、リリースバイナリなどの公式インストール方法は、[installation guide](https://zcash.github.io/zallet/guide/installation/index.html)に記載されています。リリースアーカイブの名前は`zallet-v<version>-linux-<amd64|arm64>.tar.gz`で、`zallet`と`zallet-zebra`が含まれます。Dockerイメージは`zodlinc/zallet`として公開されています。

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

`[indexer]`で`validator_address`を指定し、ローカルの`zebrad` JSON-RPCエンドポイントに接続してください。これは必須で、localhostはデフォルト値ではありません。zebraバックエンドにはさらに`[indexer.read_state_service]`と、`indexer`機能付きでビルドされ状態ディレクトリが同じホスト上にある`zebrad` 7.0.0以降が必要です。これによりZalletはチェーン状態を直接読み込めます。`indexer.db_path`で設定できるのは削除済みのZainoバックエンドのみです。現在は警告とともに無視されます。

再現可能なイメージは、Docker 25以降、containerdのイメージストア、GNU Makeを使い、[StageX](https://codeberg.org/stagex/stagex/)でビルドできます。

---

## zcashdからの移行

残高を確認し、復元テストが完了するまで、古い`zcashd`のデータディレクトリを保持してください。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`を使えるのは、`zcashd-import`機能付きのビルドのみです。`wallet.dat`を読み込むには、`zcashd`が使用していたBerkeley DB 6.2の`db_dump`が必要です。

運用者向けの手順：[Migration Guide: zcashdからZebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)への移行。

---

## Zalletと他のソフトウェアの関係

| | Zallet | zecd | ZODL（Zashi） / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 概要 | フルノードRPCウォレット | シールド優先のウォレットサーバー | エンドユーザー向けウォレット | コンセンサスノード | インデクサー / lightwalletdの代替 |
| 置き換えるもの | `zcashd`のウォレット | そのまま置き換えられる`zcashd`クローンではない | モバイル / デスクトップアプリ | `zcashd`ノード | `lightwalletd` |
| ローカルノードの要否 | はい | はい（デフォルトではZebra） | いいえ（ライトクライアント） | それ自体がノードです | はい |
| zcashd RPCとの互換性 | 互換性を重視した移行先 | 選択された一部のみ | 該当なし | 部分対応 / Zakura互換モード | 異なるAPI |
| 鍵の管理方式 | 運用者が`wallet.db`で鍵を保持 | シードから復元可能なサーバー | ユーザー端末上の鍵 | ウォレットなし | 鍵なし |

Zalletと**zecd**はどちらもZebraの前段に配置できます。`wallet.dat`からの移行手段と`z_*`ウォレットの機能が必要な場合はZalletを選んでください。明確に`zcashd`クローンではないシールド優先のサーバーを使いたい場合はzecdを選んでください。

同じ名前を再利用した別の一般消費者向け製品が[zallet.io](https://www.zallet.io/)にあります。そのアプリはこのプロジェクトとは別のものです。

---

## 関連ページ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra、Zakura、廃止された`zcashd`ノード
- [Zebra Full Node](/zcash-tech/zebra-full-node) — Zalletのデフォルトバックエンドが読み込むノード
- [Zakura Node](/zcash-tech/zakura-node) — 代替の検証ノード
- [Zaino](/zcash-tech/zaino) — インデクサーとライトクライアント用サーバー（beta.4以降、Zalletバックエンドではありません）
- [Z3 Stack](Z3_Stack.md) — Zebra + ZalletのCompose構成
- [zecd](/zcash-tech/zecd) — librustzcash上の別のウォレットサーバー設計
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — シールドされたウォレットがチェーンをスキャンする仕組み
- [Viewing Keys](/zcash-tech/viewing-keys)

## リソース

- [The Zallet Book](https://zcash.github.io/zallet/)
- [GitHub上のzcash/zallet](https://github.com/zcash/zallet)
- [Releases](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4 changelog](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPC altered semantics](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub migration guide](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Pi guide（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zallet Compose構成）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
