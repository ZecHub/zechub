# Shielded Labs

**Shielded Labs**は、スイスを拠点とする独立した寄付で運営される組織で、Zcashにエンジニアリングと研究の能力を加えています。掲げる使命は、持続可能性、安全性、ネットワークのスケーラビリティに重点を置き、人間の自由と自己主権を支える、止められないプライベートマネーを構築することです。

<OrgLinks items='[{"label": "ウェブサイト", "href": "https://shieldedlabs.net/"}, {"label": "プロジェクト", "href": "https://shieldedlabs.net/projects/"}, {"label": "チーム", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## 概要

| | |
|---|---|
| **拠点** | スイス。スイスの協会として設立 |
| **資金調達** | Zcashの保有者と支援者からの寄付 |
| **開発基金** | 開発基金およびブロック報酬から独立して運営 |
| **他組織との関係** | Electric Coin Company、Zcash Foundation、Zcash Community Grantsのいずれにも属していません |
| **重点分野** | 消費者向け製品ではなく、プロトコルの研究とエンジニアリング |

## プロジェクト

| プロジェクト | 内容 |
|---|---|
| [ネットワーク持続可能性メカニズム](https://shieldedlabs.net/nsm/) | ZcashのZEC総供給量上限2,100万枚の長期的な持続可能性を支えるための変更案です。任意のバーン、より緩やかな発行曲線、手数料のバーンなどが含まれ、ZIP 233、234、235で説明されています |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | Zcashのプルーフ・オブ・ワーク（proof-of-work）によるブロック生成に、プルーフ・オブ・ステーク（proof-of-stake）によるファイナリティを加える、ハイブリッド型コンセンサスアップグレード案です。[Crosslinkプロトコル](/zcash-tech/crosslink-protocol)をご覧ください |
| [動的手数料](https://shieldedlabs.net/fees/) | 類似のトランザクションに基づいて市場が決定するトランザクション手数料に関する取り組みです |
| [Zero](https://shieldedlabs.net/zero/) | 取引所、マイニングプール、ウォレットプロバイダーなどの組織向けの、オープンソースのZcashインフラソフトウェア一式です |
| [Ironwood](https://shieldedlabs.net/ironwood/) | Orchard脆弱性の発覚後、流通供給量の検証可能な健全性を回復したネットワークアップグレードと新しいシールドされたプールです |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Zcash向けの高保証な耐量子暗号に関する研究とエンジニアリングです |

Shielded Labsは、長期稼働するインフラとエンタープライズレベルのサポートを通じて、ノード運用者も支援しています。

## Epoch

Epochは2026年10月1日に発表されました。その目標は、量子コンピューター、AIを活用した攻撃、国家レベルの敵対者など、攻撃者の能力が変化しても安全性を保つ、本番環境で利用できる高保証な暗号技術です。形式検証を用いて、実装が暗号設計に適合していることを示します。

3人の暗号研究者が主導しています。

- **Ulrich Haböck**、首席暗号研究者。以前はStarkWareの暗号研究者、Polygon Labs（Polygon Zero）の応用暗号研究者を務めていました。
- **Luke Edwards**、暗号エンジニア。以前は2022年からAztecの暗号エンジニアリングチームに所属し、直近ではテクニカルリードを務めていました。
- **Suyash Bagad**、暗号エンジニア。以前はAztecに所属し、Barretenberg暗号ライブラリとPLONK系のプルーフシステムに取り組んでいました。

フェーズ1は研究と設計です。既存の研究を調査し、Zcashの安全性とパフォーマンス要件に照らして候補となる構成を評価し、具体的な耐量子設計案を作成します。[Project Tachyon](/zcash-tech/project-tachyon)やその他の取り組みと連携して進めます。目標は、2027年末までに本番環境で利用できる実装を完成させ、将来のネットワークアップグレードの基盤となり得るものにすることです。Shielded Labsによると、少なくとも128ビットの安全性を備え、最小限かつ十分に理解された仮定に基づき、形式検証される必要があります。

## Ironwood

2026年、Orchardのシールドされたプールにおける重大な偽造脆弱性が、Shielded Labsのセキュリティ研究者Taylor Hornbyによって発見されました。この脆弱性は、ZODLが主導した緊急ネットワークアップグレードによって修正されました。

その後、[Ironwood](/zcash-tech/ironwood)により、流通供給量に対する独立した信頼が回復しました。修正済みのOrchard回路を使う新しいシールドされたプールを作成し、元のOrchardプールを封鎖することで、資金がそこから移動できるのはZcashの既存のターンスタイルを通じる場合のみにします。Project Tachyon、Valar Group、ZODLは、アーキテクチャの策定、コンセンサスルールの作成、形式検証に協力しました。Zcash FoundationはZebraでIronwoodを実装しました。Shielded Labsは、脆弱性の発見と修正、解決策の設計とレビュー、稼働開始に向けたエコシステムの準備に参加しました。

## ガバナンス情報

Shielded Labsは、プロトコルに関する投票、ZCAPへの参加、コイン保有者が指定する資金調達、投票をサポートするウォレットを追跡する[ガバナンスページ](https://shieldedlabs.net/governance/)を公開しています。

Zcashは、プロトコル変更に自動オンチェーンガバナンスを採用していません。投票やコミュニティからの意見は、ラフコンセンサスのプロセスに反映される助言的なシグナルです。Shielded Labsのページは、そうしたシグナルをより簡単に確認し、検証できるようにすることを目的としています。[シールドされたコイン保有者による投票](/zcash-tech/shielded-coinholder-voting)と、[資金調達とガバナンスの概要](/zcash-community/zcash-governance)をご覧ください。

## 資金調達

Shielded Labsは寄付によって運営されています。2件の寄付が公表されています。

- 2026年1月20日、TylerとCameron Winklevossは、ネットワーク持続可能性メカニズム、Crosslink、動的手数料を支援するため、3,221ZEC（当時約120万米ドル）を寄付しました。これは2回目の寄付でした。2023年の最初の寄付は、Crosslinkチームの結成に役立ちました（[The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)）。
- 2026年2月6日、Vitalik ButerinはCrosslinkに2回目の寄付を行い、プロトタイプから、継続的に運用されインセンティブが付与されるテストネットへ移行し、さらに本番環境で利用できる段階を目指す取り組みを支援しました。

## 他組織との連携

Shielded Labsは独自に優先事項を定め、ZIPプロセスに従っており、ZODLおよびZcash Foundationと緊密に連携していると述べています。

## 関連ページ

- [Crosslinkプロトコル](/zcash-tech/crosslink-protocol)：Shielded Labsが取り組むプルーフ・オブ・ステークによるファイナリティの設計
- [Ironwood](/zcash-tech/ironwood)：流通供給量を回復したアップグレード
- [Project Tachyon](/zcash-tech/project-tachyon)：Epochが連携するスケーリングの取り組み
- [ZODL](/zcash-organizations/zodl)および[Zcash Foundation](/zcash-organizations/zcash-foundation)：Shielded Labsが連携する組織
- [Obscura Labs](/zcash-organizations/obscura-labs)：ナイジェリアの独立組織。その発表では、Shielded Labsの支援に謝意を示しています

## 出典

- [Shielded Labs：プロジェクト](https://shieldedlabs.net/projects/)、[Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/)、[Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs：「米国以外の独立組織」](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855)、Zcashコミュニティフォーラム
- [Winklevoss兄弟、独立したZcash開発を支援するためZECで120万ドルを寄付](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)、The Block
