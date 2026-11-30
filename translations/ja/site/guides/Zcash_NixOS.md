<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NixOS（zcash.nix）でのZcashサービスの実行

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージおよびNixOSモジュールのセットであり、[Cypherpunk](https://cypherpunk.com/)がMITライセンスの下で公開しています。すべてのパッケージは固定されたアップストリームのタグまたはコミットからビルドされ、すべてのサービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、隣接するインデクサーを備えたフルノードは、手動ビルド、ユーザーアカウント、手書きのサービスファイルではなく、数行の設定で構築できます。

## 要約

* 1つのflakeにより、`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、およびzpayを、`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けの固定されたソースからビルドできます。
* NixOSでは、`services.zcash.<service>.<name>`が1つのインスタンスを宣言します。専用のsystemdユニット`<service>-<name>`、専用の状態ディレクトリ`/var/lib/<service>-<name>`、および専用のユーザーです。MainnetノードとTestnetノードは並行して実行できます。
* ユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同種のsystemdサンドボックス化が、各サービス用に1度記述されています。RPCはCookie認証付きでlocalhostに留まり、`openFirewall`はピアツーピアポートのみを開放します。
* インデクサーは同一ホスト上のノードを追跡できます。ノードのRPCが応答した後に開始され、systemdを通じてノードのCookieを読み取るため、両者は別々のユーザーを維持します。
* オプションのバイナリーキャッシュにより、数時間のコンパイルを省略できます。これを使用することは、プロジェクトのCIを信頼することを意味します。使用しない場合、すべてがソースからビルドされます。

## パッケージに含まれるもの

2026年11月18日時点で`main`に固定されているバージョンです。プロジェクトはアップストリームのリリースに合わせて更新しています（11月17日だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4）。現在の固定バージョンについては、[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)を確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリー |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサーおよびライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | 組み込みZakuraノードを備えたライトウォレットサーバー | 2026年11月17日の不安定スナップショット | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rustライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットを置き換えるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向けの支払いファシリテーター | 2026年7月21日の不安定スナップショット | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照してください）。

## インストールせずにバイナリーを試す

Nixがインストール済みであり（flakesが有効）、任意のパッケージをリポジトリから直接実行できます。

```console
$ nix run github:cypherpunktech/zcash.nix#zebra -- --version
$ nix run github:cypherpunktech/zcash.nix#zakura -- --version
```

## NixOSでノードを実行する

flakeを入力として追加し、システムflakeでそのモジュールをインポートします。

```nix
inputs.zcash-nix.url = "github:cypherpunktech/zcash.nix";
```

```nix
imports = [ zcash-nix.nixosModules.default ];
nixpkgs.overlays = [ zcash-nix.overlays.default ];   # optional: puts the packages in pkgs
```

RPCをlocalhost上に置くZebra Mainnetノードの例です。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に持つユニット`zebra-mainnet`が作成されます。`settings`はノード専用のTOMLファイルとして書き出されるため、[Zebrabook](https://zebra.zfnd.org)のすべてのオプションをそこで使用できます。Zakuraも`services.zcash.zakura.<name>`の下で同様に機能します。隣にTestnetノードを置くには、`settings.network.network = "Testnet"`と異なるRPCポートを使用して2つ目のインスタンスを追加してください。

`sudo systemctl status zebra-mainnet`および`journalctl -u zebra-mainnet -f`で実行状況を確認できます。

## ライトウォレット用のインデクサーを追加する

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

`node`を設定すると、ZainoユニットはノードのRPCが応答すると開始し、ノードの再起動時に再起動し、systemdが認証情報として渡すノードのRPC Cookieで認証します。lightwalletdおよびlightwalletd-rsには専用モジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書および鍵（`tls.certFile`、`tls.keyFile`）がなければビルドされません。`insecureNoTLS`スイッチは存在しますが、その独自ドキュメントは、ウォレットがその接続経由でビューイングキーのクエリパターンを送信することを警告しています。そのため、同一ホスト上でTLS終端リバースプロキシの背後に置く場合、またはテスト時にのみ使用してください。

オプションの完全な一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておくべきオプション

* **`services.zcash.binaryCache.enable`**は、`cypherpunktech.cachix.org`を代替取得元として追加します。これがない場合、Zebraだけでもコンパイルに30分以上かかることがあります。flake自身の`nixConfig`はNixが信頼していないユーザーには暗黙的に無視されるため、モジュールは`nix.settings`を通じて追加します。これはデフォルトで無効なため、モジュールをインポートしても単独で信頼ルートが追加されることはありません。
* **`zakura.<name>.snapshot.enable`**は、genesisから同期する代わりに、公開されたチェーン状態スナップショットを復元します。この方法で復元されたノードは、そこに含まれる履歴についてスナップショットの発行者を信頼します。ネットワークから同期するノードはそれを検証します。ダウンロードは展開前に状態の隣に置かれるため、ディスクには両方を1度に置ける空き容量が必要です。
* **`zakura.<name>.watchdog.enable`**は、実行中であるもののチェーンの追跡を停止したノードを再起動します。`/ready`ヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`を設定する必要があります。また、ノードが1度準備完了になった後でのみ動作するため、genesisから同期中のノードがループで再起動されることはありません。`watchdog.stallAfter`（デフォルトは1800秒）は、`/ready`が最初に失敗し続ける必要がある期間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**は、Zalletモジュールがビルドされる前に`true`へ設定する必要があります。Zalletは支出鍵を保持するベータソフトウェアであり、アップストリームは重要な資金に使用しないよう勧告しています。
* **`user`**：デフォルトでは、各インスタンスはsystemdの`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読む必要がある場合にのみ、固定ユーザーを設定してください。
* RPCがループバック以外のアドレスで待ち受けている状態でCookie認証を無効にすると、RPCが未認証でネットワークから到達可能であるとビルド時に警告されます。

## ハードニングの対象

すべてのサービスは、各行を説明するコメント付きの1つのハードニングブロック（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を共有します。要約すると、サービスは専用の状態ディレクトリにのみ書き込め、`/home`および`/root`は見えず、権限なしで開始して権限を取得できず、カーネルチューナブル、モジュール、およびログはアクセス不可であり、IPv4およびIPv6ソケットのみを開けます。各モジュールはCIでVMテストとしても起動されます。

## 信頼するもの

プロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)はこの点について非常に率直であり、そこからノードを実行する前に読む価値があります。

* **固定済みであり、監査済みではありません。** 各パッケージはタグまたはコミットと、そのソースツリーのハッシュ、さらにベンダー提供の依存関係のハッシュを固定します。そのため、移動されたタグや変更されたtarballは、別のものをビルドする代わりにビルドを失敗させます。パッケージ化ではアップストリームコードをレビューしません。
* **存在する場合は署名済みアップストリームタグを検証します。** 現在はZinderおよびlightwalletd-rsが対象です。他のアップストリームはバイナリーに署名するか、何も署名しません。そのため、それらについて固定は、固定後にソースが変更されていないことを証明するものであり、メンテナー由来であることを証明するものではありません。
* **既知の脆弱な依存関係は、パッチ適用せず一覧化されます。** 毎日の`cargo-audit`および`govulncheck`の実行により、各アップストリーム自身のロックファイル内のアドバイザリーが報告されます。理由およびレビュー日を含む受け入れ済み項目は、[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)にあります。
* **アップストリームのテストスイートは実行されません**（ライブピアとチェーン状態が必要なためです）。各バイナリーは1度実行され、各モジュールはVMで起動されます。
* **バイナリーキャッシュはCIがビルドしたものを提供します。** `main`へのpush時のCIのみが書き込み可能であり、プルリクエストおよびフォークは書き込めません。キャッシュ済みバイナリーが必ずしもスモークテストを通過しているとは限りません。キャッシュを信頼せずに確認するには、ローカルで再ビルドし（`nix build --rebuild`）、比較してください。
* **報告先。** パッケージ化の問題は、zcash.nixリポジトリのセキュリティアドバイザリーへ報告します。Zebra、Zallet、Zaino、または別のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなくアップストリームへ報告してください。

## よくある間違い

* **`nixConfig`がキャッシュを有効化すると期待すること。** 信頼されていないNixユーザーでは、`--accept-flake-config`は暗黙的に無視され、最初の兆候は非常に長いコンパイル時間です。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使用してください。
* **ノードのみを実行し、ライトウォレットが接続できると期待すること。** その隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を解決するためにRPCを公開すること。** RPCは`127.0.0.1`上に維持し、`node`を設定して同一ホスト上でインデクサーを実行してください。`openFirewall`は意図的にRPCポートを決して開放しません。
* **ヘルスアドレスなしでウォッチドッグを有効にすること。** `settings.health.listen_addr`が設定されるまで、モジュールはエラーで停止します。
* **固定されたバージョンを推奨とみなすこと。** Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定は再現可能にするものであり、安定させるものではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と利用可能な実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntu上で手動設定する、同種のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebraからフォークされた、2番目のノード実装
* [Zaino](/zcash-tech/zaino)および[Zinder](/zcash-tech/zinder) - zcash.nixがノードの隣で実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリするサーバー
* [移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ - 廃止されたzcashdからの移行

## どこでさらに学べますか？

* [GitHub上のzcash.nix](https://github.com/cypherpunktech/zcash.nix) - README、CONTRIBUTING、およびSECURITY
* [すべてのNixOSオプション](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：flakesおよびモジュール](https://nixos.org/manual/nixos/stable/)
