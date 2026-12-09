# Valar Group

**Valar Group**は、ZcashのスケーリングとZEC保有者のためのプライベートなガバナンスに取り組む独立したエンジニアリンググループです。主なプロジェクトは、プライベートなコイン保有者投票システムであるShielded Voteと、Project Tachyonと共同で主導するZcashフルノードである[Zakura](/zcash-tech/zakura-node)です。

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## 概要

| | |
|---|---|
| **主導者** | Osmosisの共同創設者、Dev Ojha |
| **重点分野** | プライベートなコイン保有者ガバナンス、フルノードソフトウェア、ウォレットの同期、ネットワークのスケーリング |
| **主なプロジェクト** | Shielded Vote、Zakura、プライベート情報検索（PIR） |
| **協力先** | Project Tachyon、ZODL、Zcash Foundation、Shielded Labs |

Valar Groupは独立したコントリビューターとして活動しており、プロトコルを所有しているわけではありません。プロトコルの変更は引き続きZIP、実装、レビュー、コミュニティのシグナリングを経て行われます。その役割は、これらのプロセスを実用的にするシステムを設計、構築し、公開することです。

## Shielded Vote

Zcashには自動的なオンチェーンガバナンスはありません。コイン保有者による投票は、より広範な大まかなコンセンサス形成プロセスに反映される助言的なシグナルです。Valar Groupは、保有者が身元や保有額を明かさずにシールドされた残高から投票できるよう、**Shielded Vote**を構築しました。

仕組みの概要は次のとおりです。

- **1つのZECにつき1票。** スナップショット時点で保有されている各IronwoodZECは、1票として数えられます。投票者はその時点で未使用の残高を保有していることをプルーフし、別個のガバナンスキーで管理される投票ノートを作成します。
- **金額の暗号化。** 各投票は16個の暗号化されたシェアに分割され、ランダムな時刻に提出サーバーへ送信されるため、投票とその背後にあるノートを結び付けることはできません。金額は準同型暗号化によって合算されます。
- **プライベートなプルーフ。** プライベート情報検索を使って、ヌリファイアを明かさずにノートが未使用であることをプルーフします。フォーラムの投稿によると、PIRコンポーネントはZellicの監査を受けました。
- **共有管理。** 提案されている設計では、Project Tachyon、Zcash Foundation、ZODL、Shielded Labs、Valar Groupの代表者からなる2-of-5のコーディネーター・マルチシグが、投票ラウンドを作成し、バリデーターを承認します。少なくとも10人のバリデーターがチェーンを実行して復号キーのシェアを保有し、最終集計を復号するにはその3分の2以上のしきい値が必要です。そのため、単独の組織が個々の投票を読み取ることはできません。

### NU7の投票

Valar Groupのシステムは、2026年にNU7のコイン保有者投票を実施しました。8月24日のスナップショット時点でIronwoodに保有されていた、使用可能なZECのみが投票でき、投票期間は8月25日から9月14日まででした。対象となる約360万ZECのうち、約240万が参加し、参加しきい値の100万ZECを上回りました。投票で決まった内容と参加方法については、[Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)をご覧ください。

## Zakura

**Zakura**は、Zebraのコードベースを基に構築されたZcashのフルノードで、同じコンセンサスルールに準拠しています。Valar GroupとProject Tachyonが共同で主導しています。バージョン1.0.0は2026年7月15日にリリースされ、zcashdのサポート終了日である7月18日より前に公開されました。Ironwoodに対応し、zcashdインターフェースに準拠する互換モードを備え、スナップショットから起動できます。機能とセットアップについては[Zakura Node](/zcash-tech/zakura-node)を、Zebraとの比較については[Full Nodes](/zcash-tech/full-nodes)をご覧ください。

## プライベート情報検索

シールドされたウォレットは、大量のチェーンデータをスキャンする必要があります。Valar Groupは、ウォレットが必要なプルーフを取得する際に、ヌリファイアの集合全体をダウンロードせず、どのノートに関心があるかも明かさずに済むよう、PIRサービスとライブラリを構築しています。PIRはShielded Voteの中核をなす要素であり、より広く、プライベートなウォレット同期の高速化を目指しています。

## Ironwood

Orchardの脆弱性の発見後、Project Tachyon、Valar Group、ZODLは、[Ironwood](/zcash-tech/ironwood)のアーキテクチャ策定に協力し、そのコンセンサスルールを作成して形式検証を行いました。Shielded LabsとZcash Foundationも参加し、FoundationはZebraでIronwoodを実装しました。

## 関連ページ

- [Zakura Node](/zcash-tech/zakura-node)：Valar Groupが共同で主導するフルノード
- [Shielded Coinholder Voting](/zcash-tech/shielded-coinholder-voting)：投票の仕組みと投票方法
- [Project Tachyon](/zcash-tech/project-tachyon)：Valar Groupが協力するスケーリングの取り組み
- [Shielded Labs](/zcash-organizations/shielded-labs)：Shielded Voteのマルチシグを構成する5つの組織の1つ
- [ZODL](/zcash-organizations/zodl)：Shielded Voteのマルチシグに参加するもう1つの組織

## 出典

- [The Coinholder Voting Chain](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925)、Zcash Community Forum、2026年8月
- [Zcash Q3 Report: Zakura Launches, Privacy Pool Supply Returns to 29%](https://www.techflowpost.com/en-US/article/34628)、TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/)、Shielded Labs
