# <img src="/content-images/money-business-and-finance-svgrepo-com-eac0e054bd.svg" width="24" height="24" alt="finance icon"/> 米国の非営利団体として非公開でZEC寄付を受け付ける

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  中級 - 10分
</span>

> このページは一般情報であり、法律や税務に関する助言ではありません。米国の税務規則は変更されるため、各手順を会計士または税務アドバイザーに確認してください。以下の各規則にはIRS出典へのリンクがあり、2026年10月にPublication 526（2025年分の申告用）およびForm 8283（2025年12月改訂版）に照らして確認しています。IRS仮想通貨に関するFAQは2025年より前のトランザクションを対象に作成されたものですので、最新のガイダンスと照らし合わせてください。

米国の慈善団体は、寄付者や残高のプライバシー（privacy）を守りながらZECを受け取れます。団体が管理するシールドされた（shielded）ウォレット（wallet）で寄付を保管し、寄付者に必要な受領確認書やIRS書類を渡し、会計士が確認できる記録を保管してください。

このガイドは、501(c)(3)の慈善団体、教会、地域団体の会計担当者、簿記担当者、理事会メンバー、および非営利団体に何を提供する必要があるか知りたい寄付者を対象としています。個人やクリエイター向けの情報は、[非公開で寄付を受け取る](/zcash-use-cases/receive-donations-privately)をご覧ください。

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 問題点

米国の慈善団体向けの暗号資産寄付サービスの多くは、公開型（transparent）アドレスを提供するか、公開型アドレスを通じて寄付を換金します。公開型アドレスでは、誰でもすべての寄付、その金額、残高を確認できます。意図的に非公開で寄付をした寄付者は、寄付が着金した瞬間にプライバシーを失います。

また、非営利団体には個人にはない書類業務があります。寄付者への受領確認書、高額寄付に関するIRS書類、年次申告書が必要です。初めて寄付を受け取る前に準備しておけば、プライバシーの確保と書類業務を両立できます。

<br/>

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> 非公開になる情報と、ならない情報

| | シールドされたアドレスへのシールドされた寄付 |
|---|---|
| 一般の人 | 寄付者、アドレス、金額を確認できません |
| 団体 | 金額とメモを確認できます。寄付者については、本人が伝えた場合にのみ確認できます |
| 会計士 | たとえば[ビューイングキー](/zcash-tech/viewing-keys)を使って共有した情報を確認できます |
| 換金時 | 取引所が公開型の入金のみを受け付ける場合、シールドされたプールから外に移す金額が公開されます（[ターンスタイル](/zcash-tech/the-turnstile)をご覧ください） |

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 必要なもの

- 暗号資産を対象とする、理事会承認済みの寄付受入方針
- シールドされたアドレスに対応し、団体が管理する[ウォレット](/using-zcash/wallets)
- ZECを米ドルに換金する予定がある場合は、団体名義の取引所アカウント
- 現物寄付を取り扱った経験のある会計士

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 手順ガイド

### 手順1：方針を決める

書面にまとめ、理事会の承認を得てください。
- 資金を移動できる人、および各移動に2人の承認が必要かどうか
- 寄付を受け取るたびにすぐ売却するか、一部のZECを保有するか
- 匿名の寄付を受け付けるか、また受け付ける場合はいくらまでか

### 手順2：団体が管理するウォレットを設定する

- 個人のスマートフォンではなく、団体の端末にウォレットを作成します
- シードフレーズをオフラインで保管し、それぞれがアクセスできる役員2人に共有します
- 複数人で管理する方法は、[非公開のコミュニティ・トレジャリーを運営する](/zcash-use-cases/private-community-treasury)をご覧ください

### 手順3：シールドされたアドレスを公開する

- 寄付ページでは、シールドされたアドレスのみを共有します。[ユニファイドアドレス](/using-zcash/unified-addresses)は`u1`で始まりますが、公開型の受取先を含むこともあり、その場合、公開型ウォレットのみを使う寄付者からの寄付は公開状態で着金します。ウォレットにシールドされたアドレスのみを使う選択肢がある場合は、それを使用してください。
- 公開型アドレス（`t1`または`t3`で始まります）を公開しないでください
- 受領確認書を希望する寄付者には、メールアドレスを[メモ](/using-zcash/memos)に入力するよう依頼してください。メモは暗号化されるため、団体だけが読むことができます。

### 手順4：すべての寄付を記録する

寄付ごとに、以下を記録してください。
- 受領した日時
- ZECでの金額
- 受領時の米ドル換算額と、使用した価格情報源
- トランザクション（transaction）IDとメモ

IRSはZECを財産として扱うため（[Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)）、帳簿上は現物寄付として記録します。会計士に読み取り専用のアクセスを提供する方法は、[シールドされたZECを使った記録の保管](/zcash-use-cases/keeping-records-with-shielded-zec)をご覧ください。

### 手順5：250ドル以上の寄付に受領確認書を発行する

寄付者は、1件あたり250ドル以上の寄付について、団体から書面で受領確認書を受け取らなければ控除を申請できません（[Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf)）。ZEC寄付の場合は、以下を記載してください。
- 団体名
- 寄付を受領した日付
- 寄付の内容。たとえば「1.5ZEC」などです。寄付の評価額は寄付者が算定するため、金額を記載しないでください。
- 寄付と引き換えに何かを提供したかどうか。たとえば「この寄付に対して、物品やサービスは提供されていません」などです。

寄付者が確定申告を行う前に、受領確認書を渡さなければなりません（[Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)）。団体は通常、翌年の1月31日までに送付しますが、すぐに送付するのが最も簡単です。

### 手順6：5,000ドルを超える寄付についてForm 8283に署名する

寄付者が5,000ドルを超える控除を申請する場合、適格な評価が必要です。暗号資産は上場有価証券に該当しないため、評価が必要です（[Publication 526](https://www.irs.gov/pub/irs-pdf/p526.pdf)、[CCA 202302012](https://www.irs.gov/pub/irs-wd/202302012.pdf)）。寄付者から[Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf)を受け取り、Section Bの受贈者欄に署名します。署名は、その日にZECを受領したことを確認するものであり、寄付者が申告した価値を確認するものではありません（[IRS FAQ、Q36](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

### 手順7：必要に応じて米ドルに換金する

- シールドされた入金を受け付ける取引所は、[カストディアル取引所](/using-zcash/custodial-exchanges)で確認してください。多くの取引所は公開型の入金のみを受け付けます。
- 利用する取引所が公開型の入金のみを受け付ける場合、売却時にZECをシールドされたウォレットから取引所へ一度に移します。その金額は公開されますが、他の寄付や残高は非公開のままです。
- ZECを受領から3年以内に売却し、寄付者のForm 8283のSection Bに署名していた場合は、売却から125日以内に[Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)を提出し、寄付者にも写しを送付してください（[IRS FAQ、Q37](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

### 手順8：年次申告書で報告する

ZECの寄付は、Form 990シリーズの申告書で現物寄付として報告してください。該当する場合は[Schedule M](https://www.irs.gov/forms-pubs/about-schedule-m-form-990)も提出します。匿名の寄付をどのように記載するかは、会計士に相談してください。

<br/>

## <img src="/content-images/user-svgrepo-com-21adf62b7c.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="user icon"/> 匿名の寄付者：申請できること、できないこと

- 一般の人に対して非公開であることと、団体に対して匿名であることは同じではありません。寄付者は非公開で寄付しながら、受領確認書を受け取るためにメモでメールアドレスを共有できます。
- 団体に対して匿名のままでいる寄付者は受領確認書を受け取れないため、1件あたり250ドル以上の寄付を控除申請できません。
- 5,000ドルを超える寄付では、寄付者は評価を受け、Form 8283に署名してもらう必要があります。そのため、身元を団体に伝えなければなりません。
- 寄付者にとって、ZECを1年以上保有してから寄付した場合、通常は公正市場価値を控除でき、寄付した資産に対するキャピタルゲイン税はかかりません（[IRS FAQ、Q34–Q35](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)）。

寄付ページにこの内容を記載し、寄付者が寄付前に選択できるようにしてください。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> よくある間違い

- 職員個人のウォレットに寄付を保管する
- 寄付先アドレスとして、公開型アドレスや取引所の入金アドレスを公開する
- 受領確認書に米ドル換算額を記載する
- 3年以内に売却したのにForm 8282の提出を忘れる
- 匿名の寄付者に税控除を約束する

<br/>

## 出典

- [IRS：仮想通貨のトランザクションに関するよくある質問](https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions)（Q34–Q37は慈善団体について）
- [IRS Notice 2014-21](https://www.irs.gov/pub/irs-drop/n-14-21.pdf)
- [IRS Publication 1771：慈善寄付、証明書類、情報開示](https://www.irs.gov/pub/irs-pdf/p1771.pdf)
- [IRS Publication 526：慈善寄付](https://www.irs.gov/pub/irs-pdf/p526.pdf)
- [IRS Publication 561：寄付された財産の価値の算定](https://www.irs.gov/pub/irs-pdf/p561.pdf)
- [IRS Chief Counsel Advice 202302012：暗号資産の寄付に関する評価](https://www.irs.gov/pub/irs-wd/202302012.pdf)
- [Form 8283](https://www.irs.gov/pub/irs-pdf/f8283.pdf)および[Form 8282](https://www.irs.gov/pub/irs-pdf/f8282.pdf)

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 関連項目

- [非公開で寄付を受け取る](/zcash-use-cases/receive-donations-privately) - 個人向けの同様の方法
- [シールドされたZECを使った記録の保管](/zcash-use-cases/keeping-records-with-shielded-zec) - 帳簿管理のためのメモとビューイングキー
- [ビューイングキー](/zcash-tech/viewing-keys) - 会計士や監査人に読み取り専用アクセスを提供する方法
- [ターンスタイル](/zcash-tech/the-turnstile) - ZECがシールドされたプールから出るときに公開される情報

<br/>

## 次のステップ

- [寄付先ZEC](/zcash-use-cases/where-to-donate-zec)

<br/>
