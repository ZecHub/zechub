# zcashdからZebrad/Zalletへの移行ガイド

従来のzcashdフルノードは、*Electric Coin Company（ECC）* / *Zodl* によって保守されていましたが、ZebraとZalletに置き換えられました。zcashdは2026年7月18日にサポート終了に伴い停止し、現在は動作していません。

- Zebraは、Zcash Foundationが開発したZcashプロトコルの最新のRust実装です
- Zalletは、Zodlが開発したZebraノードとシームレスに連携するよう構築された軽量ウォレットです

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![Diagram: zcashd splitting into zebrad for node duties and Zallet for wallet duties](/content-images/SJNBsSYTel-dfd19f34e4.webp)
</div>

このガイドでは、**zcashd**から**Zebrad**と**Zallet**への移行について、セットアップ、ウォレットのインポート、よくある移行時の問題への対処方法を説明します。

---

## zcashdは2026年7月18日に動作を停止しました

**この意味すること**

- zcashdは2026年7月18日にサポート終了に伴い停止しました。今後チェーンの最新ブロックまで同期されることはなく、資金の送受信もできません。これは確定したことであり、予定ではありません。
- zcashdが担っていた2つの役割は、現在分かれています。**zebrad**がフルノードで、**Zallet**がウォレットです。
- システムがzcashdRPCインターフェースに依存している場合、別の選択肢として[Zakura](/zcash-tech/zakura-node)があります。これはZebraからフォークされたフルノードです。その[zcashd互換モード](https://github.com/zakura-core/zakura/blob/main/docs/zcashd-compat.md)は従来のzcashdRPCインターフェースを再現するため、既存のウォレットや連携機能を引き続き使用できます。
- Zalletは**ベータ版**です。リリース間で互換性を損なう変更が発生する場合があり、一部のzcashdJSON-RPCメソッドはまだ実装されていません。特定の呼び出しに依存する前に、[メソッドの対応状況表](https://zcash.github.io/zallet/)を確認してください。
- **Sprout**の資金をまだ保有している場合は、まず手順6の警告をお読みください。ZalletはSproutプールに対応しておらず、通常その資金を移動するにはzcashdが稼働している必要がありました。

**移行する理由 - 非推奨化以外の利点**

非推奨化を別にしても、移行すべき理由があります。
- セキュリティと堅牢性：Rustのメモリ安全性と最新のツールにより、脆弱性のリスクが低減します。
- パフォーマンスと効率性：Zebradは並列処理、より効率的なリソース利用、高速な同期を実現するよう設計されています。
- モジュール型アーキテクチャ：ノードのロジック（Zebrad）とウォレットUI（Zallet）を分離することで、境界が明確になり、アップグレードしやすくなります。
- 将来のエコシステムとの互換性：ツール、機能強化、そしてZcashエコシステムのその他の要素は、今後ますますZebrad/Zalletを対象とするようになります。
- 安心感：非推奨となり、サポートされないコンポーネントを使い続ける事態を避けられます。

### それでは移行ガイドを始めましょう

**1. すべてをバックアップする**
* zcashdノードからwallet.dat（またはその他のウォレットファイル / キーストア）をバックアップします。

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (1)](/content-images/SJ_0mUtTxg-1441185a72.svg)
</div>

* zcash.confとカスタム設定を保存します。
* 使用しているRPCスクリプトや自動化処理のコピーをエクスポートします。
* バックアップが有効であることを確認します（例：別の環境で開く、または内容を調べてみます）。
* 現在依存しているJSON-RPCメソッドを確認します。
* [Zcashサポートサイト](https://z.cash/support/zcashd-deprecation/)で管理されている予定の互換性表と照合します。
* 変更や未対応メソッドに備えます（回避策や調整が必要になる場合があります）。

**2. システム要件とディスク容量**
* ディスク容量は、見積もりが甘くなりがちな要件です。Zcashチェーンは2026年8月に**270 GB**を超えたため、可能であればSSD上に少なくとも**300 GB**の空き容量を確保してください。
* マシンのネットワーク、CPU、RAMが安定していることを確認します。
* インターネット接続
* ソースからコンパイルする場合は、RustとCargoをインストールしてください。

**3. Zebradのインストール / セットアップ**
ビルド済みバイナリをダウンロードする方法と、ソースからビルドする方法があります。
* Zcash Foundationでは、Zebra向けのリリースとバイナリが公開されています。例えば、インストールスクリプトを使うか、OSに適したバイナリをダウンロードします。

* 最近のZebraバージョンでは、[DockerでRPCエンドポイントがデフォルトで無効になっている点に注意してください。](https://zfnd.org/zebra-2-3-0-release/)

**オプションA：ビルド済みバイナリを使ってインストール**  
**Linux**/**macOS**の場合：

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (2)](/content-images/HJhYu8Y6el-d2198f22c9.svg)
</div>

これによりzebradの最新安定版がインストールされます。

**オプションB：ソースからビルド**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![bash (3)](/content-images/Syg8FUK6eg-b4557e52e0.svg)
</div>

ビルド後、バイナリをパスに移動します。

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration 11](/content-images/BJ0zjLY6ll-f77354d701.webp)
</div>

**4. 設定と起動**  
デフォルト設定を生成します。

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![migration2](/content-images/HJV1C8tTxx-5823395651.webp)
</div>

**zebrad.toml**を好みに合わせて編集します（リッスンアドレス、ポート、状態ディレクトリ、キャッシュなど）。

**ノードを起動します：**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/H1KPkvt6gl-864c48ca40.webp)
</div>

ノードはジェネシスから同期を開始します。ハードウェアとネットワークに応じて、数時間以上かかることがあります。

**5. Zallet（ウォレット）のインストール / セットアップ**

Zalletはzcashdのウォレット部分を置き換えるよう設計されています。

バイナリについてはZalletのGitHub / リリースページを確認してください。

**またはソースからビルドします：**

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyUFxvFTex-5bb10ee1d3.webp)
</div>

* インストール方法に応じて、GUIまたはCLIを起動します。
* RPCまたはAPIエンドポイントを使って、ローカルのZebradノードに接続するよう設定します。

**6. zcashdウォレットをZalletにインポートする**

この作業にzcashdを稼働させる必要はありません。Zalletは`wallet.dat`ファイルを直接読み取ります。zcashdはもう起動できないため、これは重要です。

> **`wallet.dat`を保管してください。** 移行処理ではZalletウォレットに表現できないものはインポートせず、その内容を報告します。その場合、鍵の情報は`wallet.dat`にしか存在しません。移行後に削除しないでください。

まず`zallet init-wallet-encryption`を実行します。Zalletは鍵の情報をageアイデンティティで暗号化するため、鍵をインポートする前にそのアイデンティティを用意しておく必要があります。

次に設定とウォレットを変換します。

```bash
# translate zcash.conf into zallet.toml
zallet migrate-zcash-conf --zcashd-datadir /path/to/zcashd/datadir -o /path/to/zallet/datadir/zallet.toml

# import wallet.dat into Zallet's wallet.db
zallet migrate-zcashd-wallet --zcashd-datadir /path/to/zcashd/datadir
```

`migrate-zcashd-wallet`は`zcashd-import`機能を有効にしてビルドした場合のみ利用できます。また、`wallet.dat`を読み込むには、zcashdが使用していたバージョンであるBerkeley DB 6.2の`db_dump`ユーティリティが必要です。ウォレットファイルが複数ある場合は、ファイルごとにコマンドを1回実行し、2回目以降は`--allow-multiple-wallet-imports`を追加してください。それぞれが独立したアカウント群になります。`rpcuser`と`rpcpassword`は引き継がれません。ZalletのJSON-RPCはデフォルトでクッキー認証を使うため、必要な場合は`zallet add-rpc-user`で認証情報を追加してください。

**引き継がれるもの**

* ニーモニックシードとそこから派生する鍵。アカウントはzcashdウォレットに合わせて再構築されます
* 単独でインポートされたSapling支出鍵と公開型鍵
* 公開鍵またはリディームスクリプトを含む公開型の監視専用エントリ
* アカウントの誕生ブロック。これにより、チェーンのスキャンが適切な高さから始まります

**引き継がれないもの。** これらはインポートされず、件数が報告されます。

* **Sprout支出鍵と資金。** ZalletはSproutプールに対応していません。公式に案内されていた方法は、廃止前にzcashdを使ってSprout資金を移動することでしたが、現在はもう実行できません。該当する場合は、他の操作をする前に[Zcash R&D Discord](https://discord.gg/xpzPR53xtU)または[コミュニティフォーラム](https://forum.zcashcommunity.com/)で相談してください。
* アドレス帳のエントリ
* 公開鍵またはリディームスクリプトを含まない監視専用エントリ、および非圧縮公開鍵を含むエントリ
* Regtestウォレット

**移行後のバックアップ。** インポートされた鍵はウォレットデータベースにしか存在しないため、ニーモニックだけでは完全なバックアップになりません。`wallet.db`、`keystore.encryption_identity`オプションで指定した名前のage暗号化アイデンティティファイル、ニーモニックフレーズの安全なコピーを保管し、元の`wallet.dat`も保管してください。`wallet.db`自体は暗号化されていません。トランザクション履歴とビューイングキーが平文で保存されているため、バックアップは安全な場所に保管してください。

**ウォレットの再スキャンと同期**

* 鍵をインポートすると、ZalletがZebrad経由でチェーンの再スキャンを開始します。
* Zalletが残高とトランザクション履歴を再構築するまで、しばらくお待ちください。

**7. 残高と同期を確認する**

インポート後、ZalletはZebradノードに接続し、ブロックチェーンを再スキャンします。
同期が完了すると、残高とトランザクションが以前と同じように表示されます。

次のコマンドを実行すると、ノードの同期状況を確認できます。

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/SyIyVDY6xl-10d6bed7b8.webp)
</div>

またはログを確認してください。

<div className="my-8 w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl">
![image](/content-images/r1HfVPF6gg-b6b76e9907.webp)
</div>

**8. トラブルシューティング**

<div className="overflow-x-auto my-8 rounded-2xl border border-slate-200 dark:border-slate-700">
  <table className="w-full min-w-full border-collapse text-sm">
    <thead className="bg-slate-100 dark:bg-slate-800">
      <tr>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">問題</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">考えられる原因</th>
        <th className="px-6 py-4 text-left font-semibold text-slate-900 dark:text-white">解決策</th>
      </tr>
    </thead>
    <tbody>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zebradが起動しない</td>
        <td className="px-6 py-4">ポートが使用中、または設定に誤りがある</td>
        <td className="px-6 py-4">**zebrad.toml**を確認し、空いているポートを使います</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">同期が遅い</td>
        <td className="px-6 py-4">ネットワークの混雑</td>
        <td className="px-6 py-4">安定したインターネット接続を確認し、Zebradを再起動します</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">ウォレットにトランザクションが表示されない</td>
        <td className="px-6 py-4">鍵のインポートが不完全</td>
        <td className="px-6 py-4">鍵を再インポートするか、Zalletで再スキャンします</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zalletがノードに接続できない</td>
        <td className="px-6 py-4">ノードが稼働していない、またはエンドポイントが正しくない</td>
        <td className="px-6 py-4">Zebradを起動し、RPCポートが正しいことを確認します</td>
      </tr>
      <tr className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900/50">
        <td className="px-6 py-4">Zalletがクラッシュする</td>
        <td className="px-6 py-4">ビルドが古い</td>
        <td className="px-6 py-4">GitHubから最新リリースに更新します</td>
      </tr>
    </tbody>
  </table>
</div>

**9. 結論**

zcashdからZebradとZalletに移行すると、より高速で安全な最新のZcash環境を利用できます。
Rustに基づくセキュリティ、モジュール型設計、より優れたツールにより、Zcashエコシステムが進化し続ける中でも、ノードとウォレットを将来にわたって使い続けられます。

ヒント：ウォレットの鍵はオフラインで保管し、Zalletデータを定期的にバックアップしてください。
[zebra.zfnd.org](https://zebra.zfnd.org)でZebraを、[The Zallet Book](https://zcash.github.io/zallet/)または[Zalletリポジトリ](https://github.com/zcash/zallet)でZalletをご覧ください。手順6の正式な参照資料は、The Zallet Bookの[Migrating from zcashd](https://zcash.github.io/zallet/)の章です。
