<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_NixOS.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NixOSでZcashサービスを実行する（zcash.nix）

[zcash.nix](https://github.com/cypherpunktech/zcash.nix)は、Zcashノードスタック向けのNixパッケージとNixOSモジュールのセットで、[Cypherpunk](https://cypherpunk.com/)がMITライセンスで公開しています。各パッケージは、上流のタグまたはコミットを固定してビルドされ、各サービスはサンドボックス化されたsystemdユニットとして実行されます。NixOSでは、フルノード（Full Node）とその隣のインデクサーを、手動ビルドやユーザーアカウントの作成、サービスファイルの手書きなしに、数行の設定で用意できます。

## 要約

* 1つのフレークで`zebrad`、Zakura、Zaino、Zinder、lightwalletd、lightwalletd-rs、Zallet、Ztreamer、zpayを利用できます。`x86_64-linux`、`aarch64-linux`、`aarch64-darwin`向けのソースを固定してビルドしています。
* NixOSでは、`services.zcash.<service>.<name>`で1つのインスタンスを宣言します。各インスタンスには専用のsystemdユニット`<service>-<name>`、専用の状態ディレクトリ`/var/lib/<service>-<name>`、専用のユーザーが割り当てられます。MainnetとTestnetのノードを同時に実行できます。
* 各サービスのユニットには、[Hardened Zebra Full Node](/guides/hardened-zebrad)ガイドと同様のsystemdサンドボックス設定が施されています。RPCはCookie認証を使ってlocalhostでのみ待ち受け、`openFirewall`が開くのはピアツーピア用ポートだけです。
* 同じホスト上でノードの後にインデクサーを起動できます。ノードのRPCが応答してから起動し、systemd経由でノードのCookieを読み取るため、両者は別々のユーザーで実行されます。
* オプションのバイナリーキャッシュを使うと、コンパイルにかかる時間を数時間短縮できます。利用する場合は、プロジェクトのCIを信頼することになります。キャッシュを使わない場合は、すべてソースからビルドされます。

## パッケージの内容

2026年11月18日時点で、`main`に固定されているバージョンです。上流でリリースがあるとプロジェクトが更新します（11月17日だけでも、Zebra 7.1.0、Zakura 1.8.9、Zinder 0.16.4がリリースされました）。最新の固定バージョンは[`packages/`](https://github.com/cypherpunktech/zcash.nix/tree/main/packages)で確認してください。

| パッケージ | 内容 | 固定バージョン | バイナリー |
| --- | --- | --- | --- |
| `zakura` | [Zakura](/zcash-tech/zakura-node)のフルノード | 1.8.9 | `zakurad`、`zakura-prune-state`、`zakura-rollback-state` |
| `zebra` | Zcash Foundationの[Zebra](/zcash-tech/zebra-full-node)ノード | 7.1.0 | `zebrad` |
| `zaino` | Zingo Labsのインデクサー兼ライトウォレットサーバー（[Zaino](/zcash-tech/zaino)） | 0.10.2 | `zainod` |
| `zinder` | Zcash Foundationのアルファ版インデクサー（[Zinder](/zcash-tech/zinder)） | 0.16.4 | `zinder-ingest`、`zinder-projector`、`zinder-query`、`zinder-compat-lightwalletd` |
| `ztreamer` | Zakuraノードを組み込んだライトウォレットサーバー | 不安定なスナップショット（2026年11月17日） | `ztreamerd` |
| `lightwalletd` | Go製ライトクライアントサーバー（[Lightwallet Nodes](/zcash-tech/lightwallet-nodes)） | 0.6.1 | `lightwalletd` |
| `lightwalletd-rs` | Rust製ライトクライアントサーバー | 0.2.0 | `lightwalletd-rs` |
| `zallet` | zcashdのウォレットに代わるRPCウォレット | 0.1.0-beta.3 | `zallet` |
| `zpay` | x402およびMPP向けの支払い仲介サービス | 不安定なスナップショット（2026年7月21日） | `zpay-runtime`、`zspend-runtime` |

zcashdパッケージはありません。zcashdは廃止されています（[Full Nodes](/zcash-tech/full-nodes)を参照）。

## インストールせずにバイナリーを試す

Nixをインストール済みで、フレークが有効になっていれば、リポジトリから任意のパッケージをそのまま実行できます。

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

RPCをlocalhostで待ち受けるZebraのMainnetノードです。

```nix
services.zcash.zebra.mainnet = {
  enable = true;
  openFirewall = true;                          # the P2P port only, never RPC
  settings.rpc.listen_addr = "127.0.0.1:8232";  # freeform zebrad.toml
};
```

これにより、状態を`/var/lib/zebra-mainnet`に保存するユニット`zebra-mainnet`が作成されます。`settings`はノード専用のTOMLファイルとして書き出されるため、[Zebraブック](https://zebra.zfnd.org)にあるすべてのオプションを利用できます。Zakuraも`services.zcash.zakura.<name>`で同じように動作します。隣にTestnetノードを追加するには、`settings.network.network = "Testnet"`を使って2つ目のインスタンスを追加し、RPCポートを別に設定します。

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

`node`を設定すると、ノードのRPCが応答してからZainoユニットが起動し、ノードの再起動時にも再起動します。また、systemdが認証情報として渡すノードのRPC Cookieを使って認証します。lightwalletdとlightwalletd-rsにも、それぞれ独自のモジュールがあります（`services.zcash.lightwalletd.<name>`、`services.zcash.lightwalletd-rs.<name>`）。TLS証明書と鍵がないとビルドできません（`tls.certFile`、`tls.keyFile`）。`insecureNoTLS`スイッチもありますが、そのドキュメントでは、ウォレットがビューイングキー（Viewing Key）のクエリパターンをこの接続経由で送信すると警告しています。そのため、同じホスト上のTLS終端リバースプロキシの背後で使うか、テスト目的に限って使用してください。

オプションの全一覧は[`docs/options.md`](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)にあります。

## 知っておきたいオプション

* **`services.zcash.binaryCache.enable`**を使うと、`cypherpunktech.cachix.org`がサブスティテューターとして追加されます。これがないと、Zebraだけでコンパイルに30分以上かかることがあります。このモジュールは`nix.settings`経由で追加します。フレーク独自の`nixConfig`は、Nixが信頼していないユーザーには通知なく無視されるためです。デフォルトでは無効なので、モジュールをインポートしただけで信頼元が追加されることはありません。
* **`zakura.<name>.snapshot.enable`**を使うと、ジェネシスから同期する代わりに、公開済みのチェーン状態スナップショットを復元します。この方法で復元したノードは、スナップショットに含まれる履歴について、その公開者を信頼します。ネットワークから同期するノードは履歴を検証します。ダウンロードしたファイルは展開前に状態ディレクトリの隣に置かれるため、その時点では両方を保存できるディスク容量が必要です。
* **`zakura.<name>.watchdog.enable`**を使うと、実行中でもチェーンへの追従が止まったノードを再起動します。`/ready`のヘルスエンドポイントをポーリングするため、`settings.health.listen_addr`の設定が必要です。また、ノードが一度正常に起動してから動作するため、ジェネシスから同期中のノードが再起動ループに陥ることはありません。`watchdog.stallAfter`（デフォルトは1800秒）で、`/ready`の失敗が続く時間を設定します。
* **`services.zcash.zallet.acceptBetaRisk`**には、Zalletモジュールのビルド前に`true`を設定する必要があります。Zalletは支出鍵を保持するベータ版ソフトウェアであり、多額の資金には使用しないよう上流プロジェクトが推奨しています。
* **`user`**：デフォルトでは、各インスタンスは専用のsystemd`DynamicUser`として実行されます。別のサービスがインスタンスのファイルを読み取る必要がある場合に限り、固定ユーザーを設定してください。
* Cookie認証を無効にした状態で、ループバック以外のアドレスでRPCを待ち受けると、RPCが未認証のままネットワークから到達可能になることをビルド時に警告します。

## セキュリティ強化の内容

すべてのサービスで共通のセキュリティ強化設定ブロック（[`modules/hardening.nix`](https://github.com/cypherpunktech/zcash.nix/blob/main/modules/hardening.nix)）を使い、各行に説明コメントがあります。要点として、サービスが書き込めるのは専用の状態ディレクトリだけです。`/home`と`/root`は見えないようにされ、ケイパビリティなしで起動し、追加取得もできません。カーネルの調整項目、モジュール、ログにはアクセスできず、IPv4およびIPv6のソケットのみを開けます。各モジュールはCIでVMテストも実行されます。

## 信頼する対象

このプロジェクトの[SECURITY.md](https://github.com/cypherpunktech/zcash.nix/blob/main/SECURITY.md)には、信頼について率直に書かれています。ノードを実行する前に読むことをお勧めします。

* **監査済みではなく、固定されています。**各パッケージではタグまたはコミットとソースツリーのハッシュに加え、ベンダー依存関係のハッシュも固定しています。そのため、タグが付け替えられたりtarballが変更されたりすると、別のものがビルドされるのではなく、ビルドが失敗します。パッケージ化の過程で上流コードのレビューは行いません。
* **上流の署名付きタグがある場合は検証します。**現在はZinderとlightwalletd-rsが該当します。他の上流プロジェクトはバイナリーに署名するか、何も署名していません。そのため、固定によって証明できるのは固定後にソースが変更されていないことだけで、メンテナーが公開したソースであることは証明できません。
* **既知の脆弱な依存関係は一覧に記載しますが、修正はしません。**毎日の`cargo-audit`と`govulncheck`の実行で、各上流プロジェクトのロックファイルにあるアドバイザリーを報告します。受け入れた項目とその理由、レビュー日は[`scripts/advisories-accepted.txt`](https://github.com/cypherpunktech/zcash.nix/blob/main/scripts/advisories-accepted.txt)に記載されています。
* **上流のテストスイートは実行しません**（稼働中のピアとチェーン状態が必要なためです）。各バイナリーは1回実行し、各モジュールはVMで起動します。
* **バイナリーキャッシュにはCIがビルドしたものが保存されます。**`main`へのプッシュ時にCIだけが書き込みでき、プルリクエストやフォークからは書き込めません。キャッシュ内のバイナリーがスモークテストに合格しているとは限りません。キャッシュを信頼せず確認するには、ローカルで再ビルド（`nix build --rebuild`）して比較してください。
* **報告先。**パッケージ化の問題は、zcash.nixリポジトリのセキュリティアドバイザリーに報告してください。Zebra、Zallet、Zaino、または他のパッケージ化されたプロジェクトの脆弱性は、zcash.nixではなく上流に報告してください。

## よくある間違い

* **`nixConfig`でキャッシュが有効になると思い込むこと。**信頼されていないNixユーザーの場合、`--accept-flake-config`は通知なく無視されます。最初に気づくのは、コンパイルに非常に時間がかかることです。代わりに`services.zcash.binaryCache.enable`（または独自の`nix.settings`）を使ってください。
* **ノードだけを実行して、ライトウォレットが接続できると思い込むこと。**隣にZaino、Zinderのlightwalletdアダプター、またはlightwalletdを追加してください。
* **接続問題を解決するためにRPCを外部に公開すること。**RPCは`127.0.0.1`で待ち受けるようにし、`node`を設定して同じホスト上でインデクサーを実行してください。`openFirewall`はRPCポートを開かない設計です。
* **ヘルスアドレスを設定せずにウォッチドッグを有効にすること。**`settings.health.listen_addr`を設定するまで、モジュールはエラーで停止します。
* **固定バージョンを推奨バージョンと見なすこと。**Zinderはアルファ版、Zalletはベータ版、Ztreamerは未リリースのスナップショットです。固定によって再現性は確保できますが、安定性が保証されるわけではありません。

## 関連ページ

* [Full Nodes](/zcash-tech/full-nodes) - フルノードの役割と、利用可能な実装
* [Hardened Zebra Full Node](/guides/hardened-zebrad) - Ubuntu上で手動設定する、同様のsystemdサンドボックス
* [Zakura Node](/zcash-tech/zakura-node) - Zebraからフォークされた、2つ目のノード実装
* [Zaino](/zcash-tech/zaino)と[Zinder](/zcash-tech/zinder) - zcash.nixでノードの隣に実行できるインデクサー
* [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) - ライトウォレットがクエリを送信するサーバー
* [移行ガイド：zcashdからzebrad/Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)へ - 廃止されたzcashdからの移行

## さらに詳しく知るには

* [GitHub](https://github.com/cypherpunktech/zcash.nix)上のzcash.nix - README、CONTRIBUTING、SECURITY
* [NixOSオプション一覧](https://github.com/cypherpunktech/zcash.nix/blob/main/docs/options.md)
* [NixOSマニュアル：フレークとモジュール](https://nixos.org/manual/nixos/stable/)
