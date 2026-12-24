<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NU8をやさしく解説

*Zcashの家に新しい鍵を*

> **2026年12月19日時点の状況:** NU8は2026年12月17日03:33 UTC（米国のタイムゾーンでは12月16日夜）にブロック**3,685,000**でMainnet上で有効化されました。[ZIP 280](https://zips.z.cash/zip-0280)は2026年12月13日にこのブロック高を設定しましたが、現在もドラフト状態です。NU8はブロック4,726,000でTestnet上で有効化されました。

## 要約

- NU8は最新のZcash[ネットワークアップグレード](/start-here/network-upgrades)です。量子コンピューターに備えてZcashを準備することが目的です。
- 公開型ZECに新しい種類のアドレスが追加されます。そこに送られたコインは、ハッシュ関数から作られた署名である**Bonsai**でのみ使用できます。
- **Sapling**プールは払い出し専用になります。Saplingコインの使用や移動は引き続きできますが、新しいコインを入れることはできなくなります。
- トランザクションに新しい形式の**v7**が追加されます。旧形式も引き続き使えます。
- ブロックの間隔は25秒のままです。NU8は2026年12月17日にブロック3,685,000でメインネット上で有効化されました。

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 対象読者

- ニュースで「NU8」や「量子耐性のあるZcash」を見て、概要を知りたい方
- 公開型アドレス、Saplingアドレス、またはハードウェアウォレットにZECを保管している方
- リンク先として使えるページを必要としているライターやモデレーター

<br/>

## Zcashの家

Zcashを3つの扉がある家だと考えてみてください。

- **ガラス張りの店先**は公開型の側です。公開型`t`アドレスはBitcoinと同じように機能し、誰でも中を見ることができます。報道機関の推定では、すでに公開鍵が知られているZECがおよそ745万あります（[Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)）。
- **脇の扉**は、古いシールドされたプールである[Sapling](/zcash-tech/sapling)です。
- **金庫**は、新しいシールドされたプールである[Ironwood](/zcash-tech/ironwood)です。そのノートは、将来のポスト量子プロトコルへ移行できます。

大規模な量子コンピューターが実現すれば、楕円曲線の数学に依存する古い鍵をいつか破れる可能性があります。現在、そのようなマシンは存在しません。Zcashの開発者は、誰も扉を試していないうちに、早めに鍵を取り替えることを望んでいます。

<br/>

## NU8で変わること

### 店先に新しい鍵を追加

現在、公開型コインはECDSA署名を使って使用されます。量子コンピューターなら、それを偽造できる可能性があります。NU8では、**Bonsai**（[ZIP 274](https://zips.z.cash/zip-0274)）を使ってコインを使用する新しい種類のアドレスが追加されます。Bonsaiはハッシュ関数のみから作られており、優れたハッシュに対する高速な量子攻撃は知られていません。ハードウェアウォレットなら、数秒で署名できます。これをZcashに組み込むルールは[ZIP 273](https://zips.z.cash/zip-0273)に記載されています。

古い公開型コインはこれまでどおり使え、現在と同じ方法で使用されます。新しい保護が適用されるのは、新しい種類のアドレスに送られたコインだけです。そのため、ウォレットが対応したら、コインを移す必要があります。

Bonsaiの設計は現在もレビュー中で、独立したセキュリティ監査をまだ受けていません。

### Saplingは払い出し専用に

NU8以降、Saplingプールに新たなコインを入れることはできなくなります（[ZIP 219](https://zips.z.cash/zip-0219)）。Saplingコインは引き続き使用でき、Saplingアドレス間で送ったり、Ironwoodなどへ移したりできます。マイナーはSaplingでブロック報酬を受け取れなくなります。

その理由は、量子計算による突破が起きた場合、Saplingのノートを復元できないためです。入口を閉じることでプールの拡大を止め、開発者がIronwoodに注力できるようにします。Zcashでは、以前にも同様の対応をしています。SproutはCanopyに新しいコインの受け入れを停止し、OrchardもNU6に停止しました。3.

Saplingのコインが凍結されることはありません。

### 新しいトランザクション形式、v7

トランザクションは、仕切りのある配送用の箱のようなものです。v7形式（[ZIP 248](https://zips.z.cash/zip-0248)）では、仕切りの一覧があらかじめ定められており、箱全体を設計し直さずに、開発者が後から仕切りを追加できます。v5とv6の形式も引き続き有効で、ノードは3つの形式すべてを受け入れます。

### その他の変更点

- ZIP 280には、ネットワーク持続可能性メカニズムの削除ルール（[ZIP 233](https://zips.z.cash/zip-0233)）、明示的な手数料（[ZIP 2002](https://zips.z.cash/zip-2002)）、および資金配分の変更（[ZIP 1018](https://zips.z.cash/zip-1018)）も記載されています。この変更により、将来の開発・法的防御基金用の新しいロックボックスが設けられ、Zcash Community Grantsの資金からZEC 50,000がネットワーク持続可能性メカニズムに移されます。
- 開発者は、コンセンサスのブランチID`0x42E13092`でアップグレードを識別します。

<br/>

## NU8で変わらないこと

- シールドされたプールが完全なポスト量子対応になるわけではありません。プールの対応は後の段階で行われ、NU8はその準備となります。
- ブロック間隔は25秒のままです。2026年11月6日の[NU7](/zcash-tech/nu7)で設定された速度です。20秒間隔の案は取り下げられました。

<br/>

## 必要な対応

### ZECを保有している場合

現時点で必要な対応はありません。お使いのウォレットがNU8に対応した更新版を公開したら：

1. ウォレットを更新します。
2. 公開型コインを新しいポスト量子アドレスに移します。
3. ウォレットが提供する移行ツールを使って、SaplingコインをIronwoodに移します。

古いコインも引き続き使用できるため、急ぐ必要はありません。

### ウォレットを開発している場合

NU8はメインネット（Mainnet）で有効化されているため、ブランチID（branch ID）と有効化ブロック高（activation height）は確定しています。新しいアドレスでの受け取り、残高、署名、LedgerおよびKeystoneのファームウェア、移行ツール、ならびにワンタイムキーの再利用防止への対応を追加します。

### ノードを運営している場合

NU8はブロック3,685,000以降有効です。NU8 Mainnetをサポートしないノードのリリースはそのブロック高の前に停止し、ネットワークから切り離されています。まだの場合はアップグレードしてください。

- **Zebra**: [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（または8.0.0）を推奨します。いずれもNU8に準拠しています。ブロック3,777,123（2027年1月12日頃）までサポートされます。
- **Zakura**: [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（または1.10.1 / 1.10.0）を推奨します。いずれもメインネット（Mainnet）のNU8をサポートしています。サポート期間はブロック3,728,739（2026年12月下旬）頃に終了します。
- **lightwalletd**: [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)へアップグレードしてください。v0.6.3以前はV7トランザクションを解析できず、ブロック3,685,000で同期を停止します。

### 取引所またはマイニングプールを運営している場合

ブロック報酬はもはやSaplingに支払うことができず、新しいコインをSaplingへシールドすることも機能しなくなります。Ironwoodまたは公開型の支払い用アドレスと、新しいアドレスタイプを計画してください。

<br/>

## コイン保有者への投票

独立したコイン保有者投票は、2026年12月5日から12月8日午前8時（米国東部標準時）まで実施されました（[発表](https://x.com/ZakuraZcash/status/2129364079995478024)はZakuraによるものです）。質問は3つで、公開型トランザクションへのハッシュベース署名の導入、脆弱性が証明された場合の一時的なIronwood停止、Saplingへの入金停止について尋ねました。およそ163万のZECが参加し、各質問で99.5%を超える賛成票が得られました（[The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)、[CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)）。

この投票に拘束力はありません。ZODLは3つの措置すべての目的を支持しましたが、投票自体を支持したわけではありません。また、Saplingへの入金停止は、すでにドラフトのNU8の範囲に含まれていると述べています（[ZODLによるZcashコミュニティフォーラムでの見解](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)）。開発者はZIPを通じてアップグレードを調整します。Ironwoodの停止は緊急時についての投票質問にすぎず、NU8にはそのようなスイッチはありません。[シールドされたコイン保有者の投票](/zcash-tech/shielded-coinholder-voting)をご覧ください。

<br/>

## よくある誤解

- **「NU8によってZcashのすべてが量子攻撃に耐えられるようになる。」** 対象となるのは公開型の側で、Saplingを閉じ始めます。シールドされたプールの完全なポスト量子対応は後の段階です。
- **「古いtアドレスは自動的に安全になる。」** 保護されるのは、新しいポスト量子アドレスに移したコインだけです。
- **「Saplingコインが凍結される。」** NU8の後も、使用と移行は引き続きできます。
- **「投票によってNU8が決まった。」** 投票に拘束力はありません。アップグレードはZIPと開発者が決定します。
- **「BonsaiはZIP 248である。」** BonsaiはZIP 274です。ZIP 248はトランザクション形式です。
- **「ブロック間隔がまた短くなる。」** ブロック間隔は25秒のままです。

<br/>

## 用語集

| 用語 | 平易な意味 |
|---|---|
| NU8 | ZIP 280で定義された、最新のZcashネットワークアップグレード（network upgrade）（メインネット（Mainnet）のブロック（block）3,685,000で有効化） |
| Post-quantum | 大規模な量子コンピューターによる攻撃に耐えるよう設計されています |
| Bonsai | ハッシュ関数から構築された、公開型コイン（transparent coins）向けの署名方式（signature scheme）（ZIP 274） |
| Transparent address | `t`で始まり、Bitcoinアドレスのように機能する公開アドレスです |
| Sapling | 古いシールドされたプール（shielded pool）で、出金専用になります |
| Ironwood | 新しいシールドされたプールで、プライベートなZECのための場所です |
| v7 transaction | ZIP 248による新しいトランザクション（transaction）形式です |
| Consensus branch ID | 一連のネットワークルールを識別する番号です |

<br/>

## 参考資料

- [ZIP 280: NU8ネットワークアップグレードの展開](https://zips.z.cash/zip-0280)
- [ZIP 273: ポスト量子公開型プロトコル](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai、ポスト量子公開型署名方式](https://zips.z.cash/zip-0274)
- [ZIP 219: Saplingチェーンの値プールへの新規価値の追加を無効化](https://zips.z.cash/zip-0219)
- [ZIP 248: 拡張可能なトランザクション形式](https://zips.z.cash/zip-0248)
- [Zcashコミュニティフォーラム: 独立したコイン保有者投票に関するZODLの見解](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Xでのコイン保有者投票の発表（2026年12月5日）](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Zcash保有者が圧倒的多数の賛成でポスト量子アップグレードを支持（2026年12月8日）](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Zcash保有者が3つの量子セキュリティ対策を支持](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Zcashの開発者がBonsaiを発表（2026年12月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 関連ページ

- [NU7](/zcash-tech/nu7)
- [Bonsaiをやさしく解説](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcashはポスト量子対応ですか？](/zcash-tech/is-zcash-post-quantum)
- [ポスト量子セキュリティ](/zcash-tech/post-quantum-security)
- [シールドされたコイン保有者の投票](/zcash-tech/shielded-coinholder-voting)
- [Zcashネットワークアップグレード](/start-here/network-upgrades)

_ZecHub向けに[Olly Okeev](https://x.com/OllyOkeev)が執筆。_
