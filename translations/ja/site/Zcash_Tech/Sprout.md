<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Sprout

> Zcashは、Sproutのシールドされたプールとともに、2016年10月28日に開始されました。

> **警告:** NU7は2026年11月6日（UTC）にメインネットでブロック高3,543,405で有効化されました（[ZIP 259](https://zips.z.cash/zip-0259)を参照してください）。それ以降、Sproutプール内のZECは、バージョン4のトランザクションが無効になったため使用できません（ZIP 2003）。復旧方法の概要については、[資金の復旧](../using-zcash/recovering-funds)をお読みください。

## 要約

* SproutはZcashを開始し、2016年10月28日のジェネシスブロック以来稼働しています。
* 最初に実用的なzk-SNARKシールドされたトランザクション（shielded transactions）を提供しました。送信者、受信者、金額は隠されたままで、ネットワークはトランザクションを検証できます。
* 公開パラメータは、6人によるセレモニー（Ceremony）から得られました。参加者のうち誰か1人が秘密の断片を破棄すれば、安全性が保たれます。
* Sproutは、その後のすべてのアップグレードの基準です。ZIP 200では、そのルールをコンセンサスブランチID 0と定義しています。
* NU7以降、Sproutプールに残されたZECは使用できません。コインは焼却されたわけではありません。[資金の回収](/using-zcash/recovering-funds)を参照してください。

## 基本的な説明（Core Explanation）

ここで得られること: Sproutは、プライベートで検証可能な通貨が稼働中のブロックチェーン上で初めて動作した、Zcashの始まりです。

SproutはZcashネットワークの最初の開始であり、後の[ネットワークアップグレード](../start-here/network-upgrades)ではありません。2016年10月28日、ジェネシスブロックで稼働を開始しました。番号付きのZIPはSproutを定義していません。ZIPプロセスはOverwinterから後に始まったため、Sproutは当初のZcashプロトコル仕様と、その基盤となったZerocash構成によって説明されます。[Electric Coin Company](../zcash-organizations/electric-coin-company)（当時はZerocoin Electric Coin Company）は、Zooko Wilcoxの主導のもと、これを構築して提供しました。Sproutは、最初に実用的なzk-SNARKシールドされたトランザクションと当初のシールドされたプールを導入しました。これにより、人々は送信者、受信者、金額を隠したままZECを送信でき、ネットワークは残高の合計が一致することを検証できました。この名称は、チームが成長を期待した若く芽吹くチェーンを示していました。

これが重要な理由です。Sprout以前のすべての公開ブロックチェーンでは、あなたの支払いが公開されていました。誰でも、誰が誰にいくら支払ったかを見ることができました。Sproutは、これらの詳細を隠しながら、不正が行われていないことも証明できる最初の稼働中パーミッションレスネットワークでした。これは、現金や他人が読めない銀行明細書に期待するような、日常的な金融プライバシーにとって重要です。また、強力なオンチェーンプライバシーが、論文上の設計を超えて実際に機能することを示しました。これを可能にしたトラステッドセットアップのセレモニーは、後の暗号技術研究における参照点となりました。また、Sproutが搭載していた低速でメモリ負荷の高い証明システムこそが、2年後にチームがSaplingを構築する原動力となりました。

### 最初のシールドされたプール（First shielded pool）

Sproutは2種類のアドレスを作成しました。公開型アドレス（tアドレス）はBitcoinのように機能し、詳細は公開台帳に表示されます。シールドされたアドレス（zアドレス）は資金をSprout [シールドされたプール](../using-zcash/shielded-pools)に送ります。そこでは、送信者、受信者、金額が隠されたままになります。その仕組みは[zk-SNARKs](../zcash-tech/zk-snarks)です。これは、詳細を一切明かさずに、二重支払いがなく残高の合計が一致する有効なトランザクションであることを示せるゼロ知識proofです。Sproutは、これが稼働中の暗号資産で本番運用された最初の例でした。

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### セレモニー

Sproutのzk-SNARKsには一連の公開パラメータが必要であり、それらを安全に生成するには、セレモニーと呼ばれる一度限りのセットアップが必要でした。離れた場所にいる6人の参加者が、それぞれトキシックウェイストと呼ばれる秘密の断片を生成しました。誰かがすべての断片を再結合できれば、何もないところからZECを偽造できてしまいます。この設計は、そのリスクを単純なルールに変えました。少なくとも1人の参加者が自分の断片を破棄していれば、完全な秘密は再構築できず、偽造は不可能なままです。公に名前が明かされている参加者には、Zooko Wilcox、Andrew Miller、Peter Van Valkenburgh、Peter Todd、NCC GroupのDerek Hinchが含まれます。1人の参加者は匿名を選びました。

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### 起源

Sproutは、その後のすべての変更の基盤です。Overwinterでネットワークアップグレード（network upgrade）の仕組みが導入された際、元のルールにはコンセンサスブランチID 0というラベルが付けられました。これは、まだアップグレードが適用されていないことを意味します。それ以降のすべて（Overwinter、Sapling、Blossom、Heartwood、Canopy、NU5、NU6など）は、Sproutが始めたチェーン（chain）の上に成り立っています。ローンチは2016年8月に、10月28日のジェネシスに向けて発表されました。セレモニーはその数週間前に実施され、ジェネシスブロック（genesis block）にハードコードされたタイムスタンプは、2016年10月28日07:56 UTCです。

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## 視覚的な説明（Visual）/ たとえ（Analogy）

Sproutは、ガラス張りの壁を持つ最初の郵便局のように機能します。誰もが手紙が入ってきて出ていく様子を見られ、各切手の料金が支払われたことも確認できます。誰も封筒の宛名を読んだり、中身を見たりすることはできません。

セレモニー（Ceremony）は、元となる切手の型を6つに分割し、それぞれ異なる都市にいる6人に渡すような仕組みです。作業が終わると、各人は自分の断片を溶かします。たとえ1つでも断片が失われれば、誰もその型を再構築して偽造切手を印刷することはできません。

## よくある間違い

- **Sproutをネットワークアップグレード（network upgrade）と呼ぶこと。** Sproutはローンチそのものです。ブロック0から有効であるため、有効化高度はありません。
- **SproutのZIPを探すこと。** ZIPのプロセスは、後にOverwinterで始まりました。Sproutは、Zcashプロトコル仕様とZerocash構成によって説明されています。
- **Ceremonyの参加者6人全員を信頼しなければならなかったと考えること。** 自分の断片を破棄した誠実な参加者が1人いれば、偽造されたZECを排除するには十分です。
- **現在、自分のウォレット（wallet）がSproutプール（pool）を使用していると想定すること。** ほとんどのウォレットは、Sapling以降のより新しいシールドされた（shielded）プールを使用しています。
- **NU7後に、SproutからZECを移動できると期待すること。** バージョン4のトランザクション（transaction）はもはや有効ではないため、Sproutの資金は現在のネットワークで使用できません。

## 用語集

| 用語 | 平易な意味 |
|---|---|
| zk-SNARK | 送信者、受信者、金額を明かさずに、トランザクションが有効であることを示すゼロ知識proof |
| Shielded pool | 金額と当事者が隠されるZcashのプライベートな側面です。Sproutプールが最初のものです |
| z-address and t-address | zアドレスはシールドされており、詳細をプライベートに保ちます。tアドレスは公開型であり、詳細を公開台帳に表示します |
| The Ceremony | Sproutの公開パラメータを生成し、その後トキシックウェイストを破棄した2016年のマルチパーティセットアップです |
| Toxic waste | ZECを偽造できないように破棄する必要があった、セレモニーからの秘密鍵の断片です |
| Consensus branch id 0 | ネットワークアップグレード前の基準を意味する、Sproutのルールのラベルです |

## FAQ

Sproutは現在の私のZECやプライバシーを変更しますか？ いいえ。Sproutは歴史であり、あなたのZECが存在するチェーンを始めた開始時点です。現在のコインとプライバシーは、Sproutについて何かをする必要があるかどうかではなく、今使用しているウォレットとシールドされたプールによって決まります。

なぜSproutにはZIP番号がないのでしょうか？ZIPのプロセスは、Overwinterアップグレードとともに後から始まりました。Sproutは最初のローンチであり、Zcashプロトコル仕様と、その基礎となったZerocash構成で説明されています。ZIP 200では、SproutはコンセンサスブランチID 0、つまりあらゆるアップグレード以前のベースラインとして、後から振り返る形でのみ言及されています。

セレモニー（Ceremony）の6人を信頼する必要がありましたか？セットアップ（setup）は、6人のうち1人が正直であればよいように構築されていました。各参加者は秘密の一部を保持しており、たった1人の参加者がそれを破棄していれば、完全な秘密が再構築されることはなく、誰もZECを偽造できませんでした。5人の参加者は公に名前が明かされており、1人は匿名のままでした。

Sproutプールは、現在私のウォレットが使用しているものですか？ おそらく違います。Sproutは最初のシールドされたプールでしたが、Saplingのような後のアップグレードではより高速なシールドされた設計が導入され、現在ではほとんどのウォレットがより新しいプールを使用しています。Sproutは、プライベートで検証可能なトランザクションが稼働中のネットワークで実行できることを示した取り組みとして、今でも重要です。

SproutはBitcoinと何が違ったのですか？ Bitcoinでは、金額とアドレスが見える公開台帳にすべての支払いが記録されます。Sproutは、送信者、受信者、金額を隠しながら、ネットワークがトランザクションの有効性を確認できるシールドされたトランザクションを追加しました。公開型アドレスも維持されたため、両方の方式が同じチェーン上に存在します。

## 理解度を確認する

Sproutは、有効化ブロック高を持つネットワークアップグレードとよく呼ばれます。なぜそれは完全には正しくないのでしょうか？

<details>
<summary>答え</summary>

Sprout は、後のアップグレードではなく、Zcash の当初のローンチ（launch）です。2016年10月28日のジェネシスブロック（ブロック 0）以降有効であるため、示すべき有効化高度（activation height）はありません。ネットワークアップグレード（network upgrade）の仕組みは後から導入され、Sprout のルールを、あらゆるアップグレード以前のベースラインであるコンセンサス（consensus）ブランチ ID 0 として指定しました。
</details>

### リソース

[ZIP 200: ネットワークアップグレードの仕組み](https://zips.z.cash/zip-0200)

[Zcashネットワークアップグレード](https://z.cash/upgrade/)

[Electric Coin Company: ZcashのSprout開始](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company: セレモニーの設計](https://electriccoin.co/blog/the-design-of-the-ceremony/)

### 関連項目

[シールドされたプール](../using-zcash/shielded-pools)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Zcash ネットワークアップグレード](../start-here/network-upgrades)

[ZECとZcashとは何ですか](../start-here/what-is-zec-and-zcash)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

## 関連ページ

- [Overwinter](/zcash-tech/overwinter): Sprout後初のネットワークアップグレードです。
- [Sapling](/zcash-tech/sapling): Sproutに続く、より高速なシールドされた設計です。
- [zk-SNARKs](/zcash-tech/zk-snarks): Sproutトランザクションをプライバシー保護し、検証可能にするproofです。
- [シールドされたプール](/using-zcash/shielded-pools): Sproutプールを現在使用されているプールと比較します。
- [NU7](/zcash-tech/nu7): Sproutプールからの支出を終了したアップグレードです。
- [資金の回復](/using-zcash/recovering-funds): 古い残高に対する選択肢の背景です。

---

シリーズ: [ネットワークアップグレード索引](../start-here/network-upgrades) · 次へ: [Overwinter](../zcash-tech/overwinter)
