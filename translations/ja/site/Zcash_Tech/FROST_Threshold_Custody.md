<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# FROSTとシールドされたZECのための閾値カストディ

FROSTの閾値カストディはZcashの会話でよく話題になりますが、その概念がわかりやすく説明されるとは限りません。このページでは、その意味や実際に必要となる状況、トレードオフ、そして現在対応しているツールについて説明します。その基盤となる暗号技術については、[FROSTの技術ページ](/zcash-tech/frost)をご覧ください。

## 閾値カストディはどんなときに使うべきですか？

**1つのキーや1人の人物を失っても、資金を失うことにならないようにしたい**場合に、閾値カストディが役立ちます。

| 状況 | 閾値カストディが役立つ理由 |
|-----------|----------------------------|
| **DAOやチームのトレジャリー** | 1人の管理者だけでは資金を引き出せず、合意が必要になります |
| **取引所やカストディアン** | セキュリティ領域や従業員の間でキーのリスクを分散できます |
| **個人のコールドストレージ（信頼できる家族と共有）** | あなたと家族2人による2-of-3です。亡くなったりアクセスできなくなったりしても、資金は失われません |
| **エスクロー** | 買い手、売り手、仲裁人がそれぞれシェアを保有し、2者が合意すると資金がリリースされます |
| **高額な助成金の支払い** | ZCG方式では、支払い前に複数の独立した署名者が必要です |
| **デベロッパーキーの管理** | 内部関係者による脅威を防ぎます。1人のエンジニアだけではプロトコルの資金を引き出せません |

1人で管理する個人用ウォレットや少額の資金、または追加の調整にかかる負担がリスク軽減のメリットを上回る状況では、おそらく閾値カストディは**必要ありません**。

## FROSTとは何ですか？わかりやすく説明すると

3人のビジネスパートナーがそれぞれキーの一部を持っているところを想像してください。共有ウォレットから支出するには、3人のうち2人が合意して共同署名する必要があります。生成されるトランザクションは通常の個人による送金と見分けがつかず、複数の人が関与したことをブロックチェーンから見分けることはできません。

FROST（**柔軟でラウンド最適化されたSchnorr閾値署名**）は、シールドされたZcashでこれを可能にする暗号プロトコルです。Chelsea Komlo（University of Waterloo / Zcash Foundation）とIan Goldbergによって開発されました。

主な特性は次のとおりです。

- **閾値**: t-of-nの署名者だけが参加すればよいです（例: 2-of-3、3-of-5）
- **シールド**: Orchardのプライバシープール内で動作し、金額、送信者、受信者は非公開のままです
- **見分けがつかない**: 最終的な署名は、他のZcashシールドされたトランザクションと同じように見えます
- **ノンカストディアル**: コーディネーターを含め、完全なキーを持つ当事者は1人もいません

## 公開型マルチシグとの違い

Zcashは長年、tアドレスからの支出に複数のキーを必要とする公開型マルチシグに対応してきました。しかし、公開型マルチシグにはプライバシー上の大きな代償があります。**マルチシグの仕組み、すべての公開鍵、すべての署名者がブロックチェーン上で公開されます**。

FROSTは、シールドされたプール内で動作することでこの問題を解決します。

<div className="hidden md:block">

| | 公開型マルチシグ | FROST閾値署名（シールド） |
|--|---------------------|--------------------------|
| プール | 公開型（公開） | Orchard（シールド） |
| オンチェーンで署名者が見えるか | はい — すべての公開鍵が公開されます | いいえ — 署名者が1人の場合の支出と見分けがつきません |
| 金額が見えるか | はい | いいえ |
| 必要な調整 | オンチェーンスクリプト | オフチェーンでの通信ラウンド |
| プライバシー | なし | 完全なシールドプライバシー |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**プール**

公開型マルチシグ: 公開型（公開）

FROST閾値署名（シールド）: Orchard（シールド）

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**オンチェーンで署名者が見えるか**

公開型マルチシグ: はい — すべての公開鍵が公開されます

FROST閾値署名（シールド）: いいえ — 署名者が1人の場合の支出と見分けがつきません

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**金額が見えるか**

公開型マルチシグ: はい

FROST閾値署名（シールド）: いいえ

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**必要な調整**

公開型マルチシグ: オンチェーンスクリプト

FROST閾値署名（シールド）: オフチェーンでの通信ラウンド

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**プライバシー**

公開型マルチシグ: なし

FROST閾値署名（シールド）: 完全なシールドプライバシー

</div>

</div>

## 署名セッションの仕組み

1. **セットアップ（1回のみ）:** n人の参加者全員が、分散鍵生成（DKG）のセレモニーを実行します。それぞれが秘密のシャードを受け取り、共有公開鍵が導出されます。完全な秘密鍵を知る参加者はいません。

2. **署名者を調整する:** 支出が必要になると、コーディネーター（署名者の1人でも構いません）が、署名に同意したt人の参加者からコミットメントを集めます。

3. **ラウンド1:** 各署名者はノンスを生成し、コミットメント（公開情報であり、機密情報ではありません）をブロードキャストします。

4. **ラウンド2:** 各署名者は秘密のシャードを使って部分署名を計算し、ブロードキャストします。

5. **集約:** コーディネーターがt個の部分署名を1つの最終的なSchnorr署名にまとめます。オンチェーンでは単独の当事者による署名と見分けがつきません。

6. **ブロードキャスト:** 通常どおり、トランザクションがZcashネットワークにブロードキャストされます。

署名者が不正な部分署名を送ると、プロトコルがその署名者を特定して中断します（その署名者は今後のセッションから除外されます）。調整はオフチェーンで行われ、ブロックチェーンには最終的なトランザクションだけが記録されます。

## 閾値の選び方

| 設定 | 回復力 | リスク |
|-------|-----------|------|
| 1-of-1 | 回復力なし — 単一障害点です | キーを失うと資金を永久に失います |
| 2-of-2 | 両方の署名者が必要で、フォールトトレランスはありません | 1人でも不在だと資金が凍結されます |
| 2-of-3 | 1つのシャードを紛失したり、利用できなくなったりしても大丈夫です | 3-of-5よりセキュリティマージンが低くなります |
| 3-of-5 | 2つのシャードを紛失しても大丈夫で、高いセキュリティを確保できます | 調整の負担が増えます |
| 3-of-7 | 機関向けの水準で、2つの障害に耐えられます | 調整コストが高くなります |

多くのチームにとって実用的な開始設定は、**2-of-3**（回復力があり、調整も最小限）または**3-of-5**（機関向けで、より高いセキュリティ）です。

## トレードオフと制限

- **調整の負担。** 署名ラウンドを完了するには、署名者が同時に（またはほぼ同時に）オンラインである必要があります。t人の署名者が異なるタイムゾーンに分かれていたり、接続が不安定だったりすると、1人で使うウォレットでは不要な調整が支出のたびに必要になります。
- **定足数がそろわないと署名できません。** 十分な数のキーホルダーが不在（病気、旅行中、応答なしなど）の場合、資金は一時的に使用できなくなります。閾値とシェア数は慎重に選んでください。2-of-3は2-of-2より回復力があります。
- **鍵生成セレモニー。** FROSTのセットアップには、n人の参加者全員が同時にオンラインで行う分散鍵生成（DKG）のセレモニーが必要です。これは1回限りですが、慎重に実施する必要があります。DKG中に参加者が侵害されると、セキュリティが損なわれます。
- **ツールはまだ発展途上です。** シールドされたZcash向けのFROSTは比較的新しいものです。FROSTは公開標準（[RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)、2024年6月）ですが、ウォレットへの統合は限られています。標準的な単一キーのウォレットと比べて、まだ不安定な部分があると考えてください。
- **リカバリーの複雑さ。** シャードを失っても終わりではありません（そのための閾値です）が、リカバリープランは事前に文書化しておく必要があります。バックアップを保管するのは誰ですか？2つのシャードを同時に失った場合はどうなりますか？

## FROSTを利用しているのは誰ですか？

<div className="hidden md:block">

| プロジェクト | 内容 | 用途 |
| --- | --- | --- |
| **[ZF FROSTライブラリ](https://frost.zfnd.org)** | Zcash Foundationが保守するRust[RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)の実装で、ZF FROST Bookにドキュメントがあります。 | 構築やテストのためのリファレンス実装 |
| **[Zkool](https://hhanh00.github.io/zkool2)** | FROSTを基盤とし、分散鍵生成を使って中央集権的なコーディネーターを必要としない、マルチシグ対応のシールドされたアカウントです。Ywalletを引き継ぎ、現在も保守されています。[Zkoolのマルチシグガイド](/guides/zkool-multisig)をご覧ください。 | ウォレットを使ってマルチシグを実際に試す |
| **[Ywallet FROSTデモ](/guides/ywallet-frost-demo)** | 初期のFROST統合です。Ywalletは現在保守されておらず、Ironwood向けのアップデートも予定されていません。 | 背景情報の参照のみ |
| **Coinbase（Zcashの範囲外）** | ビットコイン向けの閾値署名システムに用いる、本番環境向けのFROST実装です。前処理段階を省き、アグリゲーターの役割をすべての参加者で分担します。 | このモデルが本番規模でも機能することを示す事例 |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[ZF FROSTライブラリ](https://frost.zfnd.org)**

Zcash Foundationが保守するRust[RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html)の実装で、ZF FROST Bookにドキュメントがあります。

*構築やテストのためのリファレンス実装です。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Zkool](https://hhanh00.github.io/zkool2)**

FROSTを基盤とし、分散鍵生成を使って中央集権的なコーディネーターを必要としない、マルチシグ対応のシールドされたアカウントです。Ywalletを引き継ぎ、現在も保守されています。[Zkoolのマルチシグガイド](/guides/zkool-multisig)をご覧ください。

*ウォレットを使ってマルチシグを実際に試せます。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**[Ywallet FROSTデモ](/guides/ywallet-frost-demo)**

初期のFROST統合です。Ywalletは現在保守されておらず、Ironwood向けのアップデートも予定されていません。

*背景情報の参照のみです。*

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Coinbase（Zcashの範囲外）**

ビットコイン向けの閾値署名システムに用いる、本番環境向けのFROST実装です。前処理段階を省き、アグリゲーターの役割をすべての参加者で分担します。

*このモデルが本番規模でも機能することを示す事例です。*

</div>

</div>

## 関連ページ

- [FROSTの技術解説](/zcash-tech/frost): プロトコルそのもの（DKG、署名ラウンド、セキュリティのプルーフ）。
- [Ywallet FROSTデモガイド](/guides/ywallet-frost-demo): 背景情報のみです。Ywalletは現在保守されていません。
- [ビューイングキー](/zcash-tech/viewing-keys): シールドされたアドレスへの読み取り専用アクセスです。閾値カストディを補完します。
- [Zcashシールドされたアセット](/zcash-tech/zcash-shielded-assets): FROSTはZSAの発行においても重要なキーインフラです。

## リソース

- [FROSTの研究論文（Komlo、Goldberg、2020年）](https://eprint.iacr.org/2020/852.pdf)
- [RFC 9591: FROSTプロトコル（IETF、2024年6月）](https://www.rfc-editor.org/rfc/rfc9591.html)
- [Zcash FoundationのFROST実装](https://frost.zfnd.org)
- [Chelsea Komlo — 閾値署名とは何か（Zcon3）](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — 閾値デジタル署名](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — 堅牢な非同期Schnorr閾値署名（Blockstream）](https://eprint.iacr.org/2022/550.pdf)
