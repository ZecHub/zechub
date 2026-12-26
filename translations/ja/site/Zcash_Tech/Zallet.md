<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zallet.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zallet

ZalletはRustで書かれたフルノード（full node）Zcashウォレットです。以前`zcashd`に組み込まれていたウォレットの後継です。`zcashd`が2026年7月18日、高さ3417100のブロックでサポート終了に伴い停止した後、コンセンサスとウォレットの役割は分離されました。チェーンを検証するのは**Zebra**または**Zakura**で、**Zallet**は鍵を保持し、ノートをスキャンして、ウォレットのJSON-RPCを提供します。

Zalletは現在**ベータ**版です。十分なレビューは完了していません。破壊的変更により、ウォレットを削除して作り直す必要が生じる場合があります。[The Zallet Book](https://zcash.github.io/zallet/)のセキュリティ警告を読まずに、多額のZECを預ける本番用カストディとして扱わないでください。

---

## 概要

- Zalletは**フルノードRPCウォレット**であり、モバイルライトウォレットでもコンセンサスノードでもありません。
- `zcashd`のウォレット部分を置き換えます。ノード部分は[Zebra](/zcash-tech/zebra-full-node)または[Zakura](/zcash-tech/zakura-node)です。
- **Rust**で書かれており、MIT / Apache-2.0のデュアルライセンスで、[zcash/zallet](https://github.com/zcash/zallet)で保守されています。
- 最新の公開リリース：**v0.1.0-beta.4**（2026年11月2日）。[NU7](NU7.md)に準拠し、`zebrad` **7.0.0以降**が必要です。
- チェーンデータは、唯一のバックエンドである**zebra**を通じて読み込みます。`zebrad`の状態ディレクトリに対する`ReadStateService`を同じホスト上で実行し、さらにZebraのJSON-RPCを利用します。Zainoバックエンドはv0.1.0-beta.4で削除されました。
- **zcashd互換のJSON-RPC**サブセットを提供します。一部のメソッドは変更され、一部は意図的に省略されています。
- 鍵素材は常に**age**で暗号化されます。トランザクション履歴、アドレス、ビューイングキーは`wallet.db`に平文で保存されます。
- 署名済みアーカイブ1つに2つのバイナリが含まれます。`zallet`（ランチャー）と`zallet-zebra`です。ウォレットの同期に対応するのは**Linuxのみ**です。macOSやWindowsでは、チェーンバックエンドはまだ動作しません。
- `zallet backup`（beta.4で追加）を使うと、稼働中または停止中のウォレットの一貫性のあるスナップショットを作成できます。
- 公式ドキュメント：[The Zallet Book](https://zcash.github.io/zallet/)。

---

## Zalletが存在する理由

`zcashd`は、Bitcoin Core由来のコンセンサスノードとウォレットを1つのプロセスにまとめていました。この設計は廃止されました。

| 役割 | 旧構成 | 現在の構成 |
|------|-----------|---------------|
| コンセンサス / P2P | `zcashd` | Zebra (`zebrad`) または Zakura |
| ウォレット / 鍵 / 残高 | `zcashd` `wallet.dat` | **Zallet** (`wallet.db`) |
| ライトクライアント用インデクサー | `lightwalletd` | Zainoまたは`lightwalletd` |

ウォレットをノードから分離すると、次のことが可能になります。

- 鍵を移動せずにノードソフトウェアを切り替えられます（ZebraとZakura）。
- ウォレットのスキャンと支出権限を、個別にロックダウンできるプロセスに置けます。
- RPCの仕様を`zcashd`の癖に固定せず、ZIP 32アカウント、ユニファイドアドレス、PCZTへと発展させられます。

Zalletは、これまで`zcashd`をホットウォレット、取引所のバックエンド、フォーセット、またはマイニング報酬用ウォレットとして運用していた事業者向けのウォレットです。

---

## ステータス

Zalletは**ベータ**版です。Zallet v0.1.0-beta.2（2026年7月28日）は、[Zcash Community Forumのウォレットトラッカー](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557)でIronwood対応として掲載されています。このトラッカーにもZallet Bookにも、NU7についての記載はありません。

実際には、次のような意味があります。

- どのベータ版でも破壊的変更が入る可能性があります。データディレクトリを削除して、最初からやり直す必要が生じることがあります。
- `zcashd`ウォレットのRPCは、すべてが移植されているわけではありません。
- 移植済みのメソッドでも、`zcashd`とは挙動が異なる場合があります。連携機能を作る場合は、[altered-semantics page](https://zcash.github.io/zallet/zcashd/json_rpc.html)を確認してください。
- クレートは開発中であり、十分なレビューは完了していません。
- Zalletは**Rustライブラリではありません**。ライブラリとして依存しても、何の保証もありません。

フィードバックは[GitHub issues](https://github.com/zcash/zallet/issues/new)または[Zcash R&D Discord](https://discord.gg/xpzPR53xtU)の`#wallet-dev`チャンネルにお寄せください。

想定するRPCの仕様が整った後、安定版へ移行する予定です。その際、呼び出し側には、文書化された挙動の違いを含め、Zalletのメソッドへの移行が求められます。

---

## アーキテクチャ

ZalletはCargoワークスペースに分かれており、各チェーンバックエンドが独自の依存関係グラフを管理できます。v0.1.0-beta.4以降、同梱されるのはzebraバックエンドのみです。

```
zallet            launcher: reads `backend` in zallet.toml (default "zebra")
                  and execs zallet-zebra
zallet-core       shared wallet: CLI, config, JSON-RPC, SQLite DB, sync
zallet-zebra      zebra-state backend (ReadStateService + Zebra JSON-RPC)
```

どちらのバイナリも同じ`wallet.db`を開きます。v0.1.0-beta.3までは`zallet-zaino`バックエンドもありました。`zallet.toml`に`backend = "zaino"`と記載されている場合は、`backend = "zebra"`に変更してください。ウォレットデータベースの移行は不要です。データディレクトリにある古い`zaino`フォルダーは削除できます。

zebraバックエンドは`zebrad`の状態データベースを直接読み込むため、`indexer`機能を有効にしてビルドした`zebrad`と、その状態ディレクトリが**同じホスト上**に必要です。あるコンテナ内のZalletがネットワーク経由で別のコンテナ内の`zebrad`と通信する構成は、ネットワーク専用バックエンドが実装されるまでサポートされません（[zallet#900](https://github.com/zcash/zallet/pull/900)）。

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

Zalletは**フルノードウォレット**であり、ローカルの検証ノードを必要とします。ライトクライアントではありません。ライトウォレットとコンパクトブロックサーバーについては、[Zaino](/zcash-tech/zaino)と[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください。

Zcash Foundationの[Z3](https://github.com/ZcashFoundation/z3) composeスタックは、ZebraとZalletを一緒に実行し、外部ライトクライアント向けにZainoを単独で追加することもできます。固定されたイメージはNU7およびZallet beta.4より前のものです。利用する前に[Z3 Stack](Z3_Stack.md)を確認してください。

---

## アカウント、アドレス、鍵

Zalletは、`zcashd`の単一の暗黙的アカウントではなく、ZIP 32アカウントを中心に設計されています。

- ウォレットには、**複数のBIP 39ニーモニック**を保持できます。それぞれのニーモニックは独立した支出ルートで、**シードフィンガープリント**（`zip32seedfp1…`）によって識別されます。
- **アカウント**は、シードからZIP 32のアカウントインデックスを使って導出されます。1つのZalletインスタンス内では、ローカルの**UUID**も割り当てられます。アカウントのポータブルな識別子は`(seedfp, account index)`です。
- アドレスは`z_getaddressforaccount`を使って生成する**ZIP 316ユニファイドアドレス**です。1つのアカウントに多数の多様化アドレスを持たせられます。シールドされた受信者はオンチェーンでリンクできません。
- インポートした支出鍵（`z_importkey`）と監視専用アドレス（`z_importaddress`）は、ニーモニックに関連付けられないUUIDアカウントになります。
- ビューイングキーはエクスポートとインポートが可能です（`z_exportviewingkey`、`z_importviewingkey`）。ユニファイドフルビューイングキーとインカミングビューイングキーも扱えます。

`getnewaddress`は実装されていません。`z_getnewaccount`と`z_getaddressforaccount`を使用してください。

`keystore.require_backup`が有効な場合（`zcashd`の`walletrequirebackup`を移行した設定です）、バックアップの確認が済んでいないニーモニックから新しい支出権限を導出することをZalletが拒否します。

---

## 暗号化とバックアップ

鍵素材は**常に**暗号化されます。暗号化しないモードはなく、`encryptwallet` RPCもありません。この`zcashd`メソッドは完全にはサポートされていませんでした。

- セットアップ時にageアイデンティティが作成されます。デフォルトのパスは`{datadir}/encryption-identity.txt`です。
- ニーモニックとインポートした支出鍵は、`wallet.db`にage暗号文として保存されます。
- データベースのその他の部分は**暗号化されません**。ファイルを入手した人は履歴、アドレス、ビューイングキーを読み取れます。
- アイデンティティはパスフレーズで保護できます（`generate-encryption-identity -p`）。`walletpassphrase` RPCでロックを解除し、`walletlock`でロックします。
- アイデンティティファイルまたはそのパスフレーズを失うと、支出鍵を復元できません。アイデンティティとすべてのニーモニックをバックアップしてください。また、保管している`wallet.db`のコピーも別途暗号化してバックアップしてください。

Zalletの稼働中に`wallet.db`を手作業でコピーしても、安全なバックアップにはなりません。SQLiteのデータが破損する可能性があります。v0.1.0-beta.4以降は[`backup`コマンド](https://github.com/zcash/zallet/blob/main/book/src/cli/backup.md)を使用してください。

```bash
zallet -d /path/to/zallet/datadir backup /path/to/backups/
```

このコマンドは、稼働中または停止中のウォレットについて、トランザクション整合性があり、整合性検査済みのスナップショットを作成します。ディレクトリを指定すると、ファイル名は`zallet-wallet-backup-<UTC time>.db`になります。既存のファイルを上書きすることはありません。初回同期中など、ウォレットへの書き込みが続いてコピーが何度も再開される場合は、10分後にエラーを明示して終了します。その場合は後で再試行するか、先にウォレットを停止してください。バックアップにageアイデンティティファイルは含まれません。これも一度バックアップし、データベースのバックアップとは分けて保管してください。両方を持つ人は鍵を復号できます。

---

## JSON-RPC

Zalletは、`zcashd`ウォレットRPCのサブセットをBasic認証付きHTTPで実装しています。ループバックにバインドしてください。リモートから使う場合は暗号化トンネルを経由してください。`rpc.allow_insecure_remote_bind`も存在しますが、安全ではありません。

`zcashd`との主な違い：

- `getwalletinfo`の残高フィールドは空です。`z_getbalances`、`z_getbalanceforaccount`、`z_gettotalbalance`を使用してください。
- 手数料は**ZIP 317**に準拠します。`settxfee`はありません。
- 支出の構築は**PCZT**（部分作成済みZcashトランザクション、ZIP 374）へ移行中です。PCZT RPCはベータ版の間に追加されました。
- グローバルな**同期ロック**により、ウォレットが同期中または再編成から復旧中は、残高と支出に関するRPCがブロックされます（`ClientInInitialDownload` / `ForbiddenBySafeMode`）。

意図的に省略されたメソッドには、`createrawtransaction`、`fundrawtransaction`、`getnewaddress`、`getrawchangeaddress`、`keypoolrefill`、`importwallet`、`encryptwallet`があります。代替手段は[Zallet Book](https://zcash.github.io/zallet/zcashd/json_rpc.html)に記載されています。

---

## 要件と既知の問題

[ZebraのZallet](https://zebra.zfnd.org/user/zallet.html)に関する書籍ページより：

- **バージョンを合わせてください。** Zallet 0.1.0-beta.3は、Zebra 6.xが書き込むデータベース形式28を読み込みます。Zebra 7.0.0は形式29を書き込むため、beta.3の`zebra`バックエンドはその状態を読み込めません（Zebraのアップグレードガイドによると、`zaino`バックエンドには影響しません）。NU7にはZebra 7.0.0以降が必要です。どちらかをアップグレードする前に、Zalletのリリースノートで対応するZebraのバージョンを確認してください。
- **同じマシンで実行してください。** Zalletはzebradのキャッシュディレクトリを直接読み込むため、zebradと同じマシンで実行する必要があります。リモートバックエンドはまだ提案段階です（[zcash/wallet issue 899](https://github.com/zcash/wallet/issues/899)）。
- **インデクサーのビルド。** zebradは`indexer`機能を有効にしてビルドする必要があります。リリースバイナリと公開済みのDockerイメージには、この機能が含まれていません。有効でない場合、Zalletは起動しますが、空の支出トランザクションインデックスを読み込みます。
- **インデクサーを非公開にしてください。** インデクサーのgRPCサービスには認証がありません。ループバックにバインドしてください（書籍では127.0.0.1:8230を使い、JSON-RPCは127.0.0.1:8232で動作します）。
- **バックエンド。** beta.3の次のリリースからは、ZalletのチェーンバックエンドはZebraのみになると書籍に記載されています。以下で説明するZainoバックエンドが対象とするのはbeta.3以前です。

---

## はじめに

公式のインストール方法（Debianパッケージ、Docker、リリースバイナリ）は[installation guide](https://zcash.github.io/zallet/guide/installation/index.html)に記載されています。リリースアーカイブの名前は`zallet-v<version>-linux-<amd64|arm64>.tar.gz`で、`zallet`と`zallet-zebra`が含まれます。Dockerイメージは`zodlinc/zallet`として公開されています。

新しいウォレットを作る最小限の手順：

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

`validator_address`を指定して、`[indexer]`をローカルの`zebrad` JSON-RPCエンドポイントに接続してください。この指定は必須で、localhostはデフォルトになりません。zebraバックエンドには`[indexer.read_state_service]`と、`indexer`機能を有効にしてビルドした`zebrad` 7.0.0以降も必要です。その状態ディレクトリを同じホスト上に置くことで、Zalletがチェーンの状態を直接読み込めます。`indexer.db_path`で設定されるのは、削除済みのZainoバックエンドのみです。現在は警告が表示され、設定は無視されます。

再現可能なイメージは[StageX](https://codeberg.org/stagex/stagex/)でビルドできます（Docker 25以降、containerdイメージストア、GNU Makeが必要です）。

---

## zcashdからの移行

残高を確認し、復元テストを終えるまで、古い`zcashd`データディレクトリを保持してください。

```bash
zallet init-wallet-encryption
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir \
  -o /path/to/zallet/datadir/zallet.toml
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`は`zcashd-import`機能を有効にしたビルドにのみ含まれます。`wallet.dat`を読み込むには、`zcashd`が使用していた**Berkeley DB 6.2**の`db_dump`が必要です。

運用者向けの手順：[Migration Guide: zcashdからZebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ。

---

## Zalletと他のソフトウェアの関係

| | Zallet | zecd | ZODL (Zashi) / Zingo / Zkool | Zebra / Zakura | Zaino |
|--|--------|------|------------------------------|----------------|-------|
| 概要 | フルノードRPCウォレット | シールド優先のウォレットサーバー | エンドユーザー向けウォレット | コンセンサスノード | インデクサー / lightwalletdの代替 |
| 置き換えるもの | `zcashd`ウォレット | `zcashd`のそのまま置き換えられるクローンではない | モバイル / デスクトップアプリ | `zcashd`ノード | `lightwalletd` |
| ローカルノードが必要か | はい | はい（デフォルトはZebra） | いいえ（ライトクライアント） | ノードそのものです | はい |
| zcashd RPC互換性 | 互換性を想定した経路として設計 | 限られた選択的なサブセットのみ | 該当なし | 部分的 / Zakura互換モード | 異なるAPI |
| カストディモデル | 運用者が`wallet.db`で鍵を保持 | シードから復元可能なサーバー | ユーザーデバイス上の鍵 | ウォレットなし | 鍵なし |

Zalletと**zecd**はどちらもZebraの前段に配置できます。Zalletからの移行経路と`z_*`ウォレットのAPIが必要なら、`wallet.dat`を選んでください。シールド優先のサーバーを使いたく、`zcashd`のクローンではないことを明確にしたいなら、zecdを選んでください。

同じ名前を使った別の一般消費者向け製品が[zallet.io](https://www.zallet.io/)にあります。このアプリは本プロジェクトとは別のものです。

---

## 関連ページ

- [Full Nodes](/zcash-tech/full-nodes) — Zebra、Zakura、および廃止された`zcashd`ノード
- [Zebra Full Node](/zcash-tech/zebra-full-node) — ノードZalletがデフォルトで読み込むバックエンド
- [Zakura Node](/zcash-tech/zakura-node) — 代替の検証ノード
- [Zaino](/zcash-tech/zaino) — インデクサーとライトクライアントサーバー（beta.4以降、Zalletバックエンドではありません）
- [Z3 Stack](Z3_Stack.md) — ZebraとZalletのcomposeスタック
- [zecd](/zcash-tech/zecd) — librustzcash上に構築された、別のウォレットサーバー設計
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) — シールドされたウォレットがチェーンをスキャンする方法
- [Viewing Keys](/zcash-tech/viewing-keys)

## リソース

- [The Zallet Book](https://zcash.github.io/zallet/)
- [zcash/zallet on GitHub](https://github.com/zcash/zallet)
- [リリース](https://github.com/zcash/zallet/releases) · [v0.1.0-beta.4の変更履歴](https://github.com/zcash/zallet/blob/v0.1.0-beta.4/CHANGELOG.md)
- [JSON-RPCの挙動変更](https://zcash.github.io/zallet/zcashd/json_rpc.html)
- [ZecHub移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [ZecHub Raspberry Piガイド（Zebra + Zallet）](/guides/raspberry-pi-4-full-node)
- [Z3（Zebra + Zallet composeスタック）](https://github.com/ZcashFoundation/z3)
- [Zcash R&D Discord](https://discord.gg/xpzPR53xtU) — `#wallet-dev`
