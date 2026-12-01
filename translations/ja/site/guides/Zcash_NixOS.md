<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOSでZcashのサービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashのノード（node）スタック向けのNixパッケージとNixOSモジュールのセットです。[Cypherpunk](https://cypherpunk.com/)がMITライセンスで公開しています。各パッケージは固定された開発元のタグまたはコミットからビルドされ、各サービスはサンドボックス化されたsystemdユニットとして動作します。NixOSでは、インデクサーを併設したフルノード（full node）を、手動でのビルド、ユーザーアカウントの作成、サービスファイルの手書きではなく、数行の設定で用意できます。

## 要点

* 1つのflakeで、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを利用できます。`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに、固定されたソースからビルドされます。
* NixOSでは、`services.zcash.<service>.<name>`で1つのインスタンスを宣言できます。インスタンスごとにsystemdユニット`<service>-<name>`、状態ディレクトリ`/var/lib/<service>-<name>`、ユーザーが用意されます。メインネットとテストネットのノードを並行して実行できます。
* 各ユニットには、[強化されたZebraフルノード](/guides/hardened-zebrad)のガイドと同種のsystemdサンドボックス設定が、すべてのサービスに共通して適用されます。RPCはクッキー認証を使ってローカルホスト上で動作し、`openFirewall`が開くのはピアツーピア用ポートだけです。
* インデクサーは同じホスト上のノードに追従できます。ノードのRPCが応答してから起動し、systemdを通じてノードのクッキーを読み取るため、両者は別々のユーザーで動作できます。
* オプションのバイナリーキャッシュを使うと、コンパイルにかかる時間を何時間も節約できます。利用する場合は、このプロジェクトのCIを信頼することになります。利用しない場合は、すべてソースからビルドされます。

## 含まれるパッケージ

18年2026月時点で、`main`に固定されているバージョンです。開発元の新しいリリースに合わせて更新されます（17月7.1.0日だけでも、Zebra、1.8.9月0.16.4日にはZakura、Zinderが更新されました）。現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 概要 | 固定バージョン | バイナリー |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)のフルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサーとライトウォレット用サーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakuraノードを内蔵したライトウォレット用サーバー | 不安定版のスナップショット（17年2026月） | `ztreamerd` |
| `lightwalletd` | Go製のライトクライアント（light client）用サーバー（[ライトウォレット用ノード](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustのライトクライアント用サーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレット（wallet）に代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402とMPPの支払い（payment）を仲介するサービス | 不安定版のスナップショット（21年2026月） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[フルノード](/zcash-tech/full-nodes)を参照）。

## インストールせずにバイナリーを試す

Nixをインストールし、flakesを有効にしていれば、リポジトリから任意のパッケージを直接実行できます。

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOSでノードを実行する

システムのflakeにこのflakeを入力として追加し、モジュールをインポートします。

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPCをローカルホストで動かすZebraのメインネットノードは、次のように設定します。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード専用のTOMLファイルとして出力されるため、[Zebraの解説書](https://zebra.zfnd.org)に記載されたすべてのオプションを利用できます。Zakuraも`services.zcash.zakura.<name>`の下で同様に動作します。テストネットノードを併設するには、`settings.network.network = "Testnet"`と別のRPCポートを指定した2つ目のインスタンスを追加します。

`sudo systemctl status zebra-mainnet`と`journalctl -u zebra-mainnet -f`で動作を確認できます。

## ライトウォレット用のインデクサーを追加する

ノード単体ではライトウォレットにサービスを提供できません（[ライトウォレット用ノード](/zcash-tech/lightwallet-nodes)を参照）。Zainoは、上記のノードに追従できます。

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

`node`を設定すると、ZainoユニットはノードのRPCが応答した後に起動し、ノードの再起動時に再起動します。認証には、systemdが認証情報として渡すノードのRPCクッキーを使います。lightwalletdとlightwalletd-rsには、それぞれ専用のモジュール（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）があります。TLS証明書と鍵（`tls.certFile`、`tls.keyFile`）がなければビルドできません。`insecureNoTLS`という切り替え設定もありますが、そのドキュメントは、ウォレットが接続を通じてビューイングキー（viewing key）の照会パターンを送信すると警告しています。この設定は、同じホスト上でTLSを終端するリバースプロキシの背後か、テストでのみ使用してください。

すべてのオプションは[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)に記載されています。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`**は、`cypherpunktech.cachix.org`を代替取得元として追加します。これを使わない場合、Zebraだけでもコンパイルに30分以上かかることがあります。Nixが信頼していないユーザーの場合、flake自体の`nixConfig`は通知なく無視されるため、モジュールは`nix.settings`を通じて追加します。デフォルトでは無効なので、モジュールをインポートするだけで信頼の起点が追加されることはありません。
* **`zakura.<name>.snapshot.enable`**は、ジェネシスから同期する代わりに、公開されたチェーン（chain）状態のスナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について公開者を信頼します。ネットワークから同期するノードは、その履歴を検証します。ダウンロードしたファイルは展開前に状態ディレクトリの隣に置かれるため、ディスクには一時的に両方を保存する空き容量が必要です。
* **`zakura.<name>.watchdog.enable`**は、実行中でもチェーンへの追従が止まったノードを再起動します。`/ready`のヘルスエンドポイントを定期的に確認するため、`settings.health.listen_addr`の設定が必要です。また、ノードが1度準備完了になってから動作するため、ジェネシスから同期中のノードが繰り返し再起動されることはありません。`watchdog.stallAfter`（デフォルトは1800秒）で、`/ready`の失敗が何秒続いたら動作するかを設定します。
* **`services.zcash.zallet.acceptBetaRisk`**を`true`に設定しない限り、Zalletモジュールはビルドされません。Zalletは支出鍵（spending key）を保持するベータ版ソフトウェアであり、開発元は多額の資金に使用しないよう勧めています。
* **`user`**：デフォルトでは、各インスタンスはsystemdの`DynamicUser`として動作します。別のサービスがインスタンスのファイルを読み取る必要がある場合に限り、固定ユーザーを設定してください。
* RPCがループバック以外のアドレス（address）で待ち受けている状態でクッキー認証を無効にすると、RPCが認証なしでネットワークからアクセス可能になるというビルド警告が表示されます。

## セキュリティ強化の対象

すべてのサービスに、各行の説明コメントが付いた共通のセキュリティ強化設定（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）が適用されます。要するに、サービスが書き込めるのは自身の状態ディレクトリだけで、`/home`と`/root`は見えません。権限を持たずに起動し、後から取得することもできません。カーネルの設定値、モジュール、ログにはアクセスできず、開けるソケットはIPv4とIPv6に限られます。各モジュールについても、CIのVMテストで起動を確認します。

## 何を信頼することになるか

このプロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)は、この点を率直に説明しています。このプロジェクトからノードを実行する前に読んでください。

* **固定されていますが、監査はされていません。** 各パッケージでは、タグまたはコミット、ソースツリーのハッシュ、取り込まれた依存関係のハッシュを固定しています。そのため、タグが移動したりアーカイブが変更されたりすると、別のものをビルドする代わりにビルドが失敗します。このパッケージ化の過程では、開発元のコードをレビューしていません。
* **開発元の署名付きタグがある場合は検証します。** 現在の対象はZinderとlightwalletd-rsです。それ以外の開発元はバイナリーに署名するか、署名を行っていません。そのため、ソースの固定によって証明できるのは、固定後にソースが変わっていないことだけであり、保守担当者から提供されたことではありません。
* **脆弱性が判明している依存関係は列挙され、修正はされません。** 毎日実行される`cargo-audit`と`govulncheck`は、各開発元のロックファイルに含まれる依存関係についてアドバイザリーを報告します。受け入れたものは、理由とレビュー日とともに[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)に記載されています。
* **開発元のテストスイートは実行されません**（稼働中のピアとチェーン状態が必要なためです）。各バイナリーは1度実行され、各モジュールはVMで起動されます。
* **バイナリーキャッシュはCIでビルドしたものを提供します。** キャッシュに書き込めるのは、`main`へのプッシュで動くCIだけです。プルリクエストやフォークからは書き込めません。キャッシュされたバイナリーがスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルド（`nix build --rebuild`）して比較してください。
* **報告先。** パッケージ化に関する問題は、zcash.nixリポジトリのセキュリティアドバイザリーに報告してください。Zebra、Zallet、Zaino、その他のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなく、それぞれの開発元に報告してください。

## よくある間違い

* **`nixConfig`でキャッシュが有効になると思い込むこと。** 信頼されていないNixユーザーの場合、`--accept-flake-config`は通知なく無視され、最初に気付く兆候はコンパイルに非常に長い時間がかかることです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使用してください。
* **ノードだけを実行し、ライトウォレットが接続できると思い込むこと。** Zaino、Zinderのlightwalletdアダプター、またはlightwalletdを併設してください。
* **接続の問題を解決するためにRPCを公開すること。** RPCは`127.0.0.1`で動作させ、`node`を設定したインデクサーを同じホストで実行してください。`openFirewall`がRPCポートを開くことはありません。
* **ヘルスチェック用アドレスを設定せずにウォッチドッグを有効にすること。** `settings.health.listen_addr`を設定するまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンと受け取ること。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。バージョンの固定によって再現可能にはなりますが、安定性が保証されるわけではありません。

## 関連ページ

* [フルノード](/zcash-tech/full-nodes) - フルノードの役割と、利用できる実装
* [強化されたZebraフルノード](/guides/hardened-zebrad) - Ubuntuで手動設定する、同種のsystemdサンドボックス
* [Zakuraノード](/zcash-tech/zakura-node) - Zebraからフォークされた2つ目のノード実装
* [Zaino](/zcash-tech/zaino)と[Zinder](/zcash-tech/zinder) - zcash.nixでノードと併設できるインデクサー
* [ライトウォレット用ノード](/zcash-tech/lightwallet-nodes) - ライトウォレットが照会するサーバー
* [移行ガイド：zcashdからzebrad/Zalletへ](/guides/migration-guide-zcashd-to-zebrad-zallet) - 廃止されたzcashdからの移行

## 詳しく知るには

* [GitHub上のzcash.nix](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、SECURITY
* [すべてのNixOSオプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：flakesとモジュール](https://nixos.org/manual/nixos/stable/)
