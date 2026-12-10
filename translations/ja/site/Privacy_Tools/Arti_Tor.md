# Arti: RustにおけるTorクライアント

Artiは、RustにおけるTorクライアントをTor Projectが書き直したものです。モジュール化され、組み込み可能で、本番環境に対応できるよう設計されており、C実装と同じ匿名化プロトコルを備え、言語に由来するメモリ安全性も確保しています。

> **ステータス。** [Tor Projectの発表](https://blog.torproject.org/arti_2_6_0_released/)によると、最新リリースはArti 2.6.0（2026年9月1日）です。輻輳制御とカウンターガロアオニオン暗号化は、常時有効になりました。Artiを**リレー**として実行する機能はまだ開発中のため、現在はクライアントとしてのみ利用できます。**公式のビルド済みバイナリはありません**。以下の手順に従い、ソースからビルドしてください。

## ArtiをSOCKSプロキシとしてインストールして実行する

<PointList>

<PointItem n="1" title="Rustをインストールする">

[Rustのウェブサイト](https://www.rust-lang.org/)から動作するRustツールチェーンをインストールします（Windowsでは、[rustup](https://rustup.rs/)とVisual Studio Build Toolsを使用します）。次に、以下を実行して確認します。

```sh
rustc --version
```

</PointItem>

<PointItem n="2" title="Artiリポジトリをクローンする">

```sh
git clone https://gitlab.torproject.org/tpo/core/arti.git
cd arti
```

</PointItem>

<PointItem n="3" title="バイナリをビルドする">

```sh
cargo build -p arti --release
```

バイナリは`target/release/arti`に作成されます。

</PointItem>

<PointItem n="4" title="SOCKSプロキシを起動する">

```sh
./target/release/arti proxy -p 9150
```

これにより、Artiがポート9150でSOCKS5プロキシとして起動します。これはTor Browserが使用するポートと同じです。

</PointItem>

<PointItem n="5" title="アプリケーションの接続先に設定する">

ブラウザーやその他のアプリケーションのプロキシ設定で、SOCKS5プロキシを`localhost:9150`に設定します。すると、そのアプリケーションの通信はTorネットワークを経由します。

</PointItem>

</PointList>

## 仕組み

```plaintext
[Application] --(SOCKS5)--> [Arti SOCKS proxy] --(Tor protocol)--> [Tor network]
```

アプリケーションはSOCKS5経由でArtiと通信し、ArtiはTorネットワークと通信するため、外部に向かう通信は匿名化されます。

## 貢献する

コードは[Arti GitLabリポジトリ](https://gitlab.torproject.org/tpo/core/arti)にあります。コードベースは現在も変更が続いているため、機能の追加に伴ってリファクタリングが行われることがあります。

1. GitLabでリポジトリをフォークします（アカウントが必要です）。
2. `_name_`を自分のGitLabユーザー名に置き換えて、フォークをリモートとして追加します。

   ```sh
   git remote add _name_ git@gitlab.torproject.org:_name_/arti.git
   git fetch _name_
   git push _name_ main
   ```

3. `https://gitlab.torproject.org/_name_/arti/-/merge_requests`でフォークからマージリクエストを作成します。

レビュー中は、リベースやスカッシュではなく、新しいコミットを追加してください。必要に応じて`fixup!`または`squash!`コミットを使用すると、後で自動的にスカッシュできます。
