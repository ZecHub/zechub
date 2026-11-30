<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NixOS で Zcash サービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix) は、Zcash ノードスタック向けの Nix パッケージと NixOS モジュールのセットです。MIT ライセンスのもと、[Cypherpunk](https://cypherpunk.com/) が公開しています。各パッケージは、固定された上流タグまたはコミットからビルドされ、各サービスはサンドボックス化された systemd ユニットとして実行されます。NixOS なら、フルノードとその隣で動くインデクサーを、手動ビルドやユーザーアカウントの作成、サービスファイルの手書きではなく、数行の設定で用意できます。

## 要約

* 1つのフレークで、固定されたソースから `zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpay を `x86_64-linux`、`aarch64-linux`、`aarch64-darwin` 向けにビルドできます。
* NixOS では、`services.zcash.<service>.<name>` で1つのインスタンスを宣言します。各インスタンスには専用の systemd ユニット `<service>-<name>`、専用の状態ディレクトリ `/var/lib/<service>-<name>`、専用のユーザーが割り当てられます。Mainnet と Testnet のノードを並行して実行できます。
* 各ユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad) ガイドと同種の systemd サンドボックス設定が施されています。各サービス向けに一度設定すれば使えます。RPC はクッキー認証を使って localhost に留まり、`openFirewall` が開くのはピアツーピアポートだけです。
* 同じホスト上でノードの後にインデクサーを起動できます。ノードの RPC が応答してからインデクサーが起動し、systemd 経由でノードのクッキーを読み取るため、2つのサービスは別々のユーザーで動作します。
* オプションのバイナリキャッシュを使えば、コンパイルにかかる時間を大幅に減らせます。利用する場合は、プロジェクトの CI を信頼することになります。利用しない場合は、すべてソースからビルドされます。

## パッケージの内容

2026年11月18日時点で `main` に固定されているバージョンです。上流のリリースに合わせてプロジェクトが更新します（11月17日だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4 がリリースされました）。現在の固定バージョンは [`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages) で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリ |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node) フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundation の [Zebra](/zcash-tech/zebra-full-node) ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labs のインデクサー兼ライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundation のアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakura ノードを内蔵したライトウォレットサーバー | 不安定なスナップショット（2026年11月17日） | `ztreamerd` |
| `lightwalletd` | Go 製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust ライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashd のウォレットを置き換える RPC ウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402 と MPP 向けの支払い仲介サービス | 不安定なスナップショット（2026年7月21日） | `zpay-runtime`、`zspend-runtime` |

zcashd パッケージはありません。zcashd は廃止されています（[Full Nodes](/zcash-tech/full-nodes) を参照してください）。

## インストールせずにバイナリを試す

Nix をインストール済みで、フレークが有効になっていれば、リポジトリから任意のパッケージを直接実行できます。

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOS でノードを実行する

フレークを入力として追加し、そのモジュールをシステムフレークにインポートします。

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPC を localhost で待ち受ける Zebra Mainnet ノードの例です。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を `/var/lib/zebra-mainnet` に保存するユニット `zebra-mainnet` が作成されます。`settings` はノード専用の TOML ファイルとして書き出されるため、[Zebra book](https://zebra.zfnd.org) のすべてのオプションを利用できます。Zakura も `services.zcash.zakura.<name>` で同様に動作します。隣に Testnet ノードを追加するには、`settings.network.network = "Testnet"` と異なる RPC ポートを指定して2つ目のインスタンスを追加してください。

`sudo systemctl status zebra-mainnet` と `journalctl -u zebra-mainnet -f` で動作状況を確認できます。

## ライトウォレット用のインデクサーを追加する

ノード単体ではライトウォレットにサービスを提供できません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes) を参照してください）。上記のノードに Zaino を接続できます。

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

`node` を設定すると、Zaino ユニットはノードの RPC が応答してから起動し、ノードの再起動時には再起動します。また、systemd が認証情報として渡すノードの RPC クッキーを使って認証します。lightwalletd と lightwalletd-rs にもそれぞれ専用のモジュール（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）があります。TLS 証明書と鍵がないとビルドできません（`tls.certFile`、`tls.keyFile`）。`insecureNoTLS` スイッチもありますが、独自のドキュメントでは、ウォレットがビューイングキーのクエリパターンをこの接続経由で送信すると警告しています。そのため、同じホスト上で TLS を終端するリバースプロキシの背後で使うか、テスト用途に限ってください。

オプションの全一覧は [`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md) にあります。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`** は `cypherpunktech.cachix.org` をサブスティテューターとして追加します。これがないと、Zebra のコンパイルに30分以上かかることがあります。このモジュールは `nix.settings` を介して追加します。Nix が信頼していないユーザーの場合、フレーク独自の `nixConfig` は通知なしに無視されるためです。これはデフォルトで無効なので、モジュールをインポートしただけで信頼の起点が追加されることはありません。
* **`zakura.<name>.snapshot.enable`** は、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について公開者を信頼します。ネットワークから同期するノードは履歴を検証します。ダウンロードしたファイルは展開前に状態ディレクトリの隣に置かれるため、その時点では両方を保存できる空き容量が必要です。
* **`zakura.<name>.watchdog.enable`** は、実行中なのにチェーンの追跡を停止したノードを再起動します。`/ready` のヘルスエンドポイントをポーリングするため、`settings.health.listen_addr` の設定が必要です。また、ノードが一度準備完了になってからのみ作動するので、ジェネシスから同期中のノードがループ状に再起動されることはありません。`watchdog.stallAfter`（デフォルトは1800秒）で、`/ready` が失敗している必要がある時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`** は Zallet モジュールをビルドする前に `true` に設定する必要があります。Zallet は支出鍵を保持するベータ版ソフトウェアであり、多額の資金に使用しないよう上流が推奨しています。
* **`user`**：デフォルトでは各インスタンスは systemd の `DynamicUser` として実行されます。他のサービスがインスタンスのファイルを読み取る必要がある場合に限り、ユーザーを固定してください。
* RPC の待ち受け先がループバック以外のアドレスで、クッキー認証を無効にすると、RPC が認証されずネットワークから到達可能になるという警告がビルド時に表示されます。

## セキュリティ強化の対象

すべてのサービスで、共通のセキュリティ強化設定（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を使い、各行には説明コメントがあります。要点として、サービスが書き込めるのは専用の状態ディレクトリだけです。`/home` と `/root` は見えず、権限を持たずに起動し、権限の取得もできません。カーネル設定値、モジュール、ログにはアクセスできず、開けるのは IPv4 と IPv6 のソケットだけです。各モジュールは CI で VM テストとしても起動されます。

## 信頼するもの

プロジェクトの [SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md) には、この点が非常に率直に書かれています。ここからノードを実行する前に読む価値があります。

* **監査済みではなく、バージョンを固定しています。** 各パッケージではタグまたはコミットとソースツリーのハッシュに加え、ベンダー依存関係のハッシュも固定しています。そのため、タグが移動したり tarball が変更されたりすると、別の内容がビルドされるのではなくビルドが失敗します。ただし、パッケージング時に上流のコードをレビューするわけではありません。
* **署名付きの上流タグがある場合は検証します。** 現時点では Zinder と lightwalletd-rs が対象です。他の上流プロジェクトはバイナリに署名するか、何も署名していません。そのため、それらでは固定後にソースが変更されていないことは確認できますが、メンテナーが公開したものかどうかは確認できません。
* **既知の脆弱な依存関係は一覧に載せますが、パッチは適用しません。** 毎日の `cargo-audit` と `govulncheck` の実行で、各上流プロジェクトのロックファイルにあるアドバイザリーを報告します。理由とレビュー日を記した、許容済みの項目は [`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt) にあります。
* **上流のテストスイートは実行しません**（稼働中のピアとチェーン状態が必要なためです）。各バイナリを1度実行し、各モジュールを VM で起動します。
* **バイナリキャッシュでは CI がビルドしたものを提供します。** `main` へのプッシュで実行される CI だけが書き込みでき、プルリクエストとフォークからは書き込めません。キャッシュされたバイナリがスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドし（`nix build --rebuild`）、比較してください。
* **報告先。** パッケージングの問題は zcash.nix リポジトリのセキュリティアドバイザリーに報告してください。Zebra、Zallet、Zaino、または他のパッケージ対象プロジェクトの脆弱性は、zcash.nix ではなく上流に報告してください。

## よくある間違い

* **`nixConfig` を有効にするとキャッシュも有効になると思い込むこと。** 信頼されていない Nix ユーザーの場合、`--accept-flake-config` は通知なしに無視され、最初に気づくのはコンパイルに非常に長い時間がかかったときです。代わりに `services.zcash.binaryCache.enable`（または独自の `nix.settings`）を使ってください。
* **ノードだけを実行してライトウォレットが接続できると思い込むこと。** Zaino、Zinder の lightwalletd アダプター、または lightwalletd を隣に追加してください。
* **接続問題を解決するために RPC を公開すること。** RPC は `127.0.0.1` に留め、`node` を設定して同じホスト上でインデクサーを実行してください。`openFirewall` が RPC ポートを開くことはありません。
* **ヘルスアドレスを設定せずにウォッチドッグを有効にすること。** `settings.health.listen_addr` が設定されるまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンだと考えること。** Zinder はアルファ版、Zallet はベータ版、Ztreamer は未リリースのスナップショットです。バージョンを固定すると再現可能になりますが、安定版になるわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と、利用できる実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntu で手作業により設定する、同種の systemd サンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebra からフォークされた2つ目のノード実装
* [Zaino](/zcash-tech/zaino) と [Zinder](/zcash-tech/zinder) - zcash.nix でノードの隣に実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットが問い合わせるサーバー
* [移行ガイド：zcashd から zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) へ - 廃止された zcashd からの移行

## さらに詳しく知るには

* [GitHub](https://github.com/cypherpunktech/zcash.nix) 上の zcash.nix - README、CONTRIBUTING、SECURITY
* [NixOS の全オプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS マニュアル：フレークとモジュール](https://nixos.org/manual/nixos/stable/)
