# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> シールドされたZECでAIサービスをプライベートに利用する

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初心者 - 10分
</span>


NanoGPTはシールドされたZECを直接受け付け、アカウントもメールアドレスも必要ありません。また、CrossPayを使えば、ZECをまったく受け付けないサービスにも支払えます。このガイドでは、2つの方法と、それぞれでオンチェーンに何が見えるかを説明します。

カードでAIサービスの料金を支払うと、入力したすべてのプロンプトが法的な身元と結び付けられ、決済処理業者にも情報が見えます。シールドされたZECから支払えば、それを避けられます。AIのサブスクリプションを自分の名前と結び付けたくない人、法人カードを使わずに推論の料金を支払うdeveloper、AIサービスへのカード払いが利用できない国に住む人に向いています。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> なぜZcashを使うのですか？

シールドされた支払いでは、送信者、受取人、金額が隠されます。サービスには支払いが届きますが、チェーンを見ている人には、誰がいくら支払ったのか分かりません。

これが成り立つのは、シールドされた資金**から**支払う場合だけです。このページでは、どのような場合にプライバシーが保たれ、どのような場合に保たれないのかを具体的に説明します。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 必要なもの

- シールドされた残高にあるZEC
- ユニファイドアドレスに送金できるウォレット。この手順ではブラウザー拡張機能の**Noir Wallet**を使うため、すべての操作を1つのウィンドウ内で完了できます。ZkoolとZodlでも同じように操作できます
- 手順を試すための約$1

> **取引所から始めますか？** Binanceを含むほとんどの取引所は、ZECを**公開型**アドレスにしか出金できず、出金先として`u1...`アドレスを受け付けません。まず自分の公開型アドレスに出金し、ウォレットでシールドしてから、シールドされた残高から支払ってください。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方法1：NanoGPTで直接支払う

[NanoGPT](https://nano-gpt.com/)では、GPT、Claude、Gemini、画像モデルなど200以上のモデルを利用でき、ZECを標準で受け付けています。

### ステップ1：開く（登録不要）

nano-gpt.comにアクセスして、すぐに使い始められます。すべてのセッションはデフォルトで匿名で、アプリにも「すでにNanoGPTをプライベートに利用しています」と表示されます。アカウントを作成する必要も、メールアドレスを渡す必要もありません。

### ステップ2：先にサインイントークンを保存する

入金する前に、**Settings**を開いてサインイントークンを作成し、安全な場所に保管してください。

> **この手順で資金を守れます。** 匿名の残高はブラウザーのローカルデータに保存されます。トークンを保存せずにCookieを消去すると、残高は失われ、復元できるアカウントもありません。入金後ではなく、入金前に行ってください。

### ステップ3：残高を追加する

**Balance**を開き、**Custom**を選んで金額を入力します。最低額は**$0.10**、上限は$5,000です。NanoGPTで購入できる量が表示されます。$1でGPT 5.5のプロンプト約12回分、または画像18枚分です。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### ステップ4：Zcashを選ぶ

**Digital currencies**を選び、一覧から**Zcash**を選びます。

選んだ金額に応じたQRコード、支払いアドレス、ZECでの**送金最低額**が表示されます。この金額はページを読み込んだ時点の価格です。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### ステップ5：ウォレットから送金する

アドレスをウォレットにコピーし、金額を入力して送金します。テスト時のネットワーク手数料は**0.00015 ZEC**でした（以前の1論理アクションあたり5,000 zatoshiで、3つの論理アクション）。[ZIP 2009](https://zips.z.cash/zip-2009)に従うウォレットでは、ブロック3,590,000から有効になったルールにより、同じ支払いの手数料は0.00003 ZECです。

> **最低額より少し多めに送金してください。** 見積額はページの読み込み時に計算され、その後、トランザクションが確定する前にZECの価格が変わることがあります。テストでは最低額ちょうどを送ると、$1.00ではなく**$0.99**が反映されました。少し多めに送ると、名目額は同じ$1でも$1.17が反映されました。NanoGPTでは実際に送った額が残高に加算されるためです。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### ステップ6：約30秒待つ

ウォレットでは、まずトランザクションが保留中と表示され、その後、承認中に変わります。NanoGPTでは**最初の承認**で残高に加算されるため、3回すべての承認を待つ必要はありません。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

残高が表示されたら、すぐに使えます。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方法2：ZECを受け付けないサービス

ほとんどのAIサービスはZECを受け付けません。**Venice.ai**と**OpenRouter**はいずれも代わりにUSDCを受け付け、OpenRouterでは決済をどのチェーンで確定するか選べます。

そのようなサービスには、[Zodl](/zcash-organizations/zodl)で**CrossPay**を使ってください。シールドされたZECを使い、中央集権型の取引所やKYCを介さず、NEAR Intents経由で受取人が指定した資産を支払います。

1. サービスの支払いアドレスと、指定されている資産およびチェーンを確認します。例：Base上のUSDC
2. Zodlを開き、**CrossPay**を選びます
3. そのアドレスを入力し、サービスが指定する資産を選んで金額を入力します
4. シールドされた残高から送金します

ZECはシールドされた状態で出ていきます。サービスには通常のUSDC支払いとして届き、最初はZECだったことは分かりません。

> スワップの処理は送金先のチェーンで見えるため、USDCでの支払いは、ほかのUSDC支払いと同じく公開されます。プライベートに保たれるのはZcash側と、2つの支払いのつながりです。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 各ステップで公開される情報

多くのガイドが省略しているのは、この点です。

| 起きること | サービスに分かること | オンチェーンに記録されること |
|---|---|---|
| 閲覧とプロンプトの入力 | 何もありません。アカウントもメールアドレスも不要です | 何もありません |
| 入金アドレスが発行される | 何もありません | 何もありません |
| **Saplingから支払う** | 使用した入金アドレス | 何もありません。シールドされたアドレス間の送金です |
| **Ironwoodから支払う** | 同上 | **金額とブロック高** |
| **公開型アドレスから支払う** | 同上 | 金額とtアドレス |
| 上記のいずれか | TorまたはVPNを使わない場合はIPアドレス | 該当なし |

### プールが重要な理由

NanoGPTの入金アドレスはユニファイドアドレスです。2026年8月に発行されたアドレスをデコードすると、受信先は**Sapling**と**Orchard**の2つだけです。

[Ironwood](/zcash-tech/ironwood)アップグレードが2026年7月28日に有効になって以降、Orchardは支出専用となり、新しい資金を入れることはできません。そのため、支払いが実際に届く受信先は**Saplingだけです**。

つまり、ZECがすでにSaplingにあれば、支払いはSaplingへのSaplingとなり、何も公開されません。一方、Ironwoodに移行済みの場合、支払いによってプール間で資金が移動し、送信者と受取人は隠されたままでも、[ターンスタイル](/zcash-tech/the-turnstile)によって金額とブロック高が公開されます。

どちらの場合も画面の表示は同じです。支払い用に少額のSapling残高を保有しておくのが、最も簡単な対策です。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> よくある間違い

- サインイントークンを保存する前に入金し、その後Cookieを消去する
- 送金最低額ちょうどを送り、1セント足りなくなる
- 取引所から`u1...`アドレスへ直接出金しようとする
- どのプールから支出したか確認せず、支払いがプライベートだと思い込む
- 身元を知られないことが目的なのに、通常の接続で支払う

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 関連記事

- [Ironwood](/zcash-tech/ironwood) - 資金が入っているプールが変わった理由
- [ターンスタイル](/zcash-tech/the-turnstile) - プール間で資金が移動すると何が公開されるか
- [ウォレット](/using-zcash/wallets) - メンテナンスされているウォレット
- [ZODL](/zcash-organizations/zodl) - CrossPayを支えるウォレット

<br/>

## 次のステップ

- [本人と結び付けずに送金する](/zcash-use-cases/send-money-without-linking-identity)

<br/>
