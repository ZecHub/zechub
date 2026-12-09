<a href="https://github.com/zechub/zechub/edit/main/site/contribute/Contributing_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# ZecHubへの貢献


## 要約

- ZecHubは、Zcashについて学ぶ人々を支援しています。貢献内容は[zechub.wiki](https://zechub.wiki/)とZecHubのソーシャルチャンネルに掲載されます。
- Wikiページの執筆や修正、ページの翻訳、ニュースレター（newsletter）の執筆、動画の制作、グラフィックのデザイン、ツール（tools）の構築ができます。
- 採用された成果には、シールドされた（shielded）ZECで謝礼が支払われます。金額は固定のZEC価格ではなく、[報奨金額ポリシー](https://bounties.zechub.wiki/docs/bounty-amounts)に従います。
- 作業はGitHubで行います。Issueまたはプルリクエスト（PR）を作成し、メンテナーによるレビューを受けてください。
- 作業を始める前に、[スタイルガイド](/contribute/style-guide)に従い、[コミュニティリンク](/zcash-community/community-links)に参加してください。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/8eYDTyV39a4"
    title="How to Contribute to ZecHub!"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 貢献する方法

1. **会話に参加する。** [Discord](https://discord.gg/zcash)に参加し、[コミュニティリンク](/zcash-community/community-links)でフォーラムやその他のチャンネルを見つけて、取り組みたい内容を伝えてください。
2. **概要を読む。** [README](https://github.com/ZecHub/zechub/blob/main/README.md)で、プロジェクトの構成を確認してください。
3. **タスクを選ぶ。** [ZEC Bounties](https://bounties.zechub.wiki/)、[ZecHubのIssue](https://github.com/ZecHub/zechub/issues)、[ZecHub-WikiのIssue](https://github.com/ZecHub/zechub-wiki/issues)から募集中の作業を探すか、自分のアイデアを提案してください。
4. **変更を加えてPRを作成する。** [スタイルガイド](/contribute/style-guide)に従ってください。構成の参考として、同じセクションにある既存のページを使いましょう。
5. **レビューに対応する。** 準備ができたらメンテナーがPRをマージするか、PR上で修正を提案します。レビュアーが必要な場合は、[Discord](https://discord.gg/zcash)の#zechubチャンネルで尋ねてください。

GitHubを始めたばかりの方は、上の動画でIssueの作成からPRのマージまでの流れを確認できます。

## 貢献できること

| 貢献内容 | 内容 | 始め方 |
| --- | --- | --- |
| 開発作業 | Wiki、ウォレット（wallet）、アプリなど、Zcashエコシステムの構築に役立つ承認済みの作業 | [ZEC Bounties](https://bounties.zechub.wiki/)でタスクを選ぶか、提案する |
| Wiki：新規ページ | Zcash、ZECのユースケース（use case）、新規ユーザー向けガイド、コミュニティとエコシステム、プライバシー（privacy）ツールに関する教育資料 | Wikiで不足している内容を確認し、リポジトリにPRを作成する |
| Wiki：翻訳 | 既存のページを自分の言語に翻訳する | [翻訳同期に関する説明](https://github.com/ZecHub/zechub/blob/main/translation/README-sync.md)を参照する |
| Wiki：編集・修正 | 古くなった記述、誤字、リンク切れを修正する | ページ下部の編集リンクからPRを送信する |
| ニュースレター：新規号 | エコシステムの週間ニュースレターを執筆する | [Discord](https://discord.gg/zcash)の#zecweeklyで編集者に連絡し、[ニュースレターの手順](/contribute/zecweekly-newsletter)に従う |
| ニュースレター：翻訳 | ニュースレターを自分の言語に翻訳する | 言語と、公開する予定のチャンネルをチームに伝える |
| 動画チュートリアル | Zcashアプリのチュートリアル | zechub/tutorialsにPRを作成するか、[Discord](https://discord.gg/zcash)の#video-contentに動画を送る |
| ポッドキャストまたは番組 | ニュース番組、ポッドキャスト、トーク | [Discord](https://discord.gg/zcash)の#video-contentでアイデアを説明してください。高額の報奨金にはDAOの提案が必要です |
| クリエイティブな投稿 | 短い動画、GIF、ミーム、サムネイル | スタイルガイドに沿って制作し、[Discord](https://discord.gg/zcash)の#designで相談する |

ほかにアイデアはありますか？[Discord](https://discord.gg/zcash)の#generalでチームに伝えてください。DAOが支援するかどうかを判断できます。

## Wikiページ

Wikiでは、次の内容を扱っています。

- Zcashとその関連技術
- ZECのユースケース
- 新規ユーザー向けガイド
- Zcashコミュニティとエコシステム
- プライバシーエコシステムとツール

ページを執筆または変更する際は、[スタイルガイド](/contribute/style-guide)に従ってください。要約から始め、主張の出典を示し、古くなりやすい「最新」や「最終更新」といった表現は避けてください。

Wikiページの翻訳は、ソースハッシュのマニフェストを使って英語の原文と照合しています。[翻訳同期に関する説明](https://github.com/ZecHub/zechub/blob/main/translation/README-sync.md)では、古さの検出、同期の手順、保護対象用語の検証について説明しています。ZecHubの全体翻訳レート制限は、週あたり10ページです。

## 動画チュートリアル

Zcashアプリのチュートリアルを歓迎します。動画が基準を満たしていれば、ZecHubが投稿し、謝礼を支払います。以下はその一例です。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/qz4KzDjkqu8"
    title="WSL Install + zcashd Compile/Transaction Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 報酬

謝礼はシールドされたZECで支払われます。報酬額は固定のZECではありません。

1. [報奨金額ポリシー](https://bounties.zechub.wiki/docs/bounty-amounts)にある米ドルの範囲に、作業内容を**当てはめます**。
2. その範囲内で目標額を**選びます**。自動的に上限額になるわけではありません。
3. 公開されているZEC/米ドルの現物価格で**換算**し、報奨金にZECの金額を入力します。

```
zec_to_enter = usd_target / zec_usd_spot
```

小数点以下4桁に丸めてください。ポリシーファイルが正しい情報の基準です。このページとポリシーファイルの内容が異なる場合は、ポリシーが優先されます。報酬が支払われた作業は[ZEC Bounties](https://bounties.zechub.wiki/)に掲載されています。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Lb5Bvl1GkRQ"
    title="ZecBounties Explained | Earn ZEC by Contributing"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

次の3つの状態は、それぞれ異なります。

1. **マージ済み。** PRがリポジトリに受け入れられています。
2. **報酬承認済み。** スポンサーまたはDAOが報酬の支払いに同意し、金額が決まっています。
3. **支払い済み。** ZECがあなたのシールドされた統合アドレス（address）に届いています。

貢献がマージされただけでは報酬は承認されません。また、報酬が承認されただけでは支払いが完了したことにはなりません。

報酬を受け取るには、氏名とシールドされたアドレスを記入して貢献者申告フォームを提出してください。フォームについては、[ZecHubの構築に協力](/contribute/help-build-zechub)をご覧ください。

## よくある間違い

- **相談する前に始める。** 同じページに複数の人が取り組まないよう、[Discord](https://discord.gg/zcash)で執筆予定の内容を伝えてください。
- **変更される詳細をコピーする。** バージョンや金額を貼り付けるのではなく、公式ソースにリンクしてください。
- **マージされたPRは支払い済みだと思い込む。** 上記の3つの状態を確認してください。
- **スタイルガイドを確認しない。** レビュアーから修正を求められます。

## 関連ページ

- [スタイルガイド](/contribute/style-guide)：ZecHub向けの執筆方法
- [ZecHubの構築に協力](/contribute/help-build-zechub)：そのほかの支援方法と貢献者フォーム
- [ZecHub DAO](/contribute/zechub-dao)：資金提供の決定方法
- [コミュニティリンク](/zcash-community/community-links)：Discord、フォーラム、その他のチャンネル
