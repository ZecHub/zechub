# Zcash Community Grants

**Zcash Community Grants（ZCG）**は、Zcashエコシステムの公益のために継続的な開発やその他の活動を行う独立チームに資金を提供しています。5人の委員からなる委員会が申請を審査し、助成対象を決定します。ZCGはElectric Coin Company（現在の[ZODL](/zcash-organizations/zodl)）および[Zcash Foundation](/zcash-organizations/zcash-foundation)から独立しています。

<OrgLinks items='[{"label": "Website", "href": "https://zcashcommunitygrants.org/"}, {"label": "Committee", "href": "https://zcashcommunitygrants.org/committee/"}, {"label": "Funded projects", "href": "https://docs.google.com/spreadsheets/d/1FQ28rDCyRW0TiNxrm3rgD8ai2KGUsXAjPieQmI1kKKg/edit?gid=135980745#gid=135980745"}]' />

## 概要

| | |
|---|---|
| **決定者** | 5人の委員からなる委員会 |
| **選出方法** | Zcash Foundationが実施するZCAP投票 |
| **資金** | [ZIP 1016](https://zips.z.cash/zip-1016)に基づき、Zcashの3回目の半減期（halving）までブロック（block）補助金（block subsidy）の8% |
| **資金の管理者** | 助成金（grant）とマイルストーンへの支払いを行う[Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation) |
| **申請方法** | GitHubのイシューと、Zcashコミュニティフォーラムのスレッド |

## 仕組み

- **資金。** 8%の資金配分は、以前の[ZIP 1015](https://zips.z.cash/zip-1015)による資金配分が終了した際、NU6.1（ZIP 1016）の資金モデルに基づいて開始されました。現在のブロック間隔では、3回目の半減期にあたるブロック高4,406,400まで続き、時期は2028年11月頃です。その後、新たなZIPに置き換えられない限り、割り当ては終了します。
- **資金管理。** FPFは制限付き基金として資金を受け取り、管理します。委員会による資金提供の決定にFPF理事会の承認は必要ありませんが、ケイマン諸島の法律や報告義務に違反する決定について、FPFは拒否権を行使できます。
- **委員会。** 委員は、Zcash Foundationの投票メカニズムであるZCAPを通じて選出されます。一部の委員をコイン保有者の投票で選出する提案もフォーラムで議論されましたが、採用には至っていません。
- **透明性。** ZCGとFPFは、ダッシュボード、会議議事録、報告書を公開しています。承認済みの内容については、[助成対象プロジェクト一覧](https://docs.google.com/spreadsheets/d/1FQ28rDCyRW0TiNxrm3rgD8ai2KGUsXAjPieQmI1kKKg/edit?gid=135980745#gid=135980745)をご覧ください。

## 資金提供をめぐる議論

2026年10月、ZCGの自動資金提供の今後について、公の議論が始まりました。

- **10月26日。** Zcashの共同創設者Sean Boweが、ZCGへの自動割り当てである8%を終了し、資金配分の残りの期間はその分を[Network Sustainability Mechanism](https://shieldedlabs.net/nsm/)に送る一方、ZECの供給量は増やさないという草案を提出しました。ZCGは、すでに保有している資産を維持し、助成金の承認を続け、未履行のコミットメントを果たします。コイン保有者が管理する12%の基金には変更を加えません。この草案はNU7アップグレードには含まれておらず、発効には将来のネットワークアップグレード（network upgrade）が必要です。
- **トレジャリーの規模。** Boweは、ZCGが「1億2,500万ドル超」の資金を保有していると述べました。同氏の草案には、91,452.98 ZECと、米ドル建て資産約880万ドルが記載されており、未払いの助成金債務は240万ドルです。ZECのドル建て価値は価格に応じて変動します。
- **ZCG独自の提案。** 10月29日頃、ZCGは約91,500 ZECのうち約36,200をNSMに移し、半減期までに受け取る予定の割り当てを減らす案を提示しました。批判を受けた後、ZCGはこの提案を進めないことにしたと発表しました。
- **その他の案。** Sean BoweとZookoによる妥協案も議論されました。ZCGへの8%の割り当てを終了して将来の開発と法的弁護のためのロックされた基金に入れ、ZCGからマイナー（miner）準備金に50,000 ZECを拠出するという案です。

Zcashにはオンチェーン（on-chain）投票はありません。資金配分の変更はZIPのプロセスを通じて行われ、コイン保有者の投票やコミュニティの意見は参考情報として扱われます。[資金提供とガバナンスの概要](/zcash-community/zcash-governance)および[シールドされたコイン保有者投票](/zcash-tech/shielded-coinholder-voting)をご覧ください。この議論は進行中のため、状況についてはフォーラムとZIPリポジトリをご確認ください。

## 申請方法

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ItEwc1lzvzc"
    title="How to Submit a Grant Application via ZCG"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

1. **提案を準備します。** 件名と申請者情報、課題と解決策、スケジュールとマイルストーンを含む成果物、予算と資金要請、関連する経験とリスクを記載してください。
2. **GitHubで提出します。** Zcash Community Grantsリポジトリで新しいイシューを作成し、助成金申請テンプレートを使用してください。GitHubイシューが申請の公式記録になります。
3. **フォーラムに投稿します。** Zcash Community Grantsカテゴリーに、イシューと同じタイトルを付けたスレッドを作成し、簡単な概要とイシューへのリンクを掲載してください。
4. **審査に参加します。** イシューとスレッドを確認し、委員会やコミュニティからの質問に回答してください。
5. **結果。** 承認された提案は、資金提供と報告の段階に進みます。承認されなかった提案は、修正して再提出できます。

## 関連ページ

- [Financial Privacy Foundation](/zcash-organizations/financial-privacy-foundation)：ZCGの資金を管理し、支払います
- [コイン保有者主導の遡及型助成金](/zcash-organizations/coinholder-directed-retroactive-grants)：ZEC保有者が決定する別枠の12%基金
- [資金提供とガバナンスの概要](/zcash-community/zcash-governance)：誰がZcashに資金を提供し、統治しているか
- [開発基金](/start-here/development-fund)：ブロック報酬がどのように開発資金に充てられてきたか
- [Shielded Labs](/zcash-organizations/shielded-labs)：Network Sustainability Mechanismに取り組んでいます

## 出典

- [ZIP 1016](https://zips.z.cash/zip-1016)および[ZIP 1015](https://zips.z.cash/zip-1015)
- [ZCGとガバナンス](https://forum.zcashcommunity.com/t/zcg-and-governance/53562)、Zcashコミュニティフォーラム
- [Zcash共同創設者、助成金への補助金終了を提案](https://theblock.co/news/ecosystems/2026-10-27-zcash-co-founder-proposes-ending-grants-subsidy-citing-125-million-treasury-431847)、The Block、2026年10月27日
- [Zcash助成金委員会、4,600万ドルの提案を提示](https://cointelegraph.com/news/zcash-grants-46m-proposal-governance-backlash)、Cointelegraph、2026年10月30日
- [Zcash助成金委員会、98,000 ZEC](https://www.bankless.com/read/news/zcash-grants-committee-backs-down-on-plan-to-give-up-98-000-zec.md)を放棄する計画を撤回、Bankless、2026年11月4日
