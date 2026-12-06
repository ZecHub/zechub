<a href="https://github.com/zechub/zechub/edit/main/site/guides/Thus_Spoke_Zakura_Local.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# こうしてSpoke Zakura（THS）— ローカルRegtest開発

こうしてSpoke Zakura（`ths`）は、Zakura、lightwalletd、ウォレット（wallet）連携ダッシュボード（dashboard）を実行する、使い捨てのZcash **Regtest**環境です。自分のマシンでウォレット、アプリケーション、プロトコルの動作（NU7を含む）をテストする最速の方法です。

**v0.5.0**（2026年11月25日）では、ネイティブランタイムがデフォルトになり、柔軟なマイニング（mining）制御、設定可能なNU7有効化ブロック高、新しいCLIツール、Node.jsテスト統合が追加されました。

> **警告**: Regtest専用です。テスト用コインに価値はなく、開発用キーは公開されています。この環境で生成されたアドレスに実際の資金を送らないでください。

---

## クイックスタート

macOS 12以降、またはglibc 2.35以降を搭載したLinux（IntelまたはARM）で使用できます。

```bash
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/zcashlabs/thus-spoke-zakura/main/install.sh | sh
ths start
```

起動には数分かかることがあります。`ths`にインスタンスの準備ができたと表示されると、ダッシュボードが開きます。使用中はターミナルを開いたままにしてください。

アカウント1には5 Ironwood ZECが最初からあります。ダッシュボードまたはCLIを使って、ほかのアカウントに資金を追加し、支払いを送信してください。

---

## マイニング制御

v0.5.0では、ブロック生成を制御する方法がいくつか追加されました。

| モード | コマンド | ユースケース（use case） |
|------|---------|----------|
| 手動 | デフォルトまたは`--no-auto-mine` | ブロックを生成するタイミングを正確に制御できます |
| 固定間隔 | `ths start --block-time <SECONDS>` | 一定のブロック間隔をシミュレートできます |
| メンプール連動 | `ths start --mine-on-mempool` | トランザクションが現れたらすぐにマイニングします |
| 自動マイニングを無効化 | `--no-auto-mine` | すべて手動で制御できます |

ブロック間隔を10秒にする例:

```bash
ths start --block-time 10
```

---

## NU7の有効化設定

NU7を有効化するブロック高を選択できます。

```bash
ths start --nu7-height 100
```

選択したブロック高は、ダッシュボードの「ネットワーク」ページに表示されます。プライベートチェーンでNU7が有効化される前と後の両方について、ウォレットとプロトコルの動作をテストする際に便利です。

---

## RPCクエリ

Zakuraノード（node）に直接クエリを送信します。

```bash
ths rpc getblockchaininfo
ths rpc getinfo
```

`ths endpoints --json`（または`--env`）を実行すると、稼働中のインスタンスのローカルAPI、ZakuraRPC、lightwalletdアドレスが表示されます。

---

## その他の便利なCLIコマンド

- `ths completions` — シェル補完を生成します
- `ths wallet send --to-address <ADDRESS>` — 外部アドレスに送信します
- `ths wallet quote` — 支払い見積もりを取得します
- `ths reorg --depth 3` / `ths rollback --depth 3` — チェーン再編成をテストします

---

## Node.jsテスト

`@zcashlabs/thsjs`パッケージ（ソースから利用可能）を使うと、Node.jsテストから分離されたTHSネットワークを起動・停止できます。クリーンなRegtestチェーンを必要とする自動統合テストに便利です。

使用方法の詳細はリポジトリを参照してください: [github.com/zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)。

---

## Dockerの代替方法

v0.5.0ではネイティブランタイムがデフォルトです。代わりにDockerを使うには:

```bash
ths start --docker
```

---

## 関連情報

- [Zakuraノード](/zcash-tech/zakura-node)
- [Thus Spoke ZakuraのAkash](/guides/thus-spoke-zakura-akash)（クラウドデプロイ）
- [ZcashノードRPCとインデックス作成](/guides/zcash-node-rpc-and-indexing)
- 公式ブックとドキュメント: [github.com/zcashlabs/thus-spoke-zakura/tree/main/book](https://github.com/zcashlabs/thus-spoke-zakura/tree/main/book)
- ウェブサイト: [ths.zypherpunk.xyz](https://ths.zypherpunk.xyz/)
