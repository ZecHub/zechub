<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS（zcash.nix）でZcashサービスを実行する

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージおよびNixOSモジュールのセットです。[Cypherpunk](https://cypherpunk.com/)がMITライセンスのもとで公開しています。すべてのパッケージは固定された上流タグまたはコミットからビルドされ、すべてのサービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、インデクサーを併設したフルノードは、手動ビルド、ユーザーアカウント、手書きのサービスファイルではなく、数行の設定で構成できます。

## 要約

* 1つのflakeで、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを利用できます。これらは`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに固定されたソースからビルドされます。
* NixOSでは、`services.zcash.<service>.<name>`が1つのインスタンスを宣言します。専用のsystemdユニット`<service>-<name>`、専用の状態ディレクトリー`/var/lib/<service>-<name>`、専用のユーザーを持ちます。MainnetノードとTestnetノードは並行して実行できます。
* ユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化が、各サービス用に1度記述されています。RPCはCookie認証によりlocalhost上にとどまり、`openFirewall`はピアツーピアポートのみを開放します。
* インデクサーは同一ホスト上のノードを追跡できます。ノードのRPCが応答した後に起動し、systemd経由でノードのCookieを読み取るため、両者は別々のユーザーを維持します。
* 任意のバイナリーキャッシュにより、コンパイル時間を数時間節約できます。これを利用するには、プロジェクトのCIを信頼する必要があります。利用しない場合、すべてがソースからビルドされます。

## パッケージ化されているもの

`main`時点（18年2026月）の固定バージョンです。プロジェクトは上流リリースに合わせて更新します（17月だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4）。現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリー |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサーおよびライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | 組み込みZakuraノードを備えたライトウォレットサーバー | 不安定なスナップショット（17年2026月） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットに代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向けの支払い支援ツール | 不安定なスナップショット（21年2026月） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照してください）。

## インストールせずにバイナリーを試す

Nixをインストール済みであれば（flakesを有効化）、任意のパッケージをリポジトリーから直接実行できます。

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

RPCをlocalhostに配置したZebraMainnetノードの例です。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード独自のTOMLファイルとして書き出されるため、[Zebra book](https://zebra.zfnd.org)のすべてのオプションをそこで利用できます。Zakuraも`services.zcash.zakura.<name>`の下で同様に動作します。並設するTestnetノードには、`settings.network.network = "Testnet"`と異なるRPCポートを指定して2つ目のインスタンスを追加してください。

`sudo systemctl status zebra-mainnet`および`journalctl -u zebra-mainnet -f`で動作状況を確認できます。

## ライトウォレット用のインデクサーを追加する

ノード単体ではライトウォレットを提供しません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください）。Zainoは上記のノードを追跡できます。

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

`node`を設定すると、ZainoユニットはノードのRPCが応答してから起動し、ノードの再起動時に再起動され、systemdが認証情報として渡すノードのRPC Cookieで認証します。lightwalletdおよびlightwalletd-rsには、それぞれ専用モジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書と鍵（`tls.certFile`、`tls.keyFile`）がなければビルドされません。`insecureNoTLS`スイッチは存在しますが、そのドキュメント自体が、ウォレットがその接続を介してビューイングキー（viewing key）のクエリーパターンを送信すると警告しています。そのため、同一ホスト上でTLSを終端するリバースプロキシの背後、またはテスト時にのみ使用してください。

全オプションの一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておくべきオプション

* **`services.zcash.binaryCache.enable`**は、`cypherpunktech.cachix.org`を代替サーバーとして追加します。これがなければ、Zebraだけでもコンパイルに30分以上かかる場合があります。このモジュールは、Nixが信頼しないユーザーではflake独自の`nixConfig`が暗黙に無視されるため、`nix.settings`を通じて追加します。既定では無効であるため、モジュールをインポートしても、それだけで信頼ルートが追加されることはありません。
* **`zakura.<name>.snapshot.enable`**は、ジェネシスから同期する代わりに公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、含まれる履歴についてスナップショットの発行者を信頼します。ネットワークから同期するノードはそれを検証します。ダウンロードは展開前に状態の隣へ置かれるため、ディスクには両方を同時に保持できる空き容量が必要です。
* **`zakura.<name>.watchdog.enable`**は、実行中でありながらチェーンの追跡を停止したノードを再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`を設定する必要があります。また、ノードが一度準備完了になった後にのみ動作するため、ジェネシスから同期するノードが再起動ループに入ることはありません。`watchdog.stallAfter`（既定値1800秒）は、最初に`/ready`が失敗し続ける必要のある時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**は、Zalletモジュールをビルドするには`true`に設定する必要があります。Zalletは支出鍵を保持するベータソフトウェアであり、上流は多額の資金への使用を勧めていません。
* **`user`**：既定では、各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読む必要がある場合にのみ、固定ユーザーを設定してください。
* RPCがループバック以外のアドレスで待ち受けている状態でCookie認証を無効にすると、RPCが認証されておらずネットワークから到達可能であると、ビルド時に警告されます。

## ハードニングの対象範囲

すべてのサービスは、各行を説明するコメント付きの1つのハードニングブロック（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を共有します。要するに、サービスは自身の状態ディレクトリーにのみ書き込め、`/home`と`/root`は見えず、権限なしで開始され、それを取得することもできません。カーネルチューナブル、モジュール、ログへのアクセスは制限され、IPv4およびIPv6ソケットのみを開けます。各モジュールはCIでVMテストとしても起動されます。

## 信頼する対象

プロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)はこの点を非常に率直に説明しており、そこからノードを実行する前に読む価値があります。

* **監査済みではなく、固定済みです。** 各パッケージはタグまたはコミットとそのソースツリーのハッシュに加え、ベンダー依存関係のハッシュを固定します。そのため、移動したタグや変更されたtarballは、別のものをビルドするのではなくビルドに失敗します。パッケージ化では上流コードをレビューしません。
* **上流の署名付きタグは、存在する場合に検証されます。** 現在はZinderとlightwalletd-rsが対象です。他の上流はバイナリーに署名するか、何も署名しません。そのため、それらに対する固定は、固定後にソースが変更されていないことを示すものであり、メンテナー由来であることを示すものではありません。
* **既知の脆弱な依存関係は、パッチ適用ではなく一覧化されます。** 毎日の`cargo-audit`および`govulncheck`実行により、各上流独自のロックファイルにある勧告が報告されます。理由とレビュー日を含む受け入れ済み項目は、[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)にあります。
* **上流のテストスイートは実行されません**（ライブのピアとチェーン状態が必要なためです）。各バイナリーは1度実行され、各モジュールはVMで起動されます。
* **バイナリーキャッシュはCIがビルドしたものを提供します。** `main`へのプッシュ時のCIのみが書き込めます。プルリクエストとフォークは書き込めません。キャッシュされたバイナリーは、必ずしもスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドし（`nix build --rebuild`）、比較してください。
* **報告先。** パッケージ化の問題はzcash.nixリポジトリーのセキュリティ勧告に報告してください。Zebra、Zallet、Zaino、またはその他のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなく上流に報告してください。

## よくある間違い

* **`nixConfig`でキャッシュが有効になると期待すること。** 信頼されていないNixユーザーでは、`--accept-flake-config`は暗黙に無視されます。最初の兆候は非常に長いコンパイルです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使用してください。
* **ノードだけを実行し、ライトウォレットが接続できると期待すること。** その隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を直すためにRPCを公開すること。** RPCは`127.0.0.1`上に維持し、`node`を設定した同一ホスト上でインデクサーを実行してください。`openFirewall`は意図的にRPCポートを決して開放しません。
* **ヘルスアドレスなしでウォッチドッグを有効にすること。** `settings.health.listen_addr`が設定されるまで、モジュールはエラーで停止します。
* **固定バージョンを推奨とみなすこと。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定により再現可能にはなりますが、安定するわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの機能と、利用可能な実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntu上で手動設定する、同種のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebraからフォークされた、2つ目のノード実装
* [Zaino](/zcash-tech/zaino)および[Zinder](/zcash-tech/zinder) - zcash.nixがノードの隣で実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリーするサーバー
* [Migration Guide: zcashd to zebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet) - 廃止されたzcashdから移行する方法

## どこで詳しく学べますか？

* [GitHub上のzcash.nix](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、SECURITY
* [すべてのNixOSオプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：flakesとモジュール](https://nixos.org/manual/nixos/stable/)
