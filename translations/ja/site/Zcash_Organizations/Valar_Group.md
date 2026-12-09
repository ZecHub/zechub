# Valar Group

**Valar Group**は、Zcashのスケーリング（scaling）と、ZEC保有者向けのプライバシー（privacy）を重視したガバナンス（governance）に取り組む独立したエンジニアリンググループです。主なプロジェクトは、プライバシーを保護したコイン保有者投票システムであるShielded Voteと、Project Tachyonと共同で主導するZcashフルノード（full node）である[Zakura](/zcash-tech/zakura-node)です。

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 概要

| | |
|---|---|
| **主導者** | Dev Ojha、Osmosisの共同創設者 |
| **注力分野** | プライベートなコイン保有者ガバナンス、フルノードソフトウェア、ウォレットの同期、ネットワークのスケーリング |
| **主なプロジェクト** | Shielded Vote、Zakura、プライベート情報検索（PIR） |
| **協力先** | Project Tachyon、ZODL、Zcash Foundation、Shielded Labs |

Valar Groupは独立したコントリビューターとして活動しており、プロトコルを所有しているわけではありません。プロトコルの変更は引き続き、ZIP、実装、レビュー、コミュニティによる意思表示を経て行われます。その役割は、こうしたプロセスを実際に運用できるようにするシステムを設計、構築し、公開することです。

## Shielded Vote

Zcashにはオンチェーン（on-chain）のガバナンスが自動的に備わっているわけではありません。コイン保有者による投票は、より広範な大まかなコンセンサス（consensus）形成に反映される参考情報です。Valar Groupは、保有者がシールドされた（shielded）残高から、身元や保有額を明かさずに投票できるよう、**Shielded Vote**を構築しました。

仕組みの概要は次のとおりです。

- **ZECにつき1票。** スナップショットの高さで保有している各IronwoodZECが1票として数えられます。投票者は、その高さで未使用の残高を保有していることを示すプルーフ（proof）を作成し、別のガバナンスキーで管理される投票ノート（note）を作成します。
- **暗号化された金額。** 各投票は16個の暗号化されたシェアに分割され、ランダムな時刻に送信サーバーへ送られるため、投票とその背後にあるノートを結び付けることはできません。金額は準同型暗号化のもとで合算されます。
- **プライベートなプルーフ。** プライベート情報検索を使い、ヌリファイア（nullifier）を明かさずにノートが未使用であることを示します。フォーラムの投稿によると、PIRコンポーネントはZellicによる監査を受けています。
- **共同管理。** 提案されている設計では、Project Tachyon、Zcash Foundation、ZODL、Shielded Labs、Valar Groupの代表者5人のうち2人によるコーディネーターのマルチシグが、投票ラウンドを作成し、バリデーターを承認します。少なくとも10人のバリデーターがチェーンを実行し、復号鍵のシェアを保有します。最終集計を復号するには、そのうち3分の2以上のしきい値が必要なため、単独の当事者が個々の投票を読み取ることはできません。

### NU7の投票

Valar Groupのシステムは、2026年のNU7コイン保有者投票で使用されました。8月24日のスナップショット時点でIronwoodにある使用可能なZECのみが投票でき、投票期間は8月25日から9月14日まででした。対象となる約360万ZECのうち、約240万が参加し、参加しきい値である100万ZECを上回りました。投票で決まった内容と参加方法については、[シールドされたコイン保有者投票](/zcash-tech/shielded-coinholder-voting)をご覧ください。

## Zakura

**Zakura**は、Zebraのコードベースを基盤とし、そのコンセンサスルールに準拠するZcashフルノードです。Valar GroupとProject Tachyonが共同で主導しています。バージョン1.0.0は、zcashdのサポート終了日である7月18日を前に、2026年7月15日にリリースされました。Ironwoodに対応し、zcashdインターフェースに準拠する互換モードを備え、スナップショットから起動できます。機能とセットアップについては[Zakuraノード](/zcash-tech/zakura-node)を、Zebraとの比較については[フルノード](/zcash-tech/full-nodes)をご覧ください。

## プライベート情報検索

シールドされたウォレットは、大量のチェーンデータをスキャンする必要があります。Valar Groupは、ウォレットがヌリファイアセット全体をダウンロードせず、関心のあるノートを明かすことなく、必要なプルーフを取得できるよう、PIRサービスとライブラリを構築しています。PIRはShielded Voteの中核をなす要素であり、より広く、プライベートなウォレット同期の高速化を目指しています。

## Ironwood

Orchardの脆弱性を受けて、Project Tachyon、Valar Group、ZODLは[Ironwood](/zcash-tech/ironwood)のアーキテクチャ策定を支援し、そのコンセンサスルールを作成するとともに、形式検証を行いました。Shielded LabsとZcash Foundationも参加し、FoundationはZebraでIronwoodを実装しました。

## 関連ページ

- [Zakuraノード](/zcash-tech/zakura-node)：Valar Groupが共同で主導するフルノード
- [シールドされたコイン保有者投票](/zcash-tech/shielded-coinholder-voting)：投票の仕組みと投票方法
- [Project Tachyon](/zcash-tech/project-tachyon)：Valar Groupが協力するスケーリングの取り組み
- [Shielded Labs](/zcash-organizations/shielded-labs)：Shielded Voteのマルチシグを構成する5つの組織の1つ
- [ZODL](/zcash-organizations/zodl)：Shielded Voteのマルチシグを構成するもう1つの組織

## 参考資料

- [コイン保有者投票チェーン](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925)、Zcashコミュニティフォーラム、2026年8月
- [Zcash第3四半期レポート：Zakuraがローンチ、プライバシープールの供給量が29%に回復](https://www.techflowpost.com/en-US/article/34628)、TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/)、Shielded Labs
