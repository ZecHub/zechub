<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NixOSでZcashサービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージとNixOSモジュールのセットで、[Cypherpunk](https://cypherpunk.com/)がMITライセンスで公開しています。各パッケージは、固定された上流タグまたはコミットからビルドされ、各サービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、フルノードとその隣で動くインデクサーを、手動ビルドやユーザーアカウントの作成、サービスファイルの手書きの代わりに、数行の設定で用意できます。

## 要約

* 1つのflakeで、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを提供します。`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに、固定されたソースからビルドされます。
* NixOSでは、`services.zcash.<service>.<name>`でインスタンスを1つ宣言します。独自のsystemdユニット`<service>-<name>`、独自の状態ディレクトリ`/var/lib/<service>-<name>`、独自のユーザーが用意されます。MainnetノードとTestnetノードを並行して実行できます。
* 各サービスに同じ設定を1度ずつ記述し、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化を各ユニットに適用します。RPCはCookie認証を使ってlocalhost上に留まり、`openFirewall`が開くのはピアツーピアポートだけです。
* 同じホスト上で、ノードの後にインデクサーを起動できます。ノードのRPC応答後に起動し、systemd経由でノードのCookieを読み取るため、2つのサービスは別々のユーザーで動作します。
* 任意のバイナリーキャッシュを使うと、コンパイルにかかる時間を大幅に短縮できます。利用する場合はプロジェクトのCIを信頼することになります。利用しない場合は、すべてソースからビルドされます。

## パッケージの内容

2026年11月18日時点で`main`に固定されているバージョンです。上流でリリースがあるとプロジェクトが更新します（11月17日だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4に更新）。現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリー |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサー兼ライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakuraノードを組み込んだライトウォレットサーバー | 不安定なスナップショット（2026年11月17日） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットに代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向け支払い仲介サービス | 不安定なスナップショット（2026年7月21日） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照）。

## インストールせずにバイナリーを試す

Nixがインストール済みで（flakesが有効な状態であれば）、リポジトリから任意のパッケージを直接実行できます。

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOSでノードを実行する

flakeを入力として追加し、システムflakeにそのモジュールをインポートします。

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

これによりユニット`zebra-mainnet`が作成され、状態は`/var/lib/zebra-mainnet`に保存されます。`settings`はノード専用のTOMLファイルとして書き出されるため、[Zebra book](https://zebra.zfnd.org)にあるすべてのオプションを使用できます。Zakuraも`services.zcash.zakura.<name>`で同様に動作します。隣にTestnetノードを追加するには、`settings.network.network = "Testnet"`と異なるRPCポートを指定して、2つ目のインスタンスを追加してください。

`sudo systemctl status zebra-mainnet`と`journalctl -u zebra-mainnet -f`で動作状況を確認できます。

## ライトウォレット用のインデクサーを追加する

ノードだけではライトウォレットにサービスを提供できません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照）。上記のノードにZainoを追加できます。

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

`node`を設定すると、ZainoユニットはノードのRPCが応答してから起動し、ノードの再起動時に再起動します。また、systemdが認証情報として渡すノードのRPC Cookieを使って認証します。lightwalletdとlightwalletd-rsにもそれぞれ専用のモジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書と鍵がないとビルドできません（`tls.certFile`、`tls.keyFile`）。`insecureNoTLS`スイッチもありますが、独自のドキュメントでは、ウォレットがビューイングキーのクエリパターンをその接続経由で送信すると警告しています。そのため、同じホスト上のTLS終端リバースプロキシの背後で使うか、テスト用途に限ってください。

オプションの一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`**は`cypherpunktech.cachix.org`をサブスティテューターとして追加します。これがない場合、Zebraだけでもコンパイルに30分以上かかることがあります。このモジュールは`nix.settings`経由で追加します。Nixが信頼していないユーザーでは、flake独自の`nixConfig`が無視されるためです。既定ではオフなので、モジュールをインポートしても、それだけで信頼の起点が追加されることはありません。
* **`zakura.<name>.snapshot.enable`**を使うと、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について公開者を信頼します。ネットワークから同期するノードは、その履歴を検証します。ダウンロードしたファイルは展開前に状態ディレクトリの隣に置かれるため、その分の容量も一時的に必要です。
* **`zakura.<name>.watchdog.enable`**は、実行中のノードがチェーンの追跡を停止した場合に再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`の設定が必要です。また、ノードが1度正常に起動してからのみ動作するため、ジェネシスから同期中のノードがループで再起動されることはありません。`watchdog.stallAfter`（既定値は1800秒）で、`/ready`が再起動前に失敗し続ける時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**には`true`を設定しないと、Zalletモジュールをビルドできません。Zalletは支出鍵を保持するベータ版ソフトウェアであり、多額の資金に使わないよう上流が勧告しています。
* **`user`**：既定では各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがそのインスタンスのファイルを読み取る必要がある場合に限り、固定ユーザーを設定してください。
* Cookie認証をオフにして、RPCがループバック以外のアドレスで待ち受ける場合、ビルド時にRPCが未認証でネットワークから到達可能になるという警告が表示されます。

## セキュリティ強化の内容

すべてのサービスに共通のセキュリティ強化設定（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）があり、各行には説明コメントが付いています。要点は、サービスが書き込めるのは専用の状態ディレクトリだけであること、`/home`と`/root`が見えないこと、ケイパビリティなしで起動して追加もできないこと、カーネルのチューナブル設定、モジュール、ログにアクセスできないこと、IPv4およびIPv6ソケットだけを開けることです。各モジュールはCIでVMテストも実行されます。

## 信頼するもの

プロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)には、この点が率直に書かれています。そこからノードを実行する前に読んでおく価値があります。

* **監査済みではなく、バージョンを固定しています。** 各パッケージでは、タグまたはコミットとソースツリーのハッシュに加え、ベンダー化された依存関係のハッシュも固定します。そのため、タグが移動したりtarballが変更されたりすると、別のものをビルドする代わりにビルドが失敗します。パッケージ化の際に上流コードをレビューすることはありません。
* **署名済みの上流タグが存在する場合は検証します。** 現時点ではZinderとlightwalletd-rsが対象です。その他の上流プロジェクトではバイナリーに署名するか、何も署名しません。そのため、バージョン固定で証明できるのは固定後にソースが変わっていないことだけであり、保守担当者が公開したものだとは証明できません。
* **既知の脆弱な依存関係は一覧にしますが、パッチは適用しません。** 毎日の`cargo-audit`と`govulncheck`の実行で、各上流プロジェクトのロックファイルにあるセキュリティ勧告を報告します。理由とレビュー日を添えて受け入れたものは[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)に記載されています。
* **上流のテストスイートは実行しません**（稼働中のピアとチェーン状態が必要なためです）。各バイナリーは1度実行し、各モジュールはVMで起動します。
* **バイナリーキャッシュにはCIがビルドしたものが保存されます。** `main`へのプッシュ時に実行されるCIだけが書き込み可能です。プルリクエストやフォークからは書き込めません。キャッシュ済みバイナリーがスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドし（`nix build --rebuild`）、比較してください。
* **報告先。** パッケージ化の問題は、zcash.nixリポジトリのセキュリティ勧告として報告してください。Zebra、Zallet、Zaino、その他パッケージ化されているプロジェクトの脆弱性は、zcash.nixではなく上流に報告してください。

## よくある間違い

* **`nixConfig`でキャッシュが有効になると思い込むこと。** 信頼されていないNixユーザーでは`--accept-flake-config`が無視されるため、最初に気付くのはコンパイルに非常に長い時間がかかることです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使ってください。
* **ノードだけを実行してライトウォレットが接続できると思い込むこと。** Zaino、Zinderのlightwalletdアダプター、またはlightwalletdを隣に追加してください。
* **接続の問題を解決するためにRPCを公開すること。** RPCは`127.0.0.1`上に留め、`node`を設定して同じホスト上でインデクサーを実行してください。`openFirewall`はRPCポートを意図的に開きません。
* **ヘルスアドレスなしでウォッチドッグを有効にすること。** `settings.health.listen_addr`を設定するまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンだと見なすこと。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。バージョン固定で再現性は確保できますが、安定性が保証されるわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と利用可能な実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntuで手動設定する、同種のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebraからフォークされた2つ目のノード実装
* [Zaino](/zcash-tech/zaino)と[Zinder](/zcash-tech/zinder) - zcash.nixでノードの隣に実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットが問い合わせるサーバー
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - 廃止されたzcashdからの移行

## さらに詳しく知るには

* [zcash.nix on GitHub](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、SECURITY
* [NixOSの全オプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：flakesとモジュール](https://nixos.org/manual/nixos/stable/)
