<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NixOSでZcashサービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージとNixOSモジュールのセットです。[Cypherpunk](https://cypherpunk.com/)がMITライセンスで公開しています。各パッケージは固定された上流のタグまたはコミットからビルドされ、各サービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、フルノードとその隣に置くインデクサーを、手動ビルドやユーザーアカウントの作成、手書きのサービスファイルなしで、数行の設定で用意できます。

## 概要

* 1つのフレークで、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを、`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに固定されたソースからビルドできます。
* NixOSでは、`services.zcash.<service>.<name>`で1つのインスタンスを宣言します。各インスタンスには独自のsystemdユニット`<service>-<name>`、状態ディレクトリ`/var/lib/<service>-<name>`、ユーザーが割り当てられます。MainnetノードとTestnetノードを並行して実行できます。
* 各サービス用に一度設定されたユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化が適用されます。RPCはクッキー認証を使ってlocalhost上にとどまり、`openFirewall`が開くのはピアツーピアポートだけです。
* 同じホスト上で、ノードの後にインデクサーを起動できます。ノードのRPCが応答した後に起動し、systemd経由でノードのクッキーを読み取るため、両者は別々のユーザーで動作します。
* 任意のバイナリキャッシュを使うと、コンパイルにかかる時間を数時間短縮できます。利用するには、プロジェクトのCIを信頼する必要があります。キャッシュを使わない場合は、すべてソースからビルドされます。

## パッケージの内容

2026年11月18日時点で`main`に固定されているバージョンです。上流でリリースがあるとプロジェクト側で更新されます（11月17日だけでもZebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4がリリースされています）。現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリ |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサーおよびライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakuraノードを組み込んだライトウォレットサーバー | 不安定なスナップショット（2026年11月17日） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットに代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向けの支払い仲介サービス | 不安定なスナップショット（2026年7月21日） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照）。

## インストールせずにバイナリを試す

Nixをインストールしてフレークを有効にしていれば、リポジトリから任意のパッケージを直接実行できます。

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOSでノードを実行する

フレークを入力として追加し、システムフレークにそのモジュールをインポートします。

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPCをlocalhostで待ち受けるZebra Mainnetノードの例です。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード専用のTOMLファイルとして書き出されるため、[Zebra book](https://zebra.zfnd.org)のすべてのオプションを利用できます。Zakuraも`services.zcash.zakura.<name>`で同様に動作します。隣にTestnetノードを追加するには、`settings.network.network = "Testnet"`を使い、RPCポートを変えて2つ目のインスタンスを追加します。

`sudo systemctl status zebra-mainnet`と`journalctl -u zebra-mainnet -f`で動作状況を確認できます。

## ライトウォレット用のインデクサーを追加する

ノードだけではライトウォレットにサービスを提供できません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照）。上記のノードにZainoを連携させることができます。

```nix
services.zcash.zaino.mainnet = {
  enable = true;
  node = "zebra-mainnet";   # the node's unit name
  settings = {
    grpc_settings.listen_address = "127.0.0.1:8137";
    validator_settings.validator_jsonrpc_listen_address = "127.0.0.1:8232";
  };
};
```

`node`を設定すると、ノードのRPCが応答した後にZainoユニットが起動し、ノードの再起動時には再起動します。また、systemdが認証情報として引き渡すノードのRPCクッキーを使って認証します。lightwalletdとlightwalletd-rsにもそれぞれ専用のモジュール（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）があります。TLS証明書と鍵がないとビルドできません（`tls.certFile`、`tls.keyFile`）。`insecureNoTLS`スイッチもありますが、独自のドキュメントでは、ウォレットがビューイングキーのクエリパターンをその接続経由で送信すると警告しています。そのため、同じホスト上でTLSを終端するリバースプロキシの背後で使うか、テスト時にのみ使ってください。

オプションの全一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`**を使うと、`cypherpunktech.cachix.org`がサブスティテューターとして追加されます。これがないと、Zebraだけでコンパイルに30分以上かかることがあります。このモジュールでは`nix.settings`経由で追加します。フレーク独自の`nixConfig`は、Nixが信頼していないユーザーには黙って無視されるためです。デフォルトでは無効なので、モジュールをインポートしても、それだけで信頼ルートが追加されることはありません。
* **`zakura.<name>.snapshot.enable`**を使うと、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について、その公開者を信頼します。ネットワークから同期するノードは履歴を検証します。ダウンロードファイルは展開前の状態データと並べて保存されるため、その時点で両方を置けるディスク容量が必要です。
* **`zakura.<name>.watchdog.enable`**は、稼働中のノードがチェーンの追跡を停止したときに再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`の設定が必要です。また、ノードが一度起動可能な状態になってから動作するため、ジェネシスから同期中のノードがループで再起動されることはありません。`watchdog.stallAfter`（デフォルトは1800秒）で、`/ready`が再起動前に失敗し続ける時間を設定します。
* Zalletモジュールをビルドするには、**`services.zcash.zallet.acceptBetaRisk`**を`true`に設定する必要があります。Zalletは支出鍵を保持するベータ版ソフトウェアであり、多額の資金に使わないよう上流プロジェクトが勧告しています。
* **`user`**：デフォルトでは、各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読む必要がある場合に限り、固定ユーザーを設定してください。
* クッキー認証を無効にした状態で、RPCがループバック以外のアドレスで待ち受けると、RPCが認証されずネットワークから到達可能であることをビルドが警告します。

## ハードニングの内容

すべてのサービスで共通のハードニング設定（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を使い、各行の説明もコメントに記載しています。要点は、サービスが書き込めるのは専用の状態ディレクトリだけであること、`/home`と`/root`が見えないこと、ケイパビリティなしで起動し追加取得もできないこと、カーネルの調整項目やモジュール、ログにアクセスできないこと、IPv4およびIPv6ソケットのみを開けることです。また、CIでは各モジュールをVMテストで起動します。

## 信頼する対象

このプロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)は、この点についてかなり率直に説明しています。ここからノードを実行する前に読む価値があります。

* **監査済みではなく、固定されています。** 各パッケージではタグまたはコミットとソースツリーのハッシュに加え、ベンダー依存関係のハッシュも固定します。そのため、タグが差し替えられたりtarballが変更されたりすると、別のものがビルドされるのではなく、ビルドが失敗します。このパッケージングでは上流のコードをレビューしません。
* **署名済みの上流タグは、存在する場合に検証します。** 現在はZinderとlightwalletd-rsが該当します。ほかの上流プロジェクトはバイナリに署名するか、署名を行っていません。そのため、そこで固定によって証明できるのは、固定後にソースが変更されていないことだけであり、メンテナーが公開したことではありません。
* **既知の脆弱な依存関係は列挙しますが、パッチは適用しません。** 毎日の`cargo-audit`と`govulncheck`の実行で、各上流プロジェクトのロックファイルにあるアドバイザリーを報告します。理由とレビュー日を添えて受け入れたものは、[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)に記載されています。
* **上流のテストスイートは実行しません**（実際に稼働するピアとチェーン状態が必要なためです）。各バイナリを1回実行し、各モジュールをVMで起動します。
* **バイナリキャッシュではCIがビルドしたものを配信します。** `main`へのプッシュをトリガーにしたCIだけがキャッシュに書き込めます。プルリクエストやフォークからは書き込めません。キャッシュされたバイナリがスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドし（`nix build --rebuild`）、比較してください。
* **報告先。** パッケージングの問題は、zcash.nixリポジトリのセキュリティアドバイザリーに報告してください。Zebra、Zallet、Zainoなど、パッケージ化されたプロジェクトの脆弱性は、zcash.nixではなく上流に報告してください。

## よくある間違い

* **`nixConfig`を有効にするとキャッシュも有効になると思い込む。** 信頼されていないNixユーザーでは`--accept-flake-config`が黙って無視されるため、最初に気付くのはコンパイルに非常に時間がかかることです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使ってください。
* **ノードだけを実行してライトウォレットが接続できると思い込む。** 隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を解決するためにRPCを公開する。** RPCは`127.0.0.1`上にとどめ、`node`を設定して同じホスト上でインデクサーを実行してください。`openFirewall`がRPCポートを開くことはありません。
* **ヘルスアドレスを設定せずにウォッチドッグを有効にする。** `settings.health.listen_addr`を設定するまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンと見なす。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定によって再現可能になりますが、安定版になるわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と、利用できる実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntuで手動設定する、同種のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - 2つ目のノード実装。Zebraからフォークされています
* [Zaino](/zcash-tech/zaino)と[Zinder](/zcash-tech/zinder) - zcash.nixでノードの隣に実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリを送るサーバー
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - 廃止されたzcashdから移行する方法

## 詳しい情報

* [GitHub](https://github.com/cypherpunktech/zcash.nix)上のzcash.nix - README、CONTRIBUTING、SECURITY
* [NixOSの全オプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：フレークとモジュール](https://nixos.org/manual/nixos/stable/)
