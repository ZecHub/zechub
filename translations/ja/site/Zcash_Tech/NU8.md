<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8をわかりやすく解説

*Zcashの家に新しい鍵を*

> **2026年12月19日時点の状況：** NU8は、2026年12月17日03:33 UTC（米国の各時間帯では12月16日の夕方）に、メインネット（Mainnet）のブロック（Block）**3,685,000**で有効化されました。[ZIP 280](https://zips.z.cash/zip-0280)は2026年12月13日にこのブロック高を定めましたが、現在もドラフト（Draft）のままです。NU8はテストネット（Testnet）のブロック4,726,000で有効化されました。

## 要点

- NU8は、Zcashの最新の[ネットワークアップグレード](/start-here/network-upgrades)（Network Upgrade）です。Zcashを量子コンピューターに備えさせることが目的です。
- 公開型（Transparent）のZECに、新しい種類のアドレス（Address）が加わります。そこに送ったコインは、ハッシュ関数（Hash Function）を使った署名（Signature）である**Bonsai**でしか使用できません。
- **Sapling**プール（Pool）は、新規の入金を受け付けなくなります。Saplingのコインは引き続き使用や移動ができますが、新しいコインを入れることはできません。
- トランザクション（Transaction）に新しい形式**v7**が加わります。従来の形式も引き続き使えます。
- ブロック間隔は25秒のままです。NU8は2026年12月17日に、メインネットのブロック3,685,000で有効化されました。

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## どんな人向けですか

- ニュースで「NU8」や「量子コンピューターに耐性のあるZcash」を目にし、要点を知りたい方
- ZECを公開型アドレス、Saplingアドレス、またはハードウェアウォレット（Hardware Wallet）で保管している方
- 参照先として案内できるページを探している執筆者やモデレーターの方

<br/>

## Zcashの家

Zcashを、3つの扉がある家だと想像してみてください。

- **ガラス張りの店先**は公開型の部分です。公開型の`t`アドレスはビットコインと同じように機能し、誰でも中を見ることができます。報道による推計では、ここにある約745万ZECの公開鍵がすでに公開されています（[Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)）。
- **脇の扉**は[Sapling](/zcash-tech/sapling)で、以前からあるシールドされたプール（Shielded Pool）です。
- **金庫**は[Ironwood](/zcash-tech/ironwood)で、新しい方のシールドされたプールです。そのノート（Note）は、将来の耐量子（Post-Quantum）プロトコル（Protocol）に移行できます。

古い鍵は楕円曲線の数学に依存しているため、将来、大規模な量子コンピューターで開けられてしまう可能性があります。今のところ、そのような機械は存在しません。Zcashの開発者（Developer）は、まだ誰もドアノブに手をかけていないうちに、鍵を交換しておきたいと考えています。

<br/>

## NU8で変わること

### 店先に新しい鍵が付きます

現在、公開型のコインを使うにはECDSA署名が必要です。この署名は、量子コンピューターで偽造される可能性があります。NU8では、コインを使う際に**Bonsai**を用いる新しい種類のアドレスが加わります（[ZIP 274](https://zips.z.cash/zip-0274)）。Bonsaiはハッシュ関数だけで構成されており、安全なハッシュを量子コンピューターで短時間に破る方法は、研究者の間でも知られていません。ハードウェアウォレットなら、これを使って数秒で署名できます。これをZcashに組み込むためのルールは、[ZIP 273](https://zips.z.cash/zip-0273)に記載されています。

従来の公開型コインは引き続き、これまでと同じ方法で使えます。新しい保護が適用されるのは新しい種類のアドレスに送ったコインだけなので、ウォレット（Wallet）が対応したらコインを移す必要があります。

Bonsaiの設計はまだレビュー中で、独立したセキュリティ監査はまだ受けていません。

### Saplingは新規入金を受け付けなくなります

NU8以降、Saplingプールに新たな資金を入れることはできません（[ZIP 219](https://zips.z.cash/zip-0219)）。Saplingのコインは引き続き使用でき、Saplingアドレス間で送ったり、Ironwoodや別の場所に移したりできます。マイナー（Miner）は、Saplingでブロック報酬を受け取れなくなります。

これは、量子コンピューターによって暗号が破られた後では、Saplingのノートを復元できないためです。入口を閉じることでプールの残高が増えるのを防ぎ、開発者はIronwoodに集中できます。Zcashでは以前にも同じ措置が取られました。SproutはCanopyで、OrchardはNU6.3で新規入金を停止しました。

お持ちのSaplingのコインが凍結されることはありません。

### 新しいトランザクション形式、v7

トランザクションは、仕切りのある配送用の箱のようなものです。v7形式（[ZIP 248](https://zips.z.cash/zip-0248)）では、どの区画を設けるかがあらかじめ決まっています。開発者は、箱そのものを設計し直さなくても、後から区画を追加できます。v5とv6の形式も引き続き有効で、ノード（Node）は3つの形式すべてを受け付けます。

### その他の変更点

- ZIP 280には、ネットワーク持続可能性メカニズム（Network Sustainability Mechanism）の削除ルール（[ZIP 233](https://zips.z.cash/zip-0233)）、手数料（Fee）の明示（[ZIP 2002](https://zips.z.cash/zip-2002)）、資金配分の変更（[ZIP 1018](https://zips.z.cash/zip-1018)）も記載されています。この資金配分の変更では、将来の開発・法的防御基金のために新しい資金保管枠を設け、Zcash Community Grantsの資金のうち50,000 ZECをネットワーク持続可能性メカニズムに移します。
- 開発者は、コンセンサスブランチID（Consensus Branch ID）である`0x42E13092`で、このネットワークアップグレードを識別します。

<br/>

## NU8で変わらないこと

- シールドされたプールが完全な耐量子仕様になるわけではありません。そのようなプールは後の段階で導入され、NU8はその下準備となります。
- ブロック間隔は、2026年11月6日に[NU7](/zcash-tech/nu7)で設定された25秒のままです。20秒に短縮する案は見送られました。

<br/>

## 必要な対応

### ZECを保有している場合

今すぐ対応する必要はありません。お使いのウォレットがNU8に対応するアップデートを公開したら、次の手順を実行してください。

1. ウォレットを更新します。
2. 公開型のコインを新しい耐量子アドレスに移します。
3. ウォレットが提供する移行ツール（Migration Tool）で、SaplingのコインをIronwoodに移します。

従来のコインも引き続き使えるため、急ぐ必要はありません。

### ウォレットを開発している場合

NU8はメインネットで有効になっているため、ブランチIDと有効化ブロック高は確定しています。新しいアドレスでの受け取り、残高の取り扱い、署名、LedgerとKeystoneのファームウェア、移行ツール、および使い捨て鍵の再利用を防ぐ仕組みに対応してください。

### ノードを運用している場合

NU8はブロック3,685,000から有効です。メインネットでのNU8に対応していないノードのバージョンは、そのブロック高に達する前に停止し、ネットワークから切り離されています。まだ更新していなければ、更新してください。

- **Zebra**：[8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（または8.0.0）を推奨します。どちらもNU8に従います。サポートはブロック3,777,123（2027年1月12日頃）までです。
- **Zakura**：[1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（または1.10.1 / 1.10.0）を推奨します。いずれもメインネットのNU8に対応しています。サポートはブロック3,728,739前後（2026年12月下旬）で終了します。
- **lightwalletd**：[v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)に更新してください。v0.6.3以前ではV7トランザクションを解析できず、ブロック3,685,000で同期が止まります。

### 取引所やマイニングプールを運営している場合

Saplingへのブロック報酬の支払いはできなくなり、新しいコインをSaplingにシールドして入金することもできなくなります。支払い先としてIronwoodまたは公開型アドレスを使う準備をし、新しい種類のアドレスにも対応できるようにしてください。

<br/>

## コイン保有者投票

独立したコイン保有者投票は、2026年12月5日から12月8日午前8時（米国東部標準時）まで行われました（[告知](https://x.com/ZakuraZcash/status/2129364079995478024)はZakuraが行いました）。投票で問われたのは、公開型トランザクションへのハッシュベース署名の導入、脆弱性が確認された場合のIronwoodの一時停止、Saplingへの入金停止の3点です。約163万ZECが投票に参加し、いずれの設問でも「賛成」が99.5%を超えました（[The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)、[CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)）。

投票結果に拘束力はありません。ZODLは3つの措置すべての目的を支持しましたが、投票そのものを支持したわけではありません。また、Saplingへの入金に関する変更は、すでにNU8のドラフトの対象に含まれていると指摘しています（[ZODLの見解：Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)）。開発者はZIPを通じてネットワークアップグレードの調整を行います。Ironwoodの一時停止は、緊急時を想定した投票の設問にすぎず、NU8にはそのような機能はありません。[シールドされたコインの保有者による投票](/zcash-tech/shielded-coinholder-voting)もご覧ください。

<br/>

## よくある誤解

- **「NU8でZcash全体が量子コンピューターに対して安全になります。」** 対象は公開型の部分で、Saplingの閉鎖にも着手します。完全な耐量子仕様のシールドされたプールは、後の段階で導入されます。
- **「今までのtアドレスも自動的に安全になります。」** 保護されるのは、新しい耐量子アドレスに移したコインだけです。
- **「持っているSaplingのコインが凍結されます。」** NU8以降もコインは使用でき、移行もできます。
- **「投票でNU8が決まりました。」** 投票結果に拘束力はありません。ネットワークアップグレードの内容は、ZIPを通じて開発者が決めます。
- **「BonsaiはZIP 248です。」** BonsaiはZIP 274です。ZIP 248はトランザクション形式を定めています。
- **「ブロック間隔がまた短くなります。」** ブロック間隔は25秒のままです。

<br/>

## 用語集

| 用語 | わかりやすい説明 |
|---|---|
| NU8 | Zcashの最新のネットワークアップグレードです（メインネットのブロック3,685,000で有効化）。ZIP 280で定められています。 |
| Post-quantum | 大規模な量子コンピューターによる攻撃に耐えられるように設計されていることです。 |
| Bonsai | 公開型のコインに使う、ハッシュ関数に基づく署名方式です（ZIP 274）。 |
| Transparent address | `t`で始まり、ビットコインのアドレスと同じように機能する公開アドレスです。 |
| Sapling | 以前からあるシールドされたプールで、新規入金を受け付けなくなります。 |
| Ironwood | 新しい方のシールドされたプールで、ZECを非公開で保有する場所です。 |
| v7 transaction | ZIP 248で定められた新しいトランザクション形式です。 |
| Consensus branch ID | ネットワークのルールの組み合わせを識別する番号です。 |

<br/>

## 参考資料

- [ZIP 280：NU8ネットワークアップグレードの展開](https://zips.z.cash/zip-0280)
- [ZIP 273：耐量子の公開型プロトコル](https://zips.z.cash/zip-0273)
- [ZIP 274：公開型コイン向けの耐量子署名方式、Bonsai](https://zips.z.cash/zip-0274)
- [ZIP 219：Saplingチェーン残高プールへの新規入金の無効化](https://zips.z.cash/zip-0219)
- [ZIP 248：拡張可能なトランザクション形式](https://zips.z.cash/zip-0248)
- [Zcashコミュニティフォーラム：独立したコイン保有者投票に関するZODLの見解](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura：Xでのコイン保有者投票の告知（2026年12月5日）](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block：Zcash保有者がほぼ全会一致で耐量子対応を支持（2026年12月8日）](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy：Zcash保有者が3つの量子セキュリティ対策を支持](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing：Zcashの開発者がBonsaiを発表（2026年12月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## 関連ページ

- [NU7](/zcash-tech/nu7)
- [Bonsaiをわかりやすく解説](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Zcashは耐量子仕様ですか？](/zcash-tech/is-zcash-post-quantum)
- [耐量子セキュリティ](/zcash-tech/post-quantum-security)
- [シールドされたコインの保有者による投票](/zcash-tech/shielded-coinholder-voting)
- [Zcashのネットワークアップグレード](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev)がZecHub向けに執筆しました。_
