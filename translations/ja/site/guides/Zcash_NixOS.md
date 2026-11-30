<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NixOSでZcashサービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージとNixOSモジュールのセットで、[Cypherpunk](https://cypherpunk.com/)がMITライセンスで公開しています。すべてのパッケージは、固定された上流のタグまたはコミットからビルドされ、すべてのサービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、手動ビルドやユーザーアカウント、手書きのサービスファイルを用意しなくても、数行の設定でフルノードとその隣のインデクサーを動かせます。

## 要約

* 1つのフレークで`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを提供します。`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに、固定されたソースからビルドされます。
* NixOSでは、`services.zcash.<service>.<name>`で1つのインスタンスを宣言できます。それぞれに専用のsystemdユニット`<service>-<name>`、専用の状態ディレクトリ`/var/lib/<service>-<name>`、専用のユーザーが割り当てられます。メインネットとテストネットのノードを並行して実行できます。
* 各サービス用に一度設定された各ユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化が施されています。RPCはCookie認証を使ってlocalhost上に留まり、`openFirewall`が開くのはピアツーピアポートだけです。
* 同じホスト上で、ノードの後にインデクサーを起動できます。ノードのRPC応答後に起動し、systemd経由でノードのCookieを読み取るため、2つのサービスは別々のユーザーで動作します。
* オプションのバイナリキャッシュを使うと、コンパイルにかかる時間を何時間も短縮できます。利用する場合は、プロジェクトのCIを信頼することになります。使わない場合は、すべてソースからビルドされます。

## パッケージ内容

2026年11月18日時点で`main`に固定されているバージョンです。上流でリリースがあるたびにプロジェクトが更新します（11月17日だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4がリリースされました）。現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリ |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサー兼ライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakuraノードを組み込んだライトウォレットサーバー | 不安定版スナップショット（2026年11月17日） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットに代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向けの支払い仲介サービス | 不安定版スナップショット（2026年7月21日） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照）。

## インストールせずにバイナリを試す

Nixをインストールして（フレークを有効にして）いれば、リポジトリから任意のパッケージを直接実行できます。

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

RPCをlocalhost上で動かすZebraメインネットノードの設定例です。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード専用のTOMLファイルとして書き出されるため、[Zebrabook](https://zebra.zfnd.org)のすべてのオプションが使えます。Zakuraも`services.zcash.zakura.<name>`で同じように動作します。隣にテストネットノードを追加するには、`settings.network.network = "Testnet"`と別のRPCポートを指定して、2つ目のインスタンスを追加してください。

`sudo systemctl status zebra-mainnet`と`journalctl -u zebra-mainnet -f`で動作状況を確認できます。

## ライトウォレット用のインデクサーを追加する

ノードだけではライトウォレットにサービスを提供できません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照）。上記のノードの後にZainoを起動できます。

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

`node`を設定すると、ノードのRPCが応答した後にZainoユニットが起動し、ノードの再起動時には再起動します。また、systemdが認証情報として渡すノードのRPC Cookieを使って認証します。lightwalletdとlightwalletd-rsにもそれぞれ専用のモジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書と鍵がないとビルドできません（`tls.certFile`、`tls.keyFile`）。`insecureNoTLS`スイッチはありますが、独自のドキュメントでは、ウォレットがビューイングキーのクエリパターンをこの接続経由で送信すると警告しています。そのため、同じホスト上のTLS終端リバースプロキシの背後で使うか、テスト時にのみ使用してください。

オプションの全一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`**を指定すると、`cypherpunktech.cachix.org`がサブスティテューターとして追加されます。指定しない場合、Zebraだけでもコンパイルに30分以上かかることがあります。フレーク独自の`nixConfig`は、Nixが信頼していないユーザーには黙って無視されるため、モジュールは`nix.settings`経由で追加します。デフォルトでは無効なので、モジュールをインポートしただけで信頼のルートが追加されることはありません。
* **`zakura.<name>.snapshot.enable`**を指定すると、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について、その公開者を信頼します。ネットワークから同期するノードは、その履歴を検証します。ダウンロードデータは展開前に状態データの隣に置かれるため、ディスクには一時的に両方を保存する空き容量が必要です。
* **`zakura.<name>.watchdog.enable`**を指定すると、実行中なのにチェーンの追跡を停止したノードを再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`を設定する必要があります。また、ノードが一度準備完了になってから動作するため、ジェネシスから同期しているノードがループ状に再起動することはありません。`watchdog.stallAfter`（デフォルトは1800秒）で、`/ready`が再起動前に失敗し続ける時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**を`true`に設定しないと、Zalletモジュール自体をビルドできません。Zalletは支出鍵を保持するベータ版ソフトウェアであり、多額の資金には使用しないよう上流が推奨しています。
* **`user`**：デフォルトでは、各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読み取る必要がある場合に限り、固定ユーザーを設定してください。
* Cookie認証を無効にした状態で、ループバック以外のアドレスでRPCを待ち受けるようにすると、RPCが認証されずネットワークから到達可能になるという警告がビルド時に表示されます。

## セキュリティ強化の内容

すべてのサービスに、各行の説明コメント付きの共通のセキュリティ強化設定（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）が適用されています。要点として、サービスが書き込めるのは自身の状態ディレクトリだけで、`/home`と`/root`は見えません。ケイパビリティを持たずに起動し、追加取得もできません。また、カーネルの調整項目、モジュール、ログにはアクセスできず、開けるのはIPv4およびIPv6のソケットだけです。さらに、各モジュールはCIでVMテストとして起動されます。

## 信頼する対象

プロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)ではこの点が率直に説明されているため、ここからノードを実行する前に読むことをお勧めします。

* **固定されていますが、監査はされていません。**各パッケージでは、タグまたはコミットとソースツリーのハッシュに加え、ベンダー依存関係のハッシュも固定しています。そのため、タグが別の内容に移動したりtarballが変更されたりすると、別のものをビルドする代わりにビルドが失敗します。ただし、パッケージ化の過程で上流コードをレビューすることはありません。
* **上流の署名付きタグがある場合は検証します。**現時点ではZinderとlightwalletd-rsが対象です。それ以外の上流プロジェクトはバイナリに署名するか、何も署名しません。そのため、これらについて固定によって証明できるのは、固定後にソースが変更されていないことだけであり、メンテナーに由来することではありません。
* **既知の脆弱な依存関係は一覧に記載しますが、パッチは適用しません。**毎日の`cargo-audit`と`govulncheck`の実行で、各上流プロジェクトのロックファイルにある勧告を報告します。理由とレビュー日を添えて受け入れたものは[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)に記載されています。
* **上流のテストスイートは実行しません**（稼働中のピアとチェーン状態が必要なためです）。各バイナリは1回実行し、各モジュールはVMで起動します。
* **バイナリキャッシュが提供するのはCIがビルドしたものです。**`main`へのプッシュ時に動くCIだけがキャッシュに書き込めます。プルリクエストやフォークからは書き込めません。キャッシュ内のバイナリがスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルド（`nix build --rebuild`）して比較してください。
* **報告先。**パッケージ化の問題は、zcash.nixリポジトリのセキュリティアドバイザリーに報告してください。Zebra、Zallet、Zaino、または他のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなく上流に報告してください。

## よくある間違い

* **`nixConfig`を指定すればキャッシュが有効になると思い込む。**Nixで信頼されていないユーザーの場合、`--accept-flake-config`は黙って無視され、最初に気づくのはコンパイルに非常に長い時間がかかることです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使ってください。
* **ノードだけを実行して、ライトウォレットが接続できると思い込む。**隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を解決するためにRPCを公開する。**RPCは`127.0.0.1`上に保ち、`node`を設定して同じホスト上でインデクサーを実行してください。`openFirewall`はRPCポートを意図的に開きません。
* **ヘルスアドレスを設定せずにウォッチドッグを有効にする。**`settings.health.listen_addr`を設定するまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンとみなす。**Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定によって再現可能になりますが、安定性が保証されるわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と、利用できる実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntuで手動設定する、同種のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebraからフォークされた、2つ目のノード実装
* [Zaino](/zcash-tech/zaino)と[Zinder](/zcash-tech/zinder) - zcash.nixでノードの隣に実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリするサーバー
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - 廃止されたzcashdからの移行

## 詳細情報

* [zcash.nix on GitHub](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、SECURITY
* [All NixOS options](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOS manual: flakes and modules](https://nixos.org/manual/nixos/stable/)
