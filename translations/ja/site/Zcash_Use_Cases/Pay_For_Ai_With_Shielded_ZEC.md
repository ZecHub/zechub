# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> シールドされたZECでAIサービスをプライバシーを守って利用する

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初心者向け - 10分
</span>


NanoGPTはシールドされたZECを直接受け付けます。アカウントもメールアドレスも不要で、CrossPayを使えば、ZECをまったく受け付けないサービスにも支払えます。このガイドでは、2つの方法と、それぞれでオンチェーンに何が明らかになるかを説明します。

カードでAIサービスの料金を支払うと、入力したすべてのプロンプトが法的な身元と結びつき、決済処理業者にも情報が伝わります。シールドされたZECから支払えば、それを避けられます。AIサブスクリプションを自分の名前に結びつけたくない人、法人カードを使わずに推論の料金を支払う開発者、AIサービスへのカード払いができない国に住んでいる人に向いています。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> なぜZcashなのですか？

シールドされた支払いでは、送信者、受信者、金額が隠されます。サービスには支払いが届きますが、チェーンを監視している人には、誰がいくら支払ったのか分かりません。

ただし、これはシールドされた資金**から**支払った場合に限られます。このページでは、どのような場合にプライバシーが保たれ、どのような場合に保たれないのかを具体的に説明します。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 必要なもの

- シールドされた残高にあるZEC
- 統合アドレスに送金できるウォレット（Wallet）。この手順では、ブラウザー拡張機能の**Noir Wallet**を使うため、すべての操作を1つのウィンドウ内で完了できます。ZkoolとZodlでも同じように操作できます
- 手順を試すための約$1

> **取引所から始める場合:** Binanceを含むほとんどの取引所では、ZECを**公開型**アドレスにしか出金できず、`u1...`アドレスを出金先として受け付けません。まず自分の公開型アドレスに出金し、ウォレットでシールドしてから、シールドされた残高から支払ってください。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方法1: NanoGPTに直接支払う

[NanoGPT](https://nano-gpt.com/)では、GPT、Claude、Gemini、画像モデルなど200種類以上のモデルを利用でき、ZECをネイティブで受け付けます。

### 手順1: 開きます。登録は不要です

nano-gpt.comにアクセスして使い始めてください。セッションはすべてデフォルトで匿名で、アプリにも「*すでにNanoGPTをプライベートに利用しています。*」と表示されます。アカウントを作成する必要も、メールアドレスを知らせる必要もありません。

### 手順2: 先にサインイントークンを保存します

入金する前に、**Settings**を開いてサインイントークンを作成し、安全な場所に保存してください。

> **この手順で資金を守れます。** 匿名の残高は、ブラウザーのローカルデータに保存されます。トークンを保存せずにCookieを消去すると、残高は失われ、アカウントから復元することもできません。入金後ではなく、入金前に行ってください。

### 手順3: 残高を追加します

**Balance**を開き、**Custom**を選んで金額を入力します。最低額は**$0.10**、最高額は$5,000です。NanoGPTを見ると、$1で何ができるか分かります。GPT 5.5のプロンプトなら約12回、画像なら18枚分です。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### 手順4: Zcashを選びます

**Digital currencies**を選び、一覧から**Zcash**を選択します。

QRコード、支払いアドレス、選択した金額に対するZECでの**送金最低額**が表示されます。この金額は、ページを読み込んだ時点のレートで算出されています。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### 手順5: ウォレットから送金します

アドレスをウォレットにコピーし、金額を入力して送金します。ネットワーク手数料（fee）は約**0.00015 ZEC**です。

> **最低額より少し多めに送金してください。** 見積もりはページを読み込んだ時点のレートに基づいており、トランザクション（transaction）の承認前にZECの価格が変動することがあります。テストでは、最低額ちょうどを送ると$1.00ではなく**$0.99**分が入金されました。同じ名目上の$1に対して少し多めに送ると$1.17分が入金されました。これは、NanoGPTが実際に送金された額をクレジットするためです。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### 手順6: 約30秒待ちます

ウォレットには、トランザクションが保留中と表示された後、承認中と表示されます。NanoGPTでは**最初の承認**で残高に反映されるため、3回すべての承認を待つ必要はありません。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

残高が表示されたら、すぐに使えます。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方法2: ZECを受け付けないサービス

ほとんどのAIサービスはZECを受け付けません。**Venice.ai**と**OpenRouter**は代わりにUSDCを受け付け、OpenRouterでは、チェックアウト時に決済を確定するチェーンを選べます。

こうしたサービスには、[Zodl](/zcash-organizations/zodl)で**CrossPay**を使ってください。シールドされたZECを使い、中央集権型の取引所を介さず、KYCも不要なNEAR Intents経由で、相手が指定した資産を受取人に支払います。

1. サービスの支払いアドレス、指定された資産とチェーンを確認します。例: Base上のUSDC
2. Zodlを開き、**CrossPay**を選びます
3. そのアドレスを入力し、サービスが指定する資産を選んで、金額を入力します
4. シールドされた残高から送金します

ZECはシールドされた状態で出ていきます。サービス側には通常のUSDCによる支払いが届き、それがZECから始まったことは分かりません。

> スワップ（swap）の処理は送金先のチェーン上で確認できるため、USDCでの支払い自体は、他のUSDCによる支払いと同じように公開されます。プライバシーが保たれるのは、Zcash側と、2つの支払いのつながりです。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 各手順で明らかになる情報

多くのガイドが説明を省いているのが、この部分です。

| 起きること | サービス側に分かること | オンチェーンに記録されること |
|---|---|---|
| 閲覧とプロンプトの入力 | 何もありません。アカウントもメールアドレスも不要です | 何もありません |
| 入金アドレスが発行される | 何もありません | 何もありません |
| **Saplingから支払う** | 使用した入金アドレス | 何もありません。シールド型からシールド型への送金です |
| **Ironwoodから支払う** | 同上 | **金額とブロック高** |
| **公開型アドレスから支払う** | 同上 | 金額と自分のt-アドレス |
| 上記のいずれの場合でも | TorまたはVPNを使わない限り、IPアドレスが分かります | 該当なし |

### プールが重要な理由

NanoGPTの入金アドレスは統合アドレスです。2026年8月に発行されたアドレスをデコードすると、受信先は**Sapling**と**Orchard**の2つだけであることが分かります。

[Ironwood](/zcash-tech/ironwood)アップグレードが2026年7月28日に有効化されて以降、Orchardは支出専用となり、新しい価値を入れることはできません。つまり、**実際に支払いが着金できる受信先はSaplingだけです**。

したがって、ZECがすでにSaplingにある場合、支払いはSaplingへのSaplingとなり、何も公開されません。しかし、Ironwoodに移行済みの場合、支払いによってプールの境界を越えて価値が移動します。そのため、送信者と受信者は隠されたままでも、[ターンスタイル](/zcash-tech/the-turnstile)によって金額とブロック高が公開されます。

どちらの場合も画面の表示は同じです。支払い用に少額のSapling残高を保っておくのが、最も簡単な対処法です。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> よくある間違いとその回避方法

- サインイントークンを保存する前に入金し、その後Cookieを消去する
- 送金最低額ちょうどを送り、1セント不足する
- 取引所から`u1...`アドレスに直接出金しようとする
- どのプールから支出したかを確認せず、支払いがプライベートだと思い込む
- 身元を特定されたくないのに、通常の接続で支払う

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 関連記事

- [Ironwood](/zcash-tech/ironwood) - 資金が保管されるプールが変わった理由
- [ターンスタイル](/zcash-tech/the-turnstile) - プール間で価値が移動すると何が公開されるのか
- [ウォレット](/using-zcash/wallets) - メンテナンスが継続されているウォレット
- [ZODL](/zcash-organizations/zodl) - CrossPayの基盤となるウォレット

<br/>

## 次のステップ

- [身元を結びつけずに送金する](/zcash-use-cases/send-money-without-linking-identity)

<br/>
