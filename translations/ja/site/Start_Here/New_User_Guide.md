<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/New_User_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zcash 新規ユーザーガイド


Zcashを初めて使いますか？このガイドでは、初めてプライベートな支払いをするまでの手順を説明します。これまでZECを持ったことがない方に向けて書かれており、詳しい情報が必要なときは、各手順から詳細なページに移動できます。

## 手順の概要

<div className="hidden md:block">

| 手順 | 行うこと | 重要な理由 |
| --- | --- | --- |
| 1. ZECを購入する | 取引所（exchange）またはスワップ（swap）サービスからZECを入手します | ネットワークを利用するにはコインが必要です |
| 2. ウォレット（Wallet）を設定する | シールドされた（shielded）ウォレットをインストールし、シードフレーズ（seed phrase）をバックアップします | 秘密鍵を管理するのはあなた自身であり、取引所ではありません |
| 3. 出金する | 取引所からウォレットにZECを送金します | これでコインはあなたの管理下に置かれます |
| 4. 支払いを送る | 少額のシールドされたトランザクション（transaction）を実行します | すべてが正しく動作することを確認できます |
| 5. コミュニティに参加する | フォーラムまたはDiscordで質問します | ほかのユーザーからサポートを受けられます |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**1. ZECを購入する**

取引所またはスワップサービスからZECを入手します

*重要な理由：* ネットワークを利用するにはコインが必要です

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**2. ウォレットを設定する**

シールドされたウォレットをインストールし、シードフレーズをバックアップします

*重要な理由：* 秘密鍵を管理するのはあなた自身であり、取引所ではありません

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**3. 出金する**

取引所からウォレットにZECを送金します

*重要な理由：* これでコインはあなたの管理下に置かれます

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**4. 支払いを送る**

少額のシールドされたトランザクションを実行します

*重要な理由：* すべてが正しく動作することを確認できます

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**5. コミュニティに参加する**

フォーラムまたはDiscordで質問します

*重要な理由：* ほかのユーザーからサポートを受けられます

</div>

</div>

ZECを丸ごと購入する必要はありません。ZECは分割できるので、端数から始められます。

## 1. ZECを購入する

Zcashネットワークを利用するには、その通貨であるZECが必要です。[取引所一覧](/using-zcash/custodial-exchanges)から取引所を選ぶか、スワップサービスなどで入手する方法については[ZECの購入](/using-zcash/buying-zec)をご覧ください。

対応国、手数料、出金方法はサービスによって異なり、変更されることもあります。購入前に各サービスの公式サイトで確認してください。まずは少額から始めましょう。

## 2. ウォレットを設定する

取引所に預けたコインは、取引所があなたに代わって管理します。自分で管理するウォレットなら、コインを自分自身で管理できます。そのため、「鍵を持たなければ、コインを持っているとは言えない」と言われます。この考え方については、[Ledgerによるこの記事](https://www.ledger.com/academy/not-your-keys-not-your-coins-why-it-matters)で説明されています。

ZECならではのプライバシー（privacy）を確保できるため、**シールドされたウォレット**を選びましょう。[ウォレット](/using-zcash/wallets)のページでは、デバイス、機能、ステータスごとにすべてのウォレットを比較しています。まずは、次のウォレットがおすすめです。

![mobile](/content-images/8b7618f5-dec6-4e6b-9804-db75be5c1e2f-14fa53d3bd.webp)

この動画では、シールドされたウォレットを紹介しています。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/6IIRRZ17Q74"
    title="Zcashのシールドされたウォレットを解説"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

### シードフレーズをバックアップする

ウォレットから**シードフレーズ**のバックアップを求められたら、紙に書き留め、オフラインで保管してください。

- シードフレーズを知っている人は誰でも資金を引き出せます。また、誰もあなたに代わって復元することはできません。
- 絶対に共有しないでください。スクリーンショットやクラウド上のメモとして保存することも避けてください。
- ウォレットに資金を入れる前に、書き留めたフレーズが正しいことを確認してください。

## 3. ZECをウォレットに出金する

ウォレットを開き、受取アドレス（address）をコピーして、取引所の出金フォームに貼り付けます。確定する前に、アドレスの最初と最後の文字を確認してください。

どのアドレスを使うかによって、出金時のプライバシーが変わります。

<div className="hidden md:block">

| アドレス | 説明 | 対応方法 |
| --- | --- | --- |
| シールド型または統一型 | オンチェーン（on-chain）で受取人と金額を隠します | 取引所が対応している場合は、いつでもこちらを使ってください |
| 公開型（transparent） | Bitcoinのアドレスのように公開されます | 取引所が要求する場合に限って使い、着金後すぐにウォレット内で資金をシールドしてください |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**シールド型または統一型**

オンチェーンで受取人と金額を隠します

*対応方法：* 取引所が対応している場合は、いつでもこちらを使ってください

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**公開型**

Bitcoinのアドレスのように公開されます

*対応方法：* 取引所が要求する場合に限って使い、着金後すぐにウォレット内で資金をシールドしてください

</div>

</div>

まずは少額を出金し、着金するのを待ってから、残りを送金してください。

この動画では手順を紹介しています。ウォレットの以前の名称であるZashiが使われていますが、現在はZODLという名称です。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Avweu5V9QRc"
    title="Coinbase + Zashi：Zcashを購入してすぐにシールドする"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 4. シールドされたトランザクションを送る

ZECがウォレットに入ったら、シールドされた支払いを送れます。シールドされたトランザクションでは、送信者、受取人、金額が隠されます。まずは少額でテストし、着金を確認してから、より大きな金額を送りましょう。[トランザクション](/using-zcash/transactions)のページでは、送金と受け取りの仕組みを説明しています。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/tEfQaYPV0UE"
    title="Zcashを使う際の便利なヒント"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

## 5. コミュニティに参加する

[Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/)では、Zcashに関するあらゆることを話し合っています。また、[Discordサーバー](https://discord.gg/zcash)もあります。専門的な話題になることもありますが、初心者も歓迎されており、気軽に質問できます。

## よくある間違い

- **ZECを取引所に置いたままにする。** 秘密鍵を管理するのは取引所です。自分のウォレットに出金しましょう。
- **シードフレーズをなくす。** シードフレーズがなければ復元できません。絶対に共有せず、スクリーンショットとして保存することも避けてください。
- **最初から高額の支払いを送る。** まずは少額を送り、着金を確認してください。
- **誤って公開型アドレスに送る。** 公開型の支払いは公開されます。プライバシーを保ちたい場合は、シールド型または統一型アドレスを使ってください。
- **公開型アドレスに資金を置いたままにする。** 着金したら、すぐにシールドしてください。

## 次に学ぶこと

- [Zcashの基本](/start-here/what-is-zec-and-zcash)：始める前に、ZECとZcashについて学びましょう
- [シールドされたプール](/using-zcash/shielded-pools)：シールドされたトランザクションが重要な理由
- [統一アドレス](/zcash-tech/unified-addresses)：複数の受取人タイプに対応する1つのアドレス
- [ビューイングキー](/zcash-tech/viewing-keys)：支出の管理権を渡さずにトランザクション履歴を共有する方法

## 関連ページ

- [ZECの購入](/using-zcash/buying-zec)：ZECを入手する方法
- [ウォレット](/using-zcash/wallets)：機能やプラットフォームごとにZcashウォレットを比較する
- [トランザクション](/using-zcash/transactions)：プライベートにZECを送受信する方法
