<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Who_Can_See_Your_Zcash_Payment.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# あなたのZcash Paymentを見られるのは誰ですか？

## 最初に知っておくべきこと

ほとんどのブロックチェーンでは、選択の余地はありません。送信したものはすべて、誰でも見られる公開情報として、永久に残ります。

Zcashでは、代わりに選択肢が用意されています。その選択は2度行います。**1度目は送信先のアドレスを選ぶとき、2度目は自分の履歴を読める鍵を誰に渡すか決めるときです。**

以下の図は、この2つの選択を示しています。

![Zcash key types and what a block explorer can see for each of the four transaction paths](/content-images/who-can-see-your-zcash-payment-04d41ac960.webp)

---

## 選択肢1: どのアドレス（address）を使うか

すべてのZcash paymentは2つのアドレス間で移動し、それぞれを公開型（Transparent）にもシールドされた（Shielded）ものにもできます。これにより4つの経路が生まれ、それぞれ公開される情報の量が異なります。

<div className="hidden md:block">

| 送信元 | 送信先 | 送信者 | 受信者 | 金額 |
| --- | --- | --- | --- | --- |
| 公開型 | 公開型 | 公開 | 公開 | 公開 |
| 公開型 | シールドされた | 公開 | 非公開 | 公開 |
| シールドされた | 公開型 | 非公開 | 公開 | 公開 |
| シールドされた | シールドされた | 非公開 | 非公開 | 非公開 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**公開型から公開型**

送信者: 公開

受信者: 公開

金額: 公開

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**公開型からシールドされたアドレスへ**

送信者: 公開

受信者: 非公開

金額: 公開

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**シールドされたアドレスから公開型へ**

送信者: 非公開

受信者: 公開

金額: 公開

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**シールドされたアドレスからシールドされたアドレスへ**

送信者: 非公開

受信者: 非公開

金額: 非公開

</div>

</div>

どの場合でも、手数料（fee）は公開されます。

仕組みは見た目より単純です。**公開型アドレスに関わるものは、すべて公開されます。**最初から最後までシールドされたプール（pool）の中にとどまる支払い（payment）では、手数料以外は何も明らかになりません。

これは取引所（exchange）から出金するときに特に重要です。多くの取引所は公開型アドレスにしか送金できないため、出金は公開されます。資金が届いたら、自分でシールドしてから使いましょう。

ブロックエクスプローラーに表示される情報について詳しくは、[ブロックエクスプローラーに見える情報](/zcash-tech/what-a-block-explorer-can-see)をご覧ください。

---

## 選択肢2: 誰に鍵を渡すか

プライバシー（privacy）を一切解除できないのでは、役に立ちません。会計士、監査人、税務署などに何かを証明する必要がある場合もあります。Zcashなら、管理権を手放すことなく対応できます。

<div className="hidden md:block">

| 鍵 | できること | 誰に渡すか |
| --- | --- | --- |
| **支出鍵（spending key）** | すべてを確認でき、資金を移動できます。これが資金そのものです。 | 誰にも渡しません。どんな理由があっても共有せず、自分だけで管理します。 |
| **Full Viewing Key** | 読み取り専用です。入出金の履歴と残高を表示できますが、ザトシ1枚たりとも使うことはできません。 | 監査人または会計士。 |
| **Incoming Viewing Key** | さらに範囲が狭く、入金のみを表示します。 | 入金の着金確認が必要な取引所または加盟店。支出鍵はインターネットに一度も接続しないハードウェアに保管したままにできます。 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**支出鍵**

すべてを確認でき、資金を移動できます。これが資金そのものです。

*誰に渡すか:* 誰にも渡しません。どんな理由があっても共有せず、自分だけで管理します。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Full Viewing Key**

読み取り専用です。入出金の履歴と残高を表示できますが、ザトシ1枚たりとも使うことはできません。

*誰に渡すか:* 監査人または会計士。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Incoming Viewing Key**

さらに範囲が狭く、入金のみを表示します。

*誰に渡すか:* 入金の着金確認が必要な取引所または加盟店。支出鍵はインターネットに一度も接続しないハードウェアに保管したままにできます。

</div>

</div>

鍵を渡す順番が重要です。持っている中で最も広範囲の鍵ではなく、目的を果たせる最も範囲の狭い鍵を渡しましょう。

---

## 初心者が見落としがちなこと

**ビューイングキー（viewing key）は取り消せません。**「共有を取り消す」ボタンはありません。一度相手に渡すと、そのアドレスが存在する限り、相手はその履歴を読むことができます。アクセスを遮断する必要がある場合は、資金を新しいアドレスに移します。

**完全にシールドされた支払いでも、手数料は公開されます。**金額は非公開ですが、手数料は公開されます。

**公開された情報は永久に残ります。**今日チェーン（chain）に表示される情報は、20年後にも表示されます。支払いを送信した*後で*シールドすることはできません。

---

## 実際に使ってみる

- [ZODL](https://zodl.com)や[Zingo!](https://www.zingolabs.org/)など、デフォルトでシールドするウォレット（wallet）を使いましょう。
- 取引所から資金が届いたら、使う前にすぐシールドしましょう。
- 受取人が対応している場合は、シールドされたアドレスに支払いましょう。
- ビューイングキーを共有する前に、求められていることに答えるための最小限の鍵はどれかを確認しましょう。

---

## リソース

- [ビューイングキーの解説（Electric Coin Company）](https://electriccoin.co/blog/explaining-viewing-keys/)
- [選択的開示とビューイングキー（Electric Coin Company）](https://electriccoin.co/blog/viewing-keys-selective-disclosure/)
- [ZIP 310: ビューイングキー](https://zips.z.cash/zip-0310)
- [Zcashの技術の仕組み](https://z.cash/technology/)

## 関連ページ

- [Zcashの基本](/start-here/what-is-zec-and-zcash)
- [Zcash新規ユーザーガイド](/start-here/new-user-guide)
- [ブロックエクスプローラーに見える情報](/zcash-tech/what-a-block-explorer-can-see)
- [ビューイングキー](/zcash-tech/viewing-keys)
- [トランザクション](/using-zcash/transactions)

---

*このWikiページへの編集の追加や提案を希望する場合は、[ZecHubリポジトリGitHub](https://github.com/ZecHub/zechub)にアクセスして、プルリクエストを送信してください。*
