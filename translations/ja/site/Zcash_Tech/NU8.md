<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# NU8をやさしく解説

*Zcashの家に新しい鍵を*

> **2026年12月19日時点の状況：** NU8は2026年12月17日03:33 UTC（米国時間帯では12月16日の夜）に、ブロック**3,685,000**でメインネット上で有効化されました。[ZIP 280](https://zips.z.cash/zip-0280)は2026年12月13日にこの高さを設定しました。現在もドラフトの状態です。NU8はブロック4,726,000でテストネット上で有効化されました。

## 要約

- NU8は最新のZcash[ネットワークアップグレード](/start-here/network-upgrades)です。量子コンピューターに備えてZcashを準備することが目的です。
- 公開型ZECに新しい種類のアドレスが導入されます。そこに送られたコインは、ハッシュ関数から作られた署名である**Bonsai**でのみ使用できます。
- **Sapling**プールは引き出し専用になります。引き続きSaplingコインを使用して移動できますが、新しいコインを入れることはできなくなります。
- トランザクションに新しい形式の**v7**が導入されます。旧形式も引き続き機能します。
- ブロック生成時間は25秒のままです。NU8は2026年12月17日にブロック3,685,000でメインネット上で有効化されました。

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## 対象読者

- ニュースで「NU8」や「量子耐性のあるZcash」を見て、簡潔な説明を知りたい初心者
- ZECを公開型アドレス、Saplingアドレス、またはハードウェアウォレットに保管している方
- リンク先として案内できるページを必要とするライターやモデレーター

<br/>

## Zcashの家

Zcashを3つの扉がある家だと想像してください。

- **ガラス張りの店舗**は公開型の側です。公開型`t`アドレスはBitcoinと同じように機能し、誰でも中を見ることができます。報道機関の推計では、公開鍵がすでに露出しているZECは約745万あります（[Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)）。
- **脇の扉**は、古いシールドされたプールである[Sapling](/zcash-tech/sapling)です。
- **金庫**は、新しいシールドされたプールである[Ironwood](/zcash-tech/ironwood)です。そのノートは、将来のポスト量子プロトコルに移行できます。

大規模な量子コンピューターが実現すれば、楕円曲線の数学に依存する古い鍵をいつか破る可能性があります。そのようなマシンは現在存在しません。Zcashの開発者は、誰も扉を試していないうちに、早めに鍵を交換することを望んでいます。

<br/>

## NU8で変わること

### 店舗に新しい鍵

現在、公開型コインはECDSA署名を使って使用されます。量子コンピューターはそれを偽造できる可能性があります。NU8では、コインの使用に**Bonsai**を使う新しい種類のアドレスが導入されます（[ZIP 274](https://zips.z.cash/zip-0274)）。Bonsaiはハッシュ関数のみから構成されており、優れたハッシュに対する高速な量子攻撃は知られていません。ハードウェアウォレットはそれを使って数秒で署名できます。Zcashに組み込むルールは[ZIP 273](https://zips.z.cash/zip-0273)に記載されています。

従来の公開型コインはこれまでどおり機能し、従来どおり使用できます。新しい保護が適用されるのは新しい種類のアドレスに送られたコインのみであるため、ウォレットが対応したらコインを移動する必要があります。

Bonsaiの設計は現在もレビュー中で、独立したセキュリティ監査はまだ受けていません。

### Saplingは引き出し専用に

NU8以降、Saplingプールに新しいものを入れることはできません（[ZIP 219](https://zips.z.cash/zip-0219)）。引き続きSaplingコインを使用し、Saplingアドレス間で送信したり、Ironwoodなどへ移動したりできます。マイナーはSaplingでブロック報酬を受け取れなくなります。

その理由は、量子攻撃でSaplingノートが破られた場合、それを復旧できないためです。入口を閉じることでプールの拡大を止め、開発者がIronwoodに注力できるようになります。Zcashは以前にも同様の対応を行いました。SproutはCanopyに新しいコインの受け入れを停止し、OrchardもNU6に停止しました。3.

SaplingコインはNU8によって凍結されません。別の提案では、2027年1月12日からすべてのSaplingの使用を一時停止します。まだ決定されていません。それまでにすべきことについては、[ZECをSapling](/using-zcash/moving-out-of-sapling)から移すをご覧ください。

### 新しいトランザクション形式、v7

トランザクション（transaction）は、仕切りのある配送箱のようなものです。v7形式（[ZIP 248](https://zips.z.cash/zip-0248)）では仕切りの一覧が合意されており、developerは箱を設計し直すことなく、後から新しい仕切りを追加できます。形式v5とv6も引き続き有効で、ノードは3つすべてを受け入れます。

### その他の変更

- ZIP 280には、ネットワーク持続可能性メカニズムの廃止ルール（[ZIP 233](https://zips.z.cash/zip-0233)）、明示的な手数料（[ZIP 2002](https://zips.z.cash/zip-2002)）、および資金配分の変更（[ZIP 1018](https://zips.z.cash/zip-1018)）も記載されています。この変更では、将来の開発・法的防衛基金のための新しいロックボックスを設け、Zcash Community Grantsの資金から50,000 ZECをネットワーク持続可能性メカニズムに移します。
- 開発者は、コンセンサスブランチID`0x42E13092`でアップグレードを識別します。

<br/>

## NU8で変わらないこと

- シールドされたプールが完全にポスト量子対応になるわけではありません。そのプールは後の段階で導入され、NU8はその準備を整えます。
- ブロック生成時間は25秒のままです。これは2026年11月6日に[NU7](/zcash-tech/nu7)によって設定された速度です。ブロック生成時間を20秒にする案は取り下げられました。

<br/>

## 必要な対応

### ZECを保有している場合

現時点では何もする必要はありません。ウォレットがNU8に対応したアップデートをリリースしたら、次の手順を行ってください。

1. ウォレットを更新します。
2. 公開型コインを新しいポスト量子アドレスに移動します。
3. Saplingコインを、ウォレットが提供する移行ツールでIronwoodに移動します。

古い公開型コインも引き続き使用できるため、それらを急いで移動する必要はありません。Saplingは異なります。2027年1月12日に一時停止が提案されているため、それまでに[Saplingコインを](/using-zcash/moving-out-of-sapling)移動してください。

### ウォレットを開発している場合

NU8はメインネット上で有効なため、ブランチIDと有効化の高さは確定しています。新しいアドレスでの受け取り、残高表示、署名、LedgerとKeystoneファームウェア、移行ツール、およびワンタイムキーの再利用防止に対応してください。

### ノードを運用している場合

NU8はブロック3,685,000以降、有効です。NU8メインネットに対応していないノードのリリースは、その高さより前で停止し、ネットワークから切り離されます。まだアップグレードしていない場合は更新してください。

- **Zebra**：[8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)（または8.0.0）を推奨します。どちらもNU8に準拠しています。ブロック3,777,123（2027年1月12日頃）までサポートされます。
- **Zakura**：[1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2)（または1.10.1 / 1.10.0）を推奨します。すべてメインネットのNU8に対応しています。サポート期間はブロック3,728,739（2026年12月下旬）頃に終了します。
- **lightwalletd**：[v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0)にアップグレードしてください。v0.6.3以前はV7トランザクションを解析できず、ブロック3,685,000で同期が停止します。

### 取引所またはマイニングプールを運用している場合

ブロック報酬をSaplingに支払うことはできなくなり、新しいコインをSaplingにシールドすることもできなくなります。Ironwoodまたは公開型の払い出しアドレス、および新しい種類のアドレスに対応する計画を立ててください。

<br/>

## コイン保有者の投票

独立したコイン保有者投票は12月5日から2026年12月8日午前8時（EST）まで実施されました（[告知](https://x.com/ZakuraZcash/status/2129364079995478024)はZakuraから発表されました）。質問は3つで、公開型トランザクションへのハッシュベース署名の導入、脆弱性が証明された場合の一時的なIronwood停止、Saplingへの預け入れ停止について尋ねました。約163万ZECが参加し、各質問で99.5%を超える賛成票が集まりました（[The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)、[CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)）。

この投票に拘束力はありません。ZODLは3つの施策すべての目的を支持しましたが、投票自体を支持したわけではありません。また、Saplingの預け入れはすでにドラフトのNU8対象範囲に含まれていると指摘しています（[ZODLのZcashコミュニティフォーラム](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)での見解）。開発者はZIPを通じてアップグレードを調整します。Ironwoodの停止は緊急時に関する投票の質問にすぎず、NU8にはそのような切り替え機能はありません。[シールドされたコイン保有者の投票](/zcash-tech/shielded-coinholder-voting)をご覧ください。

<br/>

## よくある誤解

- **「NU8によってZcashのすべてが量子耐性を持つ。」** 対象となるのは公開型の側で、Saplingの閉鎖が始まります。シールドされたプールを完全にポスト量子対応にするのは後の段階です。
- **「古いtアドレスが自動的に安全になる。」** 保護されるのは、新しいポスト量子アドレスに移動したコインのみです。
- **「NU8によってSaplingコインが凍結された。」** NU8以降も使用と移行は可能です。2027年1月12日からの一時停止は別途提案されており、まだ決定していません。
- **「投票でNU8が決まった。」** 投票に拘束力はありません。アップグレードはZIPと開発者が決定します。
- **「BonsaiはZIP248です。」** BonsaiはZIP274です。ZIP248はトランザクション形式です。
- **「ブロック生成が再び速くなる。」** ブロック生成時間は25秒のままです。

<br/>

## 用語集

| 用語 | 平易な説明 |
|---|---|
| NU8 | 最新のZcashネットワークアップグレード（メインネットでブロック3,685,000に有効化）。ZIP 280で定義されています |
| Post-quantum | 大規模な量子コンピューターによる攻撃に耐えるよう設計されたもの |
| Bonsai | 公開型コイン向けにハッシュ関数から構築された署名方式（ZIP 274） |
| Transparent address | `t`で始まり、Bitcoinアドレスと同じように機能する公開アドレス |
| Sapling | 古いシールドされたプールで、引き出し専用になります |
| Ironwood | 新しいシールドされたプールで、プライベートなZECを保管する場所です |
| v7 transaction | ZIP 248で定められた新しいトランザクション形式 |
| Consensus branch ID | 一連のネットワークルールを識別する番号 |

<br/>

## 参考資料

- [ZIP ZIP280：NU8ネットワークアップグレード](https://zips.z.cash/zip-0280)の導入
- [ZIP ZIP273：ポスト量子公開型プロトコル](https://zips.z.cash/zip-0273)
- [ZIP ZIP274：Bonsai、ポスト量子公開型署名方式](https://zips.z.cash/zip-0274)
- [ZIP ZIP219：Saplingチェーンのバリュープールへの新たな価値の追加を無効化](https://zips.z.cash/zip-0219)
- [ZIP ZIP248：拡張可能なトランザクション形式](https://zips.z.cash/zip-0248)
- [Zcashコミュニティフォーラム：独立したコイン保有者投票に対するZODLの見解](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura：Xでのコイン保有者投票の告知（2026年12月5日）](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block：Zcash保有者、ほぼ全会一致の投票でポスト量子アップグレードを支持（2026年12月8日）](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy：Zcash保有者、3つの量子セキュリティ対策を支持](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing：Zcashの開発者がBonsaiを発表（2026年12月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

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

_ZecHub向けに[Olly Okeev](https://x.com/OllyOkeev)が執筆しました。_
