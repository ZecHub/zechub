<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopyは、2020年11月18日（UTC）、ブロック1,046,400でZcashメインネット（mainnet）に導入されました。

> **歴史的記録。** このページでは、Canopyが2020年11月18日に有効化された時点での内容を説明しています。その後のネットワークアップグレードによって、これらのルールが変更されている場合があります。現在の状態については、[ネットワークアップグレード](/start-here/network-upgrades)をご覧ください。

CanopyはZcashの5番目のネットワークアップグレード（network upgrade）であり、ネットワークアップグレード4（NU4）とも呼ばれます。[ZIP 251](https://zips.z.cash/zip-0251)によって導入され、2020年11月18日（UTC）、メインネットのブロック1,046,400で有効化されました。これはZcashで初めてのブロック報酬の半減期と同じタイミングでした。Canopyは主にガバナンス（governance）と金融政策に関するアップグレードでした。従来の創設者報酬を終了し、新たなZcash開発基金を開始しました。この基金からは、Electric Coin Company、Zcash Foundation、および独立した助成金の受給者に資金が支払われます。この基金の方針は、2019年に行われた長期にわたるコミュニティのガバナンスプロセスを経て策定されました。

## 概要

| | |
|---|---|
| **有効化** | メインネットのブロック1,046,400、2020年11月18日（UTC） |
| **別名** | ネットワークアップグレード4（NU4）、Zcashの5番目のネットワークアップグレード |
| **導入元** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **主な変更点** | 創設者報酬を開発基金に置き換え |
| **基金の割合** | 各ブロック報酬の20%。マイナーは80%を受け取ります |
| **基金の配分** | 35%をBootstrap（ECC）、25%をZcash Foundation、40%をMajor Grantsに配分 |
| **Sproutプール** | このブロック以降、新たな価値を追加できません。NU7（2026年11月6日）以降、プール内に残っているZECは使用できません |

## 重要性

Zcashには背後に企業がないため、ブロック報酬から自らの開発資金を賄っています。初期の開発資金となった創設者報酬は、最初の半減期に終了する予定でした。その後継となったのがCanopyです。これは各ブロック報酬の一定割合を開発基金に振り向け、誰が受け取るかを定めました。この仕組みは、その後のアップグレードによって改良され、[NU6.1](/zcash-tech/nu6-1)に至っています。

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## 開発基金

Canopyは従来の創設者報酬を終了し、Zcash開発基金に置き換えました。この変更はZcashで初めての半減期と同じブロックで行われ、ブロック報酬は6.25 ZECから3.125 ZECに減少しました。そのため、マイナーは報酬が半分になったその日に、減額後の報酬の一部が開発資金に回され始めるのを目にしました。

基金は、2020年11月のこの最初の半減期から2024年の2回目の半減期まで、4年間運用される予定でした。合意された方針は[ZIP 1014](https://zips.z.cash/zip-1014)にまとめられています。資金を実際に移動させるコンセンサスの仕組みが、資金ストリームのメカニズムです。[ZIP 207](https://zips.z.cash/zip-0207)では、ブロック補助金の一部を指定された受取人に送るための一般的な仕組みが導入され、[ZIP 214](https://zips.z.cash/zip-0214)では、開発基金の具体的なルールと受取人のアドレスが定められました。

## 資金の配分

開発基金には、各ブロック報酬の20%が割り当てられます。残りの80%はマイナーが受け取ります。この20%は、ZIP 1014に従って3つに分配されます。

1. 35%は、Electric Coin Companyの親組織であるBootstrap Projectに配分されます。
2. 25%はZcash Foundationに配分されます。
3. 40%は、独立した取り組みに資金を提供し、Zcash Foundationが運営するMajor Grantsに配分されます。Major Grantsは後にZcash Community Grants（ZCG）となりました。

基金ではなくブロック報酬全体を基準にすると、Electric Coin Companyに7%、Zcash Foundationに5%、Major Grantsに8%が割り当てられます。どちらの表し方も、同じ割合を示しています。

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Sproutプールの変更

Canopyでは、最も古いシールドされたプールの段階的な廃止も始まりました。SproutはZcashで最初に導入されたシールドされたプールであり、Canopyは[ZIP 211](https://zips.z.cash/zip-0211)を通じて、その廃止に着手しました。

Canopyが有効化された時点から、Sproutプールに新たな価値を追加することはできなくなりました。技術的には、すべてのJoinSplitのvpub_oldフィールドがゼロでなければなりません。Sproutにすでにある資金は引き出せるため、誰も資金を取り出せなくなるわけではありませんが、プールの残高は今後減る一方です。これは、旧式のSproutプールを段階的に廃止し、より新しいシールドされたプールに移行するための第一歩でした。その後、NU7によってSproutに残っていたZECが使用できなくなりました。詳しくは[Sprout](/zcash-tech/sprout)をご覧ください。

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## 技術的な追加事項

資金配分の変更とともに、Canopyでは2つの小規模な技術ZIPも導入されました。[ZIP 212](https://zips.z.cash/zip-0212)では、受取人がSaplingのエフェメラル秘密鍵を導出する方法を変更し、ノートの平文から導出するようになりました。[ZIP 215](https://zips.z.cash/zip-0215)では、Ed25519署名を検証するための明示的なルールを定め、どの署名を有効とみなすかについて、すべてのノードで合意できるようにしました。

## 基本的な説明

Zcashには背後に企業がないため、ブロック報酬から自らの開発資金を賄っています。創設者報酬は初期の開発を支え、最初の半減期に終了する予定だったため、その期限までに後継となる仕組みを用意する必要がありました。その後継がCanopyです。ZIP 207では、ブロック補助金の一部を指定された受取人のアドレスに送る、資金ストリームの一般的な仕組みが導入され、ZIP 214では開発基金の具体的なルールとアドレスが定められました。基金ではなく報酬全体を基準にすると、ECCに7%、Zcash Foundationに5%、Major Grantsに8%が割り当てられます。これは、同じ割合を異なる基準で表したものです。

Canopyでは、Zcashで最も古いシールドされたプールであるSproutの廃止も始まりました。有効化以降、すべてのJoinSplitのvpub_oldフィールドはゼロでなければならず、価値をSproutから引き出すことはできますが、再び追加することはできません。

## 視覚的なたとえ

Canopyは、スタートアップの創業者への給与支給期間が終わり、憲章に基づく運営に移る瞬間のようなものです。そのブロック以降、ネットワークが新たに発行する1ドルごとに20セントが維持管理のために確保され、3つの部門に35/25/40の割合で配分されます。同時に、旧式の倉庫（Sprout）は新たな保管のために閉鎖されます。誰でも自分の品物を取り出せますが、新しい品物を入れることはできません。

## 詳細

資金ストリームは信頼に頼るのではなく、コンセンサスによって強制されます。コインベースが指定された受取人に定められた割合を支払わないブロックは、ノードによって拒否されます。Canopyは意図的に半減期のブロックで導入されたため、マイナーは報酬が半分になるのと同時に、その減額後の報酬の一部が開発資金に回され始めるのを目にしました。ZIP 212ではSaplingのエフェメラル秘密鍵の導出方法が変更され（ノートの平文から導出するようになり）、ZIP 215ではEd25519署名の受け入れに関する明示的なルールが定められました。これによりすべてのノードが同じ方法で署名を検証できるようになり、コンセンサスの曖昧さにつながる問題がいくつも解消されました。

## よくある間違い

- **Canopyが半減期そのものだと思うこと。** 2つは同じブロックで有効化されましたが、別々の変更です。ZIP 251（Canopy）と発行スケジュールの変更は別のものです。
- **20%がマイナーの新たな取り分から差し引かれると考えること。** マイナーは80%を受け取り、基金にはブロック報酬の20%が割り当てられます。
- **Sproutの資金が凍結または破棄されたと思うこと。** 引き出しは引き続き可能で、新たな入金のみが停止されました。
- **「基金の35/25/40」と「報酬の7/5/8」は異なる配分だと考えること。** 基準が異なるだけで、同じ割合です。
- **Canopyを暗号技術のアップグレードと呼ぶこと。** 主にガバナンスと金融政策に関する変更であり、技術的なZIPは小規模な調整でした。


## 用語集

| 用語 | 平易な説明 |
|---|---|
| 創設者報酬 | 最初の半減期に終了する予定で、Zcashの初期の開発資金を支えた従来の資金調達モデルです |
| 開発基金 | 各ブロック報酬の20%を開発資金に充てる仕組みです。Canopyによって設けられ、2回目の半減期まで運用されました |
| ブロック報酬（補助金） | 各ブロックのマイニング時に新たに生成され、支払われるZECです |
| 半減期 | ブロック報酬が半分になる予定されたイベントです |
| 資金ストリーム | ブロック補助金の一部を指定された受取人のアドレスに送るコンセンサスの仕組み（ZIP 207）です |
| Sproutプール | Zcashの最初のシールドされたプールです。Canopyによって新たな価値の追加が停止されました |

## よくある質問

<FaqItem q="Does Canopy change my ZEC or my privacy?">

いいえ。Canopyは、開発資金の調達方法といくつかの技術的なルールに関するものです。お客様の残高やシールドされたトランザクションに影響はありません。

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

CanopyはZcashで初めての半減期と同じブロックで有効化されました。半減期によって報酬は6.25 ZECから3.125 ZECに減少しました。半減期はZcashの金融政策の一部です。Canopyの役割は、減額後の報酬の一部をどのように使うかを定めることでした。

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Zcashを開発する人々に資金を提供します。資金はBootstrap Projectを通じてElectric Coin Companyに、Zcash Foundationに、そして独立した取り組みを支援するMajor Grantsに送られます。

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

もう使用できません。Canopyの後も、Sproutにすでにある資金は引き出せましたが、新たな価値を追加することはできませんでした。NU7は2026年11月6日に有効化され、Sproutを使用できる唯一の形式であるバージョン4のトランザクションを拒否します。そのため、プールに残っているZECは現在使用できません。詳しくは[Sprout](/zcash-tech/sprout)をご覧ください。

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

いいえ。基金は、2020年11月の最初の半減期から2024年の2回目の半減期まで、4年間運用される予定でした。これにより、コミュニティは仕組みを見極めたうえで、改めて検討する時間を得られました。

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopyでは、3者への資金配分と資金ストリームの仕組みが整えられました。その基盤の上に構築された開発基金は、NU6やNU6.1など、その後のアップグレードで再検討され、形を変えてきました。

</FaqItem>

## 理解度を確認する

**CanopyはZcashで初めての半減期とまったく同じブロックで有効化されました。なぜこのタイミングが選ばれたのでしょうか。また、Canopyがなければ、開発資金はどうなっていたでしょうか。**

従来の創設者報酬は、最初の半減期に終了する予定でした。Canopyがなければ、半減期後の減額されたブロック報酬はすべてマイナーに支払われ、プロトコルレベルで開発資金を調達する仕組みがなくなっていました。Canopyはそのブロックで創設者報酬を開発基金に置き換え、資金調達が途切れないようにしました。

## リソース

- [ZIP 251：Canopyネットワークアップグレードの導入](https://zips.z.cash/zip-0251)
- [ZIP 1014：ECC、ZF、およびMajor Grantsの開発基金の設立](https://zips.z.cash/zip-1014)
- [ZIP 207：資金ストリーム](https://zips.z.cash/zip-0207)
- [ZIP 214：Zcash開発基金のコンセンサスルール](https://zips.z.cash/zip-0214)
- [ZIP 211：Sproutチェーン価値プールへの新たな価値の追加を無効化](https://zips.z.cash/zip-0211)
- [Canopyネットワークアップグレード](https://z.cash/upgrade/canopy/)

## 関連項目

- [Zcashネットワークアップグレード](/start-here/network-upgrades)
- [開発基金](/start-here/development-fund)
- [Zcash金融政策](/start-here/zcash-monetary-policy)
- [シールドされたプール](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcashガバナンス](/zcash-community/zcash-governance)

## 関連ページ

- [Sprout](./Sprout.md) — 新規入金が停止されたプールCanopy
- [Heartwood](./Heartwood.md) — シリーズ内の前のアップグレード
- [NU5](./NU5.md) — Orchardを導入した次のアップグレード
- [NU6.1](./NU6_1.md) — 開発資金調達の最新の改良

---

シリーズ：[ネットワークアップグレードの一覧](/start-here/network-upgrades) · 前へ：[Heartwood](/zcash-tech/heartwood) · 次へ：[NU5](/zcash-tech/nu5)
