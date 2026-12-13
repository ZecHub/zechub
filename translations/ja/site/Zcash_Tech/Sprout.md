<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sprout.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sprout

> Zcashは2016年10月28日に、Sproutシールドされたプール（shielded pool）とともにローンチしました。

> **警告：** NU7は2026年11月6日（UTC）にメインネットのブロック高3,543,405で有効化されました（[ZIP 259](https://zips.z.cash/zip-0259)を参照）。それ以降、Sproutプールに残るZECは使用できません。バージョン4のトランザクション（transaction）が無効になったためです（ZIP 2003）。回収方法の背景については、[資金の回収](/using-zcash/recovering-funds)をお読みください。

## 要約

* SproutはZcashとしてローンチし、2016年10月28日のジェネシスブロック（genesis block）以来、稼働しています。
* 初めて実用的なzk-SNARKシールドされたトランザクションを実現しました。送信者、受信者、金額は隠される一方、ネットワークはトランザクションを検証できます。
* 公開パラメーターはセレモニー（Ceremony）で生成されました。これは6人が参加したセットアップで、参加者のうち1人でも自分の秘密の断片を破棄すれば安全性が保たれます。
* Sproutは、以降のすべてのアップグレードの基盤です。ZIP 200では、そのルールをコンセンサスブランチID 0として定義しています。
* NU7以降、Sproutプールに残っているZECは使用できません。コインが焼却されたわけではありません。[資金の回収](/using-zcash/recovering-funds)をご覧ください。

## 中心的な解説

ここで学べること：Zcashが始まったのはSproutです。プライバシーを守りながら検証可能な通貨が、ライブのブロックチェーン（blockchain）上で初めて稼働しました。

SproutはZcashネットワーク（network）の最初のローンチ（launch）であり、後年の[ネットワークアップグレード（network upgrade）](/start-here/network-upgrades)ではありません。2016年10月28日、ジェネシスブロック（genesis block）で稼働を開始しました。番号付きのZIPでSproutが定義されているわけではありません。ZIPのプロセスはOverwinterから後に始まったため、Sproutは当初のZcashプロトコル仕様と、その基盤となったZerocash構成によって説明されます。[Electric Coin Company](/zcash-organizations/electric-coin-company)（当時はZerocoin Electric Coin Company）が、Zooko Wilcoxの主導のもと、これを開発してリリースしました。Sproutによって、初の実用的なzk-SNARKシールドされたトランザクション（shielded transaction）と当初のシールドされたプール（shielded pool）が導入され、ネットワークが残高の整合性を検証しながら、送信者、受信者、金額を隠してZECを送れるようになりました。この名称は、チームが成長を期待していた、若く芽吹いたばかりのチェーン（chain）を表していました。

なぜ重要なのでしょうか。Sprout以前のすべての公開ブロックチェーンでは、支払いの内容が公開されていました。誰が誰にいくら支払ったかを、誰でも確認できたのです。Sproutは、詳細を隠しながら不正がないことを証明できる、最初のライブのパーミッションレスネットワークでした。これは、現金や、他人に読まれない銀行明細に期待するような、日常の金融プライバシーを守るうえで重要です。また、強力なオンチェーン（on-chain）プライバシーが、論文上の設計にとどまらず、実際に機能することも証明しました。それを可能にしたトラステッドセットアップ（trusted setup）のセレモニーは、後の暗号技術研究の基準となりました。また、Sproutに搭載された、低速で大量のメモリーを必要とするプルーフシステム（proving system）が、まさにチームを促し、2年後にSaplingを開発することにつながりました。

### 最初のシールドされたプール

Sproutでは、2種類のアドレス（address）が作られました。公開型（transparent）アドレス（tアドレス）はBitcoinのように機能し、詳細は公開台帳上で確認できます。シールドされたアドレス（zアドレス）は、資金をSprout[シールドされたプール](/using-zcash/shielded-pools)に送ります。そこでは送信者、受信者、金額が隠されます。その仕組みは[zk-SNARKs](/zcash-tech/zk-snarks)、つまり、詳細を明かすことなく、二重支払いがなく、残高の合計が正しく、トランザクションが有効であることを示せるゼロ知識（zero-knowledge）プルーフです。Sproutは、この仕組みが稼働中の暗号資産で本番環境に初めて導入された事例でした。

![Transparent transactions expose sender, receiver, and amount, while Sprout shielded transactions hide all three yet stay verifiable](/content-images/sprout-shielded-vs-transparent-61d3b1980c.webp)

### セレモニー

Sproutにおけるzk-SNARKsには、一連の公開パラメーターが必要でした。それらを安全に生成するために、セレモニーと呼ばれる1度限りのセットアップが行われました。離れた場所にいた6人の参加者が、それぞれトキシックウェイスト（toxic waste）と呼ばれる秘密の断片を生成しました。もし誰かがすべての断片を再構成できれば、何もないところからZECを偽造できてしまいます。このリスクを抑えるため、少なくとも1人の参加者が自分の断片を破棄すれば、秘密全体を再構成できず、偽造は不可能になるという単純なルールが設けられました。公に名前が明かされている参加者には、Zooko Wilcox、Andrew Miller、Peter Van Valkenburgh、Peter Todd、NCC GroupのDerek Hinchがいます。1人は匿名を選びました。

![The Ceremony: six participants generate private shards, then destroy the toxic waste, leaving only the public Sprout parameters](/content-images/sprout-ceremony-flow-ae16f6282a.webp)

### 起源

Sproutは、後のすべての変更の基盤です。Overwinterでネットワークアップグレードの仕組みが導入されたとき、元のルールにはコンセンサスブランチID 0というラベルが付けられました。これは、まだアップグレードが適用されていないことを意味します。それ以降のすべて（Overwinter、Sapling、Blossom、Heartwood、Canopy、NU5、NU6など）は、Sproutが始めたチェーン上にあります。ローンチは2016年8月に発表され、ジェネシスブロックは10月28日に予定されました。セレモニーはその前の数週間に行われ、ジェネシスブロックにハードコードされたタイムスタンプは、2016年10月28日07:56 UTCを示しています。

![Timeline from the August 2016 announcement through the parameter Ceremony to the October 28, 2016 Sprout launch](/content-images/sprout-timeline-348766352a.webp)

## ビジュアル / たとえ

Sproutは、ガラス張りの最初の郵便局のようなものです。誰もが手紙の出入りを見られ、切手の代金が支払われたことも確認できます。しかし、封筒に書かれた名前や中身は誰にも見えません。

セレモニーは、6つに分割した特別な切手の型を、別々の街にいる6人に渡すようなものです。作業が終わると、それぞれが自分の断片を溶かします。たとえ1つでも断片が失われれば、誰も型を再構成して偽の切手を印刷することはできません。

## よくある間違い

- **Sproutをネットワークアップグレードと呼ぶこと。** Sproutはローンチそのものです。ブロック0から有効であるため、有効化ブロック高はありません。
- **ZIPSproutを探すこと。** ZIPのプロセスは、後にOverwinterから始まりました。SproutはZcashプロトコル仕様とZerocash構造によって説明されます。
- **セレモニーの参加者6人全員を信頼する必要があったと思うこと。** 正直な参加者が1人いて、その人が自分の断片を破棄すれば、ZECの偽造を防ぐには十分です。
- **現在、ウォレットがSproutプールを使っていると思い込むこと。** ほとんどのウォレットは、Sapling以降に導入された、より新しいシールドされたプールを使っています。
- **NU7の後に、SproutからZECを移動できると期待すること。** バージョン4のトランザクションは無効になったため、現在のネットワークではSprout資金を使用できません。

## 2026年にSproutに何が起きたか

[Canopy](/zcash-tech/canopy)が2020年に有効化された時点で、Sproutは新たな価値を受け入れなくなりました。その後、NU7によって残っていた資金を使用する最後の方法も閉ざされました。

1. **2026年9月：** NU7のコイン保有者投票で、投票者はSproutトランザクションの無効化を支持しました。[シールドされたコイン保有者投票](/zcash-tech/shielded-coinholder-voting)をご覧ください。
2. **2026年11月6日：** NU7がブロック3,543,405で有効化されました。Sprout資金を使用できる唯一のトランザクション形式である、バージョン4のトランザクションを拒否します（[ZIP 2003](https://zips.z.cash/zip-2003)）。
3. **その後：** [CoinCentral](https://coincentral.com/zcash-nu7-mainnet-activation-sprout-freeze)が引用したZecStatsによると、プールには約12,224ZECが残っていました。その1週間前は、[CoinDesk](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)によると約22,263ZECでした。

これらのコインは、必要な鍵を持つ人であっても、現在のルールのもとでは使用できません。焼却されたわけではなく、発行済み供給量に含まれたままです。ZIP 2003では、将来のアップグレードでアクセスを復旧できる可能性を残していますが、支出が再び有効になることはないかもしれないとも警告しています。Sean Boweは、所有者が所有権を証明して資金を対応するプールに移す回収システムを提案していますが、回収の仕組みはまだ承認されていません。Sproutのアドレスは「zc」で始まるため、古いウォレットの記録を確認する際に役立ちます。

## 用語集

| 用語 | 平易な言葉での意味 |
|---|---|
| zk-SNARK | 送信者、受信者、金額を明かさずに、トランザクションが有効であることを示すゼロ知識プルーフ |
| シールドされたプール | 金額や当事者が隠されるZcashのプライベートな領域です。Sproutプールが最初のプールでした |
| zアドレスとtアドレス | zアドレスはシールドされており、詳細を非公開にします。tアドレスは公開型で、公開台帳上に詳細を表示します |
| セレモニー | Sproutの公開パラメーターを生成し、その後トキシックウェイストを破棄した、2016年のマルチパーティセットアップです |
| トキシックウェイスト | ZECを偽造できないよう、セレモニーで破棄する必要があった秘密鍵の断片です |
| コンセンサスブランチID 0 | Sproutのルールを示すラベルです。ネットワークアップグレードが行われる前の基準を意味します |

## よくある質問

Sproutによって、現在のZECやプライバシーに影響はありますか？SproutプールにZECをまだ保有している場合に限られます。NU7により、2026年11月6日にそのZECは使用できなくなりました。新しいプールにあるZECは影響を受けません。そちらでのプライバシーは、現在使用しているウォレットとプールによって決まります。

Sproutに残っているZECを、今でも回収できますか？現時点ではできません。回収の仕組みはまだ承認されていません。ZIP 2003では、将来のアップグレードでアクセスを復旧できる可能性を残していますが、実現しないかもしれないと警告しています。また、Sean Boweは回収システムを提案しています。コインは焼却されていません。

Sproutには、なぜZIP番号がないのですか？ZIPのプロセスは、Overwinterアップグレードによって後に始まりました。Sproutは当初のローンチであり、Zcashプロトコル仕様と、その基盤となったZerocash構造によって説明されます。ZIP 200がSproutに触れているのは後から振り返った文脈に限られ、ネットワークアップグレード前の基準として、コンセンサスブランチID 0としています。

セレモニーの6人を信頼する必要がありましたか？このセットアップは、参加者のうち1人が誠実であればよいように設計されていました。それぞれが秘密の断片を持ち、1人でも自分の断片を破棄すれば秘密全体を再構成できず、誰もZECを偽造できません。参加者5人の名前は公表され、1人は匿名のままでした。

Sproutプールは、今使っているウォレットのプールですか？おそらく違います。Sproutは最初のシールドされたプールでしたが、Saplingなどの後のアップグレードで、より高速なシールド方式が導入されました。現在、ほとんどのウォレットはより新しいプールを使っています。Sproutは、プライバシーを守りながら検証可能なトランザクションが、ライブネットワーク上で稼働できることを証明した成果として、今も重要です。

SproutはBitcoinと何が違うのですか？Bitcoinでは、すべての支払いが公開台帳に記録され、金額とアドレスが確認できます。Sproutでは、送信者、受信者、金額を隠しながら、トランザクションが有効であることをネットワークが確認できるシールドされたトランザクションが導入されました。また、公開型アドレスも維持されているため、両方の方式が同じチェーン上で利用できます。

## 理解度を確認しましょう

Sproutは、有効化ブロック高のあるネットワークアップグレードと呼ばれることがあります。なぜ、それは厳密には正しくないのでしょうか？

<details>
<summary>回答</summary>

SproutはZcashの最初のローンチであり、後のアップグレードではありません。2016年10月28日のジェネシスブロック（ブロック0）から有効であるため、示すべき有効化ブロック高はありません。ネットワークアップグレードの仕組みは後に導入され、Sproutのルールを、アップグレード前の基準となるコンセンサスブランチID 0として定義しました。
</details>

### リソース

[ZIP 200：ネットワークアップグレードの仕組み](https://zips.z.cash/zip-0200)

[Zcashネットワークアップグレード](https://z.cash/upgrade/)

[Electric Coin Company：ZcashSproutのローンチ](https://electriccoin.co/blog/zcash-sprout-launch/)

[Electric Coin Company：セレモニーの設計](https://electriccoin.co/blog/the-design-of-the-ceremony/)

[ZIP 2003](https://zips.z.cash/zip-2003)

[CoinDesk：Zcashが最も古いプライバシープールで1,600万ドルを凍結しようとしています](https://www.coindesk.com/tech/2026/11/05/zcash-is-about-to-freeze-usd16-million-in-its-oldest-privacy-pool)

### 関連項目

[シールドされたプール](/using-zcash/shielded-pools)

[zk-SNARKs](/zcash-tech/zk-snarks)

[Zcashネットワークアップグレード](/start-here/network-upgrades)

[ZECとは何か、Zcash](/start-here/what-is-zec-and-zcash)

[Electric Coin Company](/zcash-organizations/electric-coin-company)

## 関連ページ

- [Overwinter](/zcash-tech/overwinter)：Sproutの後に行われた最初のネットワークアップグレードです。
- [Sapling](/zcash-tech/sapling)：Sproutの後に登場した、より高速なシールド方式です。
- [zk-SNARKs](/zcash-tech/zk-snarks)：Sproutのトランザクションをプライベートかつ検証可能にするプルーフです。
- [シールドされたプール](/using-zcash/shielded-pools)：Sproutプールと現在使われているプールとの比較です。
- [NU7](/zcash-tech/nu7)：Sproutプールからの支出を終了させたアップグレードです。
- [資金の回収](/using-zcash/recovering-funds)：古い残高を回収する方法の背景について説明しています。

---

シリーズ：[ネットワークアップグレード一覧](/start-here/network-upgrades) · 次：[Overwinter](/zcash-tech/overwinter)
