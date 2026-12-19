<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Blossom.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Blossom

Blossomにより、Zcashのブロックの生成間隔は約半分になりましたが、ネットワークが時間あたりに生成するZECの量は変わりませんでした。2019年12月11日（UTC）、ブロック高653,600でメインネットが稼働を開始しました。

> **歴史的記録。** このページでは、Blossomが2019年12月11日に有効化された時点での内容を説明しています。その後のネットワークアップグレードによって、これらのルールが変更されている場合があります。現在の状態については、[ネットワークアップグレード](/start-here/network-upgrades)をご覧ください。

## 概要

| | Blossom以前 | Blossom以降 |
|---|---|---|
| **ブロック間の目標時間** | 150秒 | 75秒 |
| **ブロック報酬** | 全額 | 半減 |
| **半減期の間隔** | 840,000ブロック | 1,680,000ブロック |
| **単位時間あたりに生成されるZEC** | 変更なし | 変更なし |

BlossomはZcashの[ネットワークアップグレード](../start-here/network-upgrades)であり、[ZIP 206](https://zips.z.cash/zip-0206)によって展開されました。主なコンセンサス変更は[ZIP 208](https://zips.z.cash/zip-0208)で定義されています。Electric Coin Companyが主導し、発表しました。

## 重要性

ZECを送信すると、ブロックによって承認されるまで待つ必要があります。Blossomにより、最初の承認までの予想待ち時間は半分になり、同じ時間内にチェーンが処理できるトランザクション数が増えました。新たに生成されるZECの量を増やすことも、今後の半減期のタイミングを変えることもありませんでした。

## ブロック生成の高速化

目標ブロック間隔とは、ネットワークがブロックと次のブロックの間に目指す時間です。Blossomにより、これが150秒から75秒に短縮されました（[ZIP 208](https://zips.z.cash/zip-0208)）。ブロックはプルーフ・オブ・ワーク（proof of work）によって生成されるため、実際の間隔にはばらつきがありますが、現在は約75秒ごとに1ブロックを目指しています。

これにより、2つの効果が得られます。

1. **処理能力の向上。** ブロックの生成頻度が約2倍になり、チェーンが単位時間あたりに処理できるトランザクション数もおよそ2倍になります。
2. **最初の承認までの時間短縮。** 次のブロックを待つ時間が短くなります。

![Before Blossom the block target was 150 seconds with slower confirmations and lower throughput. After Blossom the target is 75 seconds with faster confirmations and roughly double the throughput](/content-images/blossom-block-spacing-50b6bfbacc.webp)

## 発行量の安定維持

ブロック生成が速くなると、次の疑問が生じます。Zcashによってブロック数が2倍になり、各ブロックの報酬が変わらなければ、ネットワークはZECを2倍の速さで生成することになります。Blossomでは、2つの方法でこれを防いでいます。

1. ブロックごとの報酬を**半減**しました。
2. 半減期の間隔を840,000ブロックから1,680,000ブロックに**倍増**しました（[ZIP 208](https://zips.z.cash/zip-0208)）。

ブロック数が2倍になり、各ブロックの報酬が半分になれば、単位時間あたりのZECは変わりません。供給スケジュールと、実時間で見た今後の半減期のタイミングも変わりませんでした。

![How Blossom keeps issuance steady: 75 second blocks arrive twice as often, the per-block reward is halved, the halving interval is doubled, so total emission over time stays the same](/content-images/blossom-emission-balance-f2443e29ab.webp)

## 必須のアップグレード

Blossomは両側のコンセンサス変更だったため、チェーンに追随し続けるにはすべてのノードがアップグレードする必要がありました（[ZIP 206](https://zips.z.cash/zip-0206)）。ブロック高653,600で有効化され、独自のコンセンサスブランチIDを備えています。これは、ノードやトランザクションがBlossomのルールに従っていることを確認するための識別子です。このアップグレードでは、Zcashの標準的なネットワークアップグレードの仕組みが使われました（[ZIP 200](https://zips.z.cash/zip-0200)）。

## Blossomの位置づけ

BlossomはZcashにとって3番目のネットワークアップグレードで、OverwinterとSaplingの後、HeartwoodとCanopyの前に実施されました。Saplingではシールドされた暗号技術が刷新されました。Blossomはスケーリングと速度に関するもので、新たなプライバシー機能は追加されませんでした。

## 用語集

| 用語 | 平易な説明 |
|---|---|
| ブロック目標間隔（Block target spacing） | ネットワークがブロックと次のブロックの間に目指す時間 |
| ブロック報酬（Block reward） | ブロックのマイニング時に新たに生成され、支払われるZEC |
| 半減期の間隔（Halving interval） | ブロック報酬が半減するまでに生成されるブロック数 |
| コンセンサスブランチID（Consensus branch id） | ノードまたはトランザクションが従っているネットワークルールを示す識別子 |
| 両側のコンセンサス変更（Bilateral consensus change） | ネットワークに参加し続けるため、すべてのノードが採用しなければならないルール変更 |
| ネットワークアップグレード（NU） | 所定のブロック高で有効化される、Zcashのコンセンサスルールの協調的な変更 |

## よくある質問

<FaqItem q="Blossomによって、ZECの総量や半減期のタイミングは変わりますか？">

いいえ。ブロックごとの報酬を半減すると同時に半減期の間隔を倍にしたため、単位時間あたりに生成されるZECの量も、今後の半減期のタイミングも変わりませんでした。

</FaqItem>

<FaqItem q="Blossomによって、自分のZECやプライバシーは変わりますか？">

いいえ。Blossomによって変わったのはブロックのタイミングと報酬の計算方法です。残高やシールドされたトランザクションには影響しませんでした。

</FaqItem>

<FaqItem q="75秒とは、具体的にはどういう意味ですか？">

これは目標であり、保証ではありません。ブロックはプルーフ・オブ・ワークによって生成されるため、ブロック間の実際の時間にはばらつきがあります。ネットワークは、従来の150秒ごとではなく、約75秒ごとに1ブロックを目指しています。

</FaqItem>

<FaqItem q="Blossomが有効化されたとき、何か対応する必要がありましたか？">

フルノードを運用していた場合、Blossomは必須だったため、ノードをアップグレードする必要がありました。ウォレットを使っていた場合は、新しいルールに対応したバージョンが必要でした。

</FaqItem>

<FaqItem q="なぜブロック報酬を半減するのですか？">

ブロックが従来の2倍の速さで生成されるようになったためです。ブロックごとの報酬を半減することで、ネットワークがZECを2倍の速さで生成するのを防ぎます。

</FaqItem>

## 理解度を確認しましょう

**BlossomによってZcashのブロック生成頻度は約2倍になりました。なぜ新しいZECの生成速度は2倍にならなかったのでしょうか？**

Blossomでは、ブロックごとの報酬も半減し、半減期の間隔も倍にしたためです。ブロック数が2倍になり、各ブロックの報酬が半分になれば、単位時間あたりのZECの量は変わりません。

## 参考資料

- [ZIP 208：ブロック目標間隔の短縮](https://zips.z.cash/zip-0208)
- [ZIP 206：Blossomネットワークアップグレードの展開](https://zips.z.cash/zip-0206)
- [Blossomネットワークアップグレード](https://z.cash/upgrade/blossom/)
- [Blossomアップグレードで速度、スケーラビリティ、処理能力が向上（Electric Coin Company）](https://electriccoin.co/blog/blossom-upgrade-improves-speed-scalability-capacity/)

## 関連項目

- [Zcashネットワークアップグレード](../start-here/network-upgrades)
- [Zcash金融政策](../start-here/zcash-monetary-policy)
- [ZECとは何か、またZcash](../start-here/what-is-zec-and-zcash)
- [フルノード](../zcash-tech/full-nodes)
- [NU6.1](../zcash-tech/nu6-1)

---

シリーズ：[ネットワークアップグレード一覧](../start-here/network-upgrades) · 前の記事：[Sapling](../zcash-tech/sapling) · 次の記事：[Heartwood](../zcash-tech/heartwood)
