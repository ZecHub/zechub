<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Overwinter

> Overwinterは、Zcashのメインネットでブロック347,500（2018年6月26日 UTC）に稼働開始しました。

## 要約

* Overwinterは、Zcashの最初のネットワークアップグレード（network upgrade）で、2018年6月26日（UTC）にブロック（block）347,500で有効化されました。
* シールドされた（shielded）機能は追加されませんでした。その役割は、その後のすべてのアップグレードを安全に実施できるようにすることでした。
* Network Upgrade Mechanism（ZIP 200）は、各アップグレードにコンセンサス（consensus）ブランチIDと有効化ブロック高を付与します。
* 双方向リプレイ保護（ZIP 143）は、各署名（signature）を1つのブランチに紐づけるため、トランザクション（transaction）を別のブランチで再利用することはできません。
* トランザクションの有効期限（ZIP 203）は、設定されたブロック高までにマイニング（mining）されなかったトランザクションをメモリプール（mempool）から削除します。

## 基本的な説明

ここで得られること：Zcashが自身のルールを安全に変更する方法を学んだ経緯と、その基盤によってSaplingから始まる以後のすべてのアップグレードが可能になった理由です。

Overwinterは、ネットワーク開始後初となるZcash [ネットワークアップグレード（network upgrade）](../start-here/network-upgrades)です。複数のZcash改善提案で定義されています：[ZIP 200](https://zips.z.cash/zip-0200)、[ZIP 201](https://zips.z.cash/zip-0201)、[ZIP 202](https://zips.z.cash/zip-0202)、[ZIP 203](https://zips.z.cash/zip-0203)、および[ZIP 143](https://zips.z.cash/zip-0143)です。Overwinterでは新たなシールドされた（shielded）機能は追加されませんでした。代わりに、将来のアップグレードを安全に提供できるよう、プロトコルを強化しました。このアップグレードは、公式Zcashアップグレードページの[Electric Coin Company](../zcash-organizations/electric-coin-company)に文書化されています。

これが重要である理由です。稼働中のブロックチェーン（blockchain）のルール変更は危険です。誤ると、ネットワークの2つのバージョンで不一致が生じたり、あるチェーン（chain）向けのトランザクション（transaction）が別のチェーンにコピーされたりする可能性があります。Overwinter以前は、Zcashにはルール変更を調整するための標準的でリプレイ安全な方法がありませんでした。Overwinterがそれを解決しました。これにより、Zcashにはアップグレードのための正式なプロセスが提供され、同様に重要なこととして、双方向リプレイ保護（two-way replay protection）も提供されました。これにより、あるルールセットで有効なトランザクションを別のルールセットでリプレイできなくなります。この基盤により、Saplingおよびその後のすべてのアップグレードを問題なく有効化できるようになりました。

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### アップグレードの仕組み（The upgrade mechanism）

Overwinterにより、[ZIP 200](https://zips.z.cash/zip-0200)で定義されたネットワークアップグレード機構（Network Upgrade Mechanism）が導入されました。現在、すべてのアップグレードでは2つの事項が定義されています。1つは現在のルール群を示すコンセンサス・ブランチID、もう1つは新しいルールが有効になるブロック（block）であるアクティベーション高です。これにより、Zcashソフトウェアを実行しているすべての人は、切り替え前に更新するための明確な期間を得られます。

Overwinter自体は、メインネットのブロック347,500で有効化されました。

[ZIP 201](https://zips.z.cash/zip-0201)は、アップグレード前後にノードが互いをどのように扱うかを定めています。有効化前、ノードは同じバージョンを実行しているピアへの接続を優先します。有効化時、ノードは異なるコンセンサスブランチにあるピアとの接続を切断します。これにより、ネットワークは混乱するのではなく、新しいルールに沿って明確に分かれます。

### リプレイ保護（Replay protection）

あるチェーン（chain）で有効だったトランザクション（transaction）を誰かが別のチェーンで再ブロードキャストすることを、リプレイ（replay）といいます。Overwinterは、[ZIP 143](https://zips.z.cash/zip-0143)で定義されている新しい署名（signature）方式により、その可能性を防ぎます。ウォレット（Wallet）がトランザクションに署名すると、その署名は現在のチェーンのコンセンサス（consensus）ブランチIDにも紐付けられるようになりました。あるブランチ向けに署名されたトランザクションは、どちらの方向でも、他のどのブランチでも有効ではありません。これが双方向リプレイ保護（two-way replay protection）の意味です。

これは、[ZIP 202](https://zips.z.cash/zip-0202)で導入された新しいバージョン3のトランザクション（transaction）形式と連携して機能します。この形式は「Overwintered形式」と呼ばれることもあります。トランザクションがどのコンセンサス（consensus）ルール群に属するかを明確にする、fOverwinteredフラグとバージョングループIDが追加されました。副次的な利点として、新しい署名（signature）スキームにより、公開型トランザクションの検証速度も向上しました。

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### トランザクション（Transaction）の有効期限

[ZIP 203](https://zips.z.cash/zip-0203)はトランザクションの有効期限を追加しました。トランザクションは有効期限となるブロック高を設定できるようになりました。その高までにマイニングされなかった場合、ノードは未確認トランザクションの待機場所であるメンプールから削除します。これ以前は、トランザクションが長期間未確認のまま留まる可能性がありました。有効期限により、滞留したトランザクションは最終的に自動的に解消されます。これにより、利用者の不確実性が減り、メンプールが古い未マイニングのトランザクションで埋まることも防げます。

### 位置づけ

Overwinterは、2016年10月のメインネット開始後、Zcashにおける最初のネットワークアップグレードであり、Saplingに先立って意図的に実施されました。その役割は機能ではなくインフラストラクチャでした。まずアップグレード機構とリプレイ保護の仕組みを導入することで、以後のすべてのアップグレード（Sapling、Blossom、Heartwood、Canopy、NU5、およびその後のもの）に安全な有効化経路を与えました。

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## 視覚的説明 / たとえ話

Overwinterは、新しい時刻表に切り替わる鉄道のように機能します。全員が切り替え日（アクティベーション高（activation height））と、新しい時刻表の名称（コンセンサス・ブランチID（consensus branch ID））を事前に把握します。

すべてのチケットには、購入時に適用された時刻表が刻印されています。古い時刻表用のチケットは新しい時刻表では無効であり、新しい時刻表用のチケットも古い時刻表では無効です（双方向リプレイ保護（two-way replay protection））。各チケットには最終有効日も設定されているため、未使用のチケットがいつまでも残ることはありません（トランザクションの有効期限（transaction expiry））。

## よくある間違い

- **OverwinterがSaplingまたはシールドされた（shielded）アドレスを追加したと考えること。** シールドされた機能は何も追加されませんでした。Saplingはその4か月後に追加されました。
- **リプレイ保護が一方向でしか機能しないと考えること。** 署名（signature）は現在のコンセンサス（consensus）ブランチIDにコミットするため、どちらの方向でも他のブランチでは無効です。
- **6月25日と6月26日を2つの異なるイベントとして扱うこと。** 有効化は2018年6月26日01:37 UTCに行われましたが、多くの西側のタイムゾーンでは現地時刻で6月25日でした。
- **滞留したトランザクションがメモリプール（mempool）で永久に待機すると考えること。** 有効期限高の後、ノードはそれを削除します。
- **今日Overwinterについて何かする必要があると考えること。** 現在のすべてのZcashウォレットとノードは、すでにそのルールに従っています。

## 用語集

| 用語 | 平易な意味 |
|---|---|
| Network upgrade (NU) | Zcashのコンセンサスルールに対する協調的な変更で、指定されたブロック高で有効化されます |
| Consensus branch id | 現在のコンセンサスルールセットを識別する短いIDです |
| Activation height | ネットワークアップグレードの新しいルールが有効になるブロックです |
| Replay protection | あるチェーンで有効なトランザクションが別のチェーンで再利用されることを防ぐルールです |
| Mempool | ブロードキャスト済みであるものの、まだブロックにマイニングされていないトランザクションのプールです |
| Transaction expiry | 未マイニングのトランザクションが削除される、有効期限となるブロック高です |

## よくある質問

Overwinterは私のZECやプライバシーを変更しましたか？ いいえ。Overwinterは新機能を追加せず、シールドされたトランザクションにも触れていません。これは将来の安全なアップグレードのための基盤でした。あなたの資金とプライバシーには影響がありませんでした。

OverwinterはSaplingやシールドされたアドレスを追加しましたか？ いいえ。Overwinterはシールドされた機能を追加していません。後にSaplingを安全に有効化できるよう、基盤を整えました。

コンセンサス（consensus）ブランチIDとは何ですか？これは現在のルールセットを示す短いラベルです。トランザクションは署名される際にこれにコミットし、それによってZcashのリプレイ保護が実現されます。

なぜ6月25日とする情報源と6月26日とする情報源があるのですか？ Overwinterは2018年6月26日01:37 UTCに有効化されました。これはUTCでは真夜中を過ぎた直後であるため、多くの西側の時間帯では現地時刻がまだ6月25日でした。同じブロックであり、同じ瞬間です。

トランザクションの有効期限は何のためにありますか？ これは、決してマイニングされないトランザクションが永久に残らないことを意味します。有効期限高の後、ノードはそれを削除するため、滞留した支払いについて推測し続ける必要がありません。

何かする必要がありますか？いいえ。Overwinterは2018年に有効化されました。現在のZcashウォレット（wallet）またはノード（node）は、すでにこれらの規則に従っています。

## 理解度を確認しましょう

Overwinterは新しいシールドされた機能を追加しませんでした。それでも、なぜZcashの歴史において最も重要なアップグレードの1つと考えられているのでしょうか？

<details>
<summary>回答</summary>

これは、以後のすべてのアップグレードが依存する仕組みを構築したためです。Overwinterはネットワークアップグレード機構と双方向リプレイ保護を導入し、Zcashにコンセンサスルールを変更するための標準的で安全な方法を与えました。この基盤がなければ、Saplingとその後のアップグレードを円滑に有効化することはできませんでした。
</details>

### リソース

[ZIP 200：ネットワークアップグレード機構](https://zips.z.cash/zip-0200)

[ZIP 201：Overwinter](https://zips.z.cash/zip-0201)のためのネットワークピア管理

[ZIP 202：Overwinter](https://zips.z.cash/zip-0202)のためのバージョン3トランザクション形式

[ZIP 203：トランザクションの有効期限](https://zips.z.cash/zip-0203)

[ZIP 143：Overwinter](https://zips.z.cash/zip-0143)のためのトランザクション署名検証

[Overwinterネットワークアップグレード](https://z.cash/upgrade/overwinter/)

### 関連項目

[Zcashネットワークアップグレード](../start-here/network-upgrades)

[シールドされたプール](../using-zcash/shielded-pools)

[フルノード](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[ZECとは何か、およびZcash](../start-here/what-is-zec-and-zcash)

## 関連ページ

- [Sprout](/zcash-tech/sprout): Overwinter が基盤とした初回ローンチです。
- [Sapling](/zcash-tech/sapling): Overwinter が開いた道筋を初めて活用したアップグレードです。
- [Zcashネットワークアップグレード](/start-here/network-upgrades): 順番に並んだアップグレードの完全な一覧です。
- [トランザクション](/using-zcash/transactions): Zcash トランザクションがユーザーにとってどのように機能するかです。
- [フルノード](/zcash-tech/full-nodes): アップグレードのルールを適用するソフトウェアです。

---

シリーズ：[ネットワークアップグレード索引](../start-here/network-upgrades) · 前：[Sprout](../zcash-tech/sprout) · 次：[Sapling](../zcash-tech/sapling)
