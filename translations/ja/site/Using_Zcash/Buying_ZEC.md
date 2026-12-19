<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Buying_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Zcashの入手方法


## TL;DR

- ZECは**取引所（exchange）**（カストディアル（custodial））や**スワップサービス（swap service）**（ノンカストディアル）で入手するか、**マイニング（mining）**で獲得できます。
- 取引所からの出金先を確認してください。シールドされたアドレスに送金する取引所もありますが、多くは**公開型（transparent）**アドレスにしか送金しません。
- 公開型アドレスでZECを受け取った場合は、到着したらすぐにウォレット内で**シールドしてください**。
- ZECを丸ごと購入する必要はありません。ZECは分割できるため、一部だけ購入できます。
- まずは少額から始め、さらに送金する前に着金を確認してください。

## ZECを入手する方法

<div className="hidden md:block">

| 方法 | 内容 | 参照先 |
| --- | --- | --- |
| カストディアル取引所 | アカウントを作成してZECを購入し、出金します。出金するまでコインは取引所が保管します | [カストディアル取引所](/using-zcash/custodial-exchanges) |
| ノンカストディアルスワップ | アカウントを作成せずに別のコインをZECにスワップし、ZECを自分のウォレットに受け取ります | [ノンカストディアル取引所](/using-zcash/non-custodial-exchanges) |
| 中央集権型スワップサービス | 手数料（fee）を支払い、あるコインを別のコインに交換するサービスです | [中央集権型スワップ](/using-zcash/centralized-swaps) |
| マイニング | マイニング用のハードウェアを稼働させてZECを獲得します。多くの人にとって、通常は手の届かない方法です | [Zcash マイニングガイド](/using-zcash/zcash-mining-guide) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**カストディアル取引所**

アカウントを作成してZECを購入し、出金します。出金するまでコインは取引所が保管します。

[カストディアル取引所](/using-zcash/custodial-exchanges)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ノンカストディアルスワップ**

アカウントを作成せずに別のコインをZECにスワップし、ZECを自分のウォレットに受け取ります。

[ノンカストディアル取引所](/using-zcash/non-custodial-exchanges)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**中央集権型スワップサービス**

手数料を支払い、あるコインを別のコインに交換するサービスです。

[中央集権型スワップ](/using-zcash/centralized-swaps)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**マイニング**

マイニング用のハードウェアを稼働させてZECを獲得します。多くの人にとって、通常は手の届かない方法です。

[Zcash マイニングガイド](/using-zcash/zcash-mining-guide)

</div>

</div>

対応するコイン、国、手数料、出金方法はサービスによって異なり、時間の経過とともに変わることがあります。購入前に、各サービスの公式サイトで確認してください。

## スワップサービスと分散型取引所

これらのサービスでは、アカウントを作成せずに別のコインをZECにスワップできます。多くのサービスは公開型アドレスに送金するため、着金後にZECをシールドする必要があります。詳しくは[ノンカストディアル取引所](/using-zcash/non-custodial-exchanges)をご覧ください。

![dex](/content-images/bfe2e9cf-2def-4593-b790-152e14b23da3-f94f97c7e6.webp)

## ウォレットを選ぶ

出金する前に、受け取り用のアドレスが必要です。まずは以下のウォレットを検討してみてください。[ウォレット](/using-zcash/wallets)のページでは、すべてのウォレットを比較しています。

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

## 購入前に

1. **選んだウォレットを確認してください。**「プール（Pools）」にSaplingまたはIronwoodが記載されているウォレットがおすすめです。
2. **サービスが対応している場合は、シールドされたアドレスをコピーしてください。**シールドされたアドレスや統合アドレスを使うと、出金のプライバシーが保たれます。
3. **それ以外の場合は公開型アドレスを使い、あとから資金をシールドしてください。**公開型アドレスは公開されるため、シールドするまで入金がオンチェーン（on-chain）で確認できます。

## ZECを受け取った後

- ウォレットを開き、「資金をシールド」または同等の機能を探してください。
- シールドのトランザクション（transaction）が承認されるまで待ってください。シールドする処理はオンチェーンで確認できますが、その後、シールドされたプール内で行われることは確認できません。
- まず少額のシールドされた支払い（payment）を送ってテストし、その後、より大きな金額を移動してください。

以下の動画で手順を確認できます。1本目の動画では、現在ZODLとなっているウォレットの以前の名称Zashiが使われています。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zodl: Buy Zcash & Shield Instantly"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Reviewing all Zcash Shielded Wallets"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## よくある間違い

- **シールドされたアドレスが使えるのに、公開型アドレスに出金してしまう。**サービスが対応している場合は、シールドされたアドレスまたは統合アドレスを使ってください。
- **ZECを公開型アドレスに置いたままにする。**着金したらすぐにシールドしてください。
- **ZECを取引所に置いたままにする。**秘密鍵は取引所が管理しています。自分のウォレットに出金してください。
- **最初から多額を購入する。**まずは少額から始め、一連の手順が問題なく行えることを確認してください。
- **Wikiページの一覧をうのみにする。**サービスの内容は変わります。自分の国、コイン、出金方法に対応しているか、各サービスの公式サイトで確認してください。

## 関連ページ

- [ウォレット](/using-zcash/wallets): 出金前にウォレットを選ぶ
- [カストディアル取引所](/using-zcash/custodial-exchanges): ZECを取り扱う取引所
- [ノンカストディアル取引所](/using-zcash/non-custodial-exchanges): アカウントを作成せずにスワップする
- [シールドされたプール](/using-zcash/shielded-pools): シールドされた出金が重要な理由
- [新規ユーザーガイド](/start-here/new-user-guide): オンボーディングの全手順
