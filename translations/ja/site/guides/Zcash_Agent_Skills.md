<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zcash Agent Skills: AIコーディングエージェント向け最新のZcash知識

[zcash-skills](https://github.com/zcashlabs/zcash-skills)は、[Zcash Labs](/zcash-organizations/zcash-labs)が公開しているオープンソースのエージェントスキル集です。スキルとは、AIコーディングエージェントがタスクに取り組む前に読み込む`SKILL.md`ファイルで、その横には詳しい参考資料が置かれています。このスキル集が作られたのは、ほとんどのモデルが古いZcashを学習しているためです。READMEの言葉を借りれば、「`zcashd`は非推奨で、OrchardプールはNU6.3で封印され、Ironwoodが後継となりました。開発スタックはZakura + lightwalletd/Zaino + `librustzcash`/`zakura-*`クレートです」。

このページでは、スキルの対象範囲、インストール方法、どの程度信頼できるかをまとめます。2026年11月下旬時点のリポジトリに基づいています（スキルの最終確認日は2026年11月26日です）。プロジェクトの[README](https://github.com/zcashlabs/zcash-skills#readme)が参照元です。

## 要約

- **2つのグループに14個のスキルがあります。** 汎用スキルが8個（ウォレット、支払い、ライトクライアント、プロトコルルール、Zakuraノード、zcash.jsSDK、Sprout移行、それらの中から適切なものを選ぶルーター）、[Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtestスタック内で作業するためのスキルが6個です。
- **フォルダー全体をインストールしてください。** スキル同士が参照し合うため、一部だけをコピーするとルーティングが機能しません。
- **事実情報は1つの表で管理されています。** バージョンや日付で変わる情報は[`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)に記録され、チェッカーと夜間ジョブが表と異なるスキル本文にフラグを立てます。
- **利用する前に日付を確認してください。** スキルのリポジトリは2026年11月26日に事実情報を最終確認し、NU7が稼働中であることを正しく記録しています。NU7は2026年11月6日、ブロック高3,543,405でメインネット上に有効化されました（[NU7](/zcash-tech/nu7)を参照）。イメージタグやパッケージのバージョンは変わる可能性があります。ブロック高やバージョンに関する情報は、必ず再確認してください。
- **MITライセンスです。** デフォルトブランチは`add-initial-skills`で、`main`ではありません。

## スキル

| スキル | 対象範囲 |
|:--|:--|
| `zcash` | タスクがウォレット、支払い、ライトクライアント、ノード、プロトコルの境界をまたぐ場合や、どのレイヤーが担当するのか不明な場合の出発点 |
| `zcash-wallet` | アカウント、シード、キー、ビューイングキー、ユニファイドアドレス、受信先の選択、ZIP 321の支払いリクエスト |
| `zcash-payments` | 支払いの作成、署名、送信、再試行、追跡。入力の選択、ZIP 317の手数料、メモ、有効期限、確認を扱います |
| `zcash-light-client` | コンパクトブロック同期、誕生日、ノートの検出、コミットメントツリー、再編成、lightwalletdまたはZainoに対するウォレットの復旧 |
| `zcash-protocol` | コンセンサスルール、ネットワークアップグレードの有効化、トランザクション形式（v5/v6）、証明の検証、ノードの検証 |
| `zcashjs` | [`@zcashlabs/zcash.js`](/guides/zcash-js) SDKをNode.jsやブラウザーで使う方法。チェーンの照会、ローカルウォレット、送信、シールド、PCZTの署名を扱います |
| `zakura` | [Zakura](/zcash-tech/zakura-node)フルノードの実行や統合。zcashd互換モード、プルーニングとスナップショット、Regtest、実験的なP2P v2スタックを扱います |
| `sprout-rescue` | zcashdの移行ツール（`z_setmigration`、`z_getmigrationstatus`）を使って古いSproutの資金を移す方法と、公開型になることとのトレードオフ（[Sprout](/zcash-tech/sprout)を参照） |
| `ths`と`ths-*`の5つのスキル | Thus Spoke Zakuraリポジトリ内の変更。`ths`ランチャー、ウォレットサーバー、ダッシュボード、ライブDocker検証、リリースを扱います |

`zcash-*`スキルは、プロジェクトが使用するノードやライブラリを問わず使えるように書かれています。`ths-*`スキルは特定のリポジトリについて説明しており、プロジェクトはエージェントに対し、そのリポジトリ固有の`AGENTS.md`とソースに照らして動作を確認するよう指示しています。

各スキルでは、エージェントが間違えやすいルールを説明しています。汎用スキルの例をいくつか挙げます。金額は整数のザトシで扱い、ZECは表示用にのみフォーマットします。送信がタイムアウトした場合は、むやみに再試行する失敗ではなく、照合すべき結果不明の状態として扱います。ZIP 321では、不明な`req-`パラメーターが1つでもあれば、リクエスト全体が無効です。ZIP 317の標準的な手数料はウォレットのポリシーであり、コンセンサスルールではありません。

## インストール

リポジトリをクローンし、`skills/`フォルダー全体をエージェントのスキルディレクトリにコピーしてください。READMEには2つの配置先が示されています。

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

代わりにURLを読み込むエージェントには、[`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md)を指定してください。このルートファイルから個々のスキルへ移動できます。これはエントリーポイントであり、それ自体はスキルではありません。同じスキル集は[zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/)でも閲覧できます。

実際のスタックでスキルを試すには、使い捨てのRegtest環境である[Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura)を実行してください。この環境には、ノード、ライトウォレットサーバー、ダッシュボード、フォーセット、開発用ウォレットが含まれており、複数のスキルはこれを前提に書かれています。ZecHubの[Thus Spoke ZakuraのAkash](/guides/thus-spoke-zakura-akash)ガイドでは、ホスト方法を1つ紹介しています。

## 事実情報の最新状態の維持

アップグレードのブロック高、ブランチID、イメージタグ、パッケージのバージョンなど、古くなりやすい情報は`docs/versioned-facts.md`という1つの表で管理されています。各項目には値、「確認済み」日付、出典が記載されています。`python3 docs/check-facts.py`は表と矛盾するスキル本文を報告し、`--upstream`は表の内容を、記載された上流の情報源とも照合します。夜間のドリフト検出ワークフローは、いずれかの不一致があると失敗します。2026年11月5日以降、チェッカーが受け入れるGitHubソースは、公式のZcash組織のものに限られています。

この仕組みで表と矛盾するスキル本文は検出できますが、表自体の情報がネットワークに追いついていない場合は検出できません。スキルのリポジトリは2026年11月26日に事実情報を最終確認し、NU7がメインネットで稼働中であることを記録しています。以前の表のスナップショットでは、NU7はまだドラフトとされ、Thus Spoke Zakuraノードのイメージは`zakuracore/zakura:1.7.0`に固定されていました（Zakuraはその後1.8.xをリリースしています）。ブロック高、バージョン、アップグレードに関する情報は、実際に使う前に[NU7](/zcash-tech/nu7)、[Zakuraノード](/zcash-tech/zakura-node)、[ネットワークアップグレード](/start-here/network-upgrades)の各ページ、またはZIPを確認してください。

## 評価

リポジトリには、事実チェッカーとは別に[エージェント評価](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)が含まれています。Thus Spoke Zakuraを対象にしたソース調査タスクが3つあり、それぞれに4つの評価基準があります。また、ルーティングのリクエストが17件あり、そのうち10件は特定のスキルを選ぶべきもの、7件は選ぶべきでない紛らわしいケースです。各タスクは、固定された同じソースを使い、新しい読み取り専用の`codex exec`セッションで同じモデル設定のもと、候補スキルを使う場合と使わない場合の2回実行されます。READMEではこれを「ネイティブな自動呼び出しのテストではなく、明示的なスキル読み込みのアブレーション」と呼んでいます。つまり、エージェントが自力でスキルを見つけられるかではなく、読み込まれたスキルが役立つかを測定します。

## 制限事項

- **仕様ではなく、指針です。** 正式な根拠となるのは[プロトコル仕様](https://zips.z.cash/protocol/protocol.pdf)と[ZIP](https://zips.z.cash)です。ルート`SKILL.md`自体も、ドラフトZIP、ウォレットの慣例、コンセンサスルールでは、それぞれの重みが異なるとエージェントに注意を促しています。
- **特定時点の情報です。** 事実情報の表にある「確認済み」日付を確認してください。あるリリースに対して正しいスキルでも、次のネットワークアップグレード後には誤りになることがあります。
- **対象を意図的に絞っています。** 14個のスキルのうち6個は、Thus Spoke Zakuraに特化しています。Zebra、Zallet、モバイルSDKを基盤に構築されたプロジェクトで利用できるのは、汎用スキルのみです。

## 履歴

`zcash-*`と`ths-*`のスキルは、[amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills)をもとに作成され、現在のThus Spoke Zakuraソースに照らして更新されました。Zcash Labsは2026年9月30日にリポジトリを作成し、10月に`zcashjs`と`sprout-rescue`のスキルを追加しました。また、ShieldedScanエクスプローラーのスキルに関するプルリクエストが公開されています。

## 関連ページ

- [Zcash Labs](/zcash-organizations/zcash-labs)：スキル、zcash.js、Thus Spoke Zakuraを提供する組織です。
- [Zcash JS開発者ガイド](/guides/zcash-js)：`zcashjs`スキルが扱うSDKです。
- [Thus Spoke ZakuraのAkash](/guides/thus-spoke-zakura-akash)：`ths-*`スキルで説明されているRegtestスタックのホスティング方法です。
- [Zakuraノード](/zcash-tech/zakura-node)：`zakura`スキルが扱うフルノードです。
- [開発者向けリソース](/start-here/developer-resources)：Zcash開発ツール全体の案内です。

## リソース

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills)（リポジトリ）
- [スキルのインデックスサイト](https://zcashlabs.github.io/zcash-skills/)
- [バージョン別の事実情報表](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [エージェント評価](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**最終更新：** 2026年11月
