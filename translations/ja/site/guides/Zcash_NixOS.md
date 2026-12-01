<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOSでZcashサービス（Services）を実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノード（node）スタック向けのNixパッケージおよびNixOSモジュールの集合であり、[Cypherpunk](https://cypherpunk.com/)がMITライセンスの下で公開しています。すべてのパッケージは固定されたアップストリームのタグまたはコミットからビルドされ、すべてのサービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、インデクサーを隣接して備えたフルノードは、手動ビルド、ユーザーアカウント、手書きのサービスファイルではなく、数行の設定で構成できます。

## 要約

* 1つのflakeで、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、およびzpayを提供します。これらは`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けに固定されたソースからビルドされます。
* NixOSでは、`services.zcash.<service>.<name>`が1つのインスタンスを宣言します。専用のsystemdユニット`<service>-<name>`、専用の状態ディレクトリー`/var/lib/<service>-<name>`、および専用ユーザーを持ちます。MainnetノードとTestnetノードを並行して実行できます。
* ユニットには、[強化されたZebraフルノード](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化が、各サービスに対して一度記述されています。RPCはCookie認証付きでlocalhost上にとどまり、`openFirewall`はピアツーピアポートのみを開きます。
* インデクサーは同じホスト上のノードを追跡できます。ノードのRPCが応答した後に開始し、systemd経由でノードのCookieを読み取るため、両者は別々のユーザーを維持します。
* オプションのバイナリーキャッシュにより、コンパイル時間を数時間節約できます。これを使用することは、プロジェクトのCIを信頼することを意味します。使用しなければ、すべてソースからビルドされます。

## パッケージ内容

`main`時点での固定バージョンは、18年2026月時点のものです。プロジェクトはアップストリームのリリースに合わせて更新します（17月だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4）。そのため、現在の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ（Package） | 内容 | 固定版（Pinned） | バイナリー（Binaries） |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサーおよびライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | 組み込みのZakuraノードを備えたライトウォレットサーバー | 不安定なスナップショット（17年2026月） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットを置き換えるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向け支払い（payment）ファシリテーター | 不安定なスナップショット（21年2026月） | `zpay-runtime`、`zspend-runtime` |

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

RPCをlocalhost上に置いたZebraMainnetノードです。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード自身のTOMLファイルとして書き出されるため、[Zebraブック](https://zebra.zfnd.org)のすべてのオプションがそこで利用できます。Zakuraも`services.zcash.zakura.<name>`の下で同じように機能します。隣にTestnetノードを置くには、`settings.network.network = "Testnet"`と異なるRPCポートを使用して2つ目のインスタンスを追加します。

`sudo systemctl status zebra-mainnet`および`journalctl -u zebra-mainnet -f`で、その動作を確認できます。

## ライトウォレット向けのインデクサーを追加する

ノード単体ではライトウォレットに対応しません（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)を参照してください）。Zainoは上記のノードを追跡できます。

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

`node`を設定すると、ZainoユニットはノードのRPCが応答し次第開始し、ノードが再起動すると再起動し、systemdが認証情報として渡すノードのRPC Cookieで認証します。lightwalletdおよびlightwalletd-rsには専用モジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書と鍵（`tls.certFile`、`tls.keyFile`）がなければビルドできません。`insecureNoTLS`スイッチは存在しますが、そのドキュメント自体が、ウォレットがその接続経由でビューイングキー（viewing key）のクエリパターンを送信すると警告しています。そのため、同一ホスト上でTLS終端リバースプロキシの背後に置く場合、またはテストでのみ使用してください。

オプションの完全な一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておくべきオプション

* **`services.zcash.binaryCache.enable`**は、`cypherpunktech.cachix.org`を代替サーバーとして追加します。これがなければ、Zebraだけでもコンパイルに30分以上かかることがあります。モジュールは`nix.settings`を通じてこれを追加します。flake自身の`nixConfig`は、Nixが信頼しないユーザーについては黙って無視されるためです。これはデフォルトで無効のため、モジュールをインポートするだけで信頼ルートが追加されることはありません。
* **`zakura.<name>.snapshot.enable`**は、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元されたノードは、含まれる履歴についてスナップショットの公開者を信頼します。一方、ネットワークから同期するノードはそれを検証します。ダウンロードは展開前に状態の隣に置かれるため、ディスクには両方を一度に格納する空き容量が必要です。
* **`zakura.<name>.watchdog.enable`**は、実行中であるもののチェーンを追跡しなくなったノードを再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`を設定する必要があります。また、ノードが一度準備完了になった後にのみ動作するため、ジェネシスから同期中のノードがループで再起動されることはありません。`watchdog.stallAfter`（デフォルトは1800秒）は、最初に`/ready`が失敗し続ける時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**は、Zalletモジュールがビルドされる前に`true`へ設定する必要があります。Zalletは支出鍵（spending key）を保持するベータソフトウェアであり、アップストリームは多額の資金への使用を推奨していません。
* **`user`**：デフォルトでは、各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読み取る必要がある場合にのみ、固定ユーザーを設定してください。
* RPCがループバック以外のアドレスで待ち受けている間にCookie認証を無効にすると、RPCが未認証でネットワークから到達可能であることをビルドが警告します。

## 強化の対象範囲

すべてのサービスは、各行を説明するコメントを含む1つの強化ブロック（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を共有します。要するに、サービスは自身の状態ディレクトリーにのみ書き込み可能で、`/home`および`/root`は見えず、機能を持たず取得もできず、カーネルチューナブル、モジュール、ログにはアクセスできず、IPv4およびIPv6ソケットのみを開けます。各モジュールはCIでVMテストとしても起動されます。

## 信頼するもの

プロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)はこの点について非常に率直であり、そこからノードを実行する前に読む価値があります。

* **監査済みではなく、固定済みです。** 各パッケージはタグまたはコミット、ソースツリーのハッシュ、さらにベンダー化された依存関係のハッシュを固定します。そのため、移動されたタグや変更されたtarballは、別のものをビルドする代わりにビルドに失敗します。パッケージ化ではアップストリームコードをレビューしません。
* **存在する場合は、署名済みアップストリームタグを検証します。** 現在はZinderおよびlightwalletd-rsが該当します。ほかのアップストリームはバイナリーに署名するか、何も署名しないため、それらについて固定は、固定後にソースが変更されなかったことを証明するだけで、メンテナー由来であることを証明するものではありません。
* **既知の脆弱な依存関係は、パッチ適用せず一覧化されます。** 毎日の`cargo-audit`および`govulncheck`実行で、各アップストリーム自身のロックファイルにあるアドバイザリーを報告します。理由およびレビュー日を含む、受け入れられたものは[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)にあります。
* **アップストリームのテストスイートは実行されません**（ライブのピアおよびチェーン状態が必要なためです）。各バイナリーは1回実行され、各モジュールはVMで起動されます。
* **バイナリーキャッシュはCIがビルドしたものを提供します。** `main`へのプッシュ時のCIだけが書き込めます。プルリクエストおよびフォークは書き込めません。キャッシュされたバイナリーは、必ずしもスモークテストに合格しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドして（`nix build --rebuild`）比較してください。
* **報告先。** パッケージ化の問題は、zcash.nixリポジトリーのセキュリティアドバイザリーへ報告してください。Zebra、Zallet、Zaino、または他のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなくアップストリームへ報告してください。

## よくある間違い

* **`nixConfig`でキャッシュが有効になると期待すること。** 信頼されていないNixユーザーでは、`--accept-flake-config`は黙って無視され、最初の兆候は非常に長いコンパイル時間です。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使用してください。
* **ノードのみを実行して、ライトウォレットが接続できると期待すること。** その隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を解決するためにRPCを公開すること。** RPCは`127.0.0.1`に維持し、`node`を設定して同一ホスト上でインデクサーを実行してください。`openFirewall`は意図的にRPCポートを開きません。
* **ヘルスアドレスなしでウォッチドッグを有効にすること。** `settings.health.listen_addr`が設定されるまで、モジュールはエラーで停止します。
* **固定バージョンを推奨とみなすこと。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定により再現可能になりますが、安定するわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの機能と、存在する実装
* [強化されたZebraフルノード](/guides/hardened-zebrad) - Ubuntu上で手作業によりセットアップする、同種のsystemdサンドボックス
* [Zakuraノード](/zcash-tech/zakura-node) - Zebraからフォークされた、2つ目のノード実装
* [Zaino](/zcash-tech/zaino)および[Zinder](/zcash-tech/zinder) - zcash.nixがノードの隣で実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリするサーバー
* [移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ - 廃止されたzcashdから移行する

## 詳しく学ぶには

* [GitHub上のzcash.nix](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、SECURITY
* [すべてのNixOSオプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：flakesとモジュール](https://nixos.org/manual/nixos/stable/)
