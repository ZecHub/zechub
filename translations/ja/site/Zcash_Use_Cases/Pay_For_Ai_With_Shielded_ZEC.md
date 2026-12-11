# <img src="/content-images/programmer-software-engineer-coder-softw-bce5a0cb5b.svg" width="24" height="24" alt="developer icon"/> シールドされたZECでAIサービスにプライバシーを保って支払う

<span className="inline-flex items-center gap-[6px]">
  <span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>
  初級 - 10分
</span>


NanoGPTは、アカウントもメールアドレスも不要で、シールドされたZECを直接受け取ります。また、CrossPayを使えば、ZECにまったく対応していないサービスにも支払えます。このガイドでは、2つの方法と、それぞれでオンチェーンに何が公開されるかを説明します。

カードでAIサービスに支払うと、入力したすべてのプロンプトが法的な本人確認情報に結び付き、決済処理業者にも知られます。シールドされたZECから支払えば、それを避けられます。AIサブスクリプションを自分の名前に結び付けたくない方、法人カードを使わずに推論サービスへ支払う開発者、AIサービスへのカード払いができない国にいる方に向いています。

## <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="lock icon"/> なぜZcashなのか

シールドされた支払いでは、送信者、受取人、金額が隠されます。サービスには支払いが届きますが、チェーンを監視している人には、誰がいくら支払ったのか分かりません。

ただし、これはシールドされた資金**から**支払う場合に限ります。このページでは、どのような場合にプライバシーが保たれるのか、保たれないのかを具体的に説明します。

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> 必要なもの

- シールドされた残高にあるZEC
- 統合アドレスに送金できるウォレット。この手順では、ブラウザー拡張機能の**Noir Wallet**を使うため、すべての操作を1つのウィンドウ内で行えます。ZkoolとZodlでも同じように操作できます
- 手順を試すための約$1

> **取引所から始めますか？** Binanceを含むほとんどの取引所では、ZECを**公開型**アドレスにしか出金できず、送金先として`u1...`アドレスを指定できません。まず自分の公開型アドレスに出金し、ウォレットでシールドしてから、シールドされた残高から支払ってください。

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> 方法1：NanoGPTで直接支払う

[NanoGPT](https://nano-gpt.com/)では、GPTやClaude、Gemini、画像モデルを含む200種類以上のモデルを利用でき、ZECを標準で受け付けています。

### ステップ1：開きます。登録は不要です

nano-gpt.comにアクセスして、そのまま使い始めてください。すべてのセッションはデフォルトで匿名で、アプリにもそのように表示されています。*「すでにNanoGPTをプライバシーを保って利用しています。」* アカウントの作成もメールアドレスの入力も不要です。

### ステップ2：先にサインイントークンを保存します

入金する前に、**Settings**を開いてサインイントークンを作成し、安全な場所に保存してください。

> **この手順で資金を守ります。** 匿名残高はブラウザーのローカルデータに保存されます。トークンを保存せずにCookieを消去すると、残高は失われ、アカウントから復元することもできません。入金後ではなく、入金前に行ってください。

### ステップ3：残高を追加します

**Balance**を開き、**Custom**を選んで金額を入力します。最低額は**$0.10**、上限は$5,000です。NanoGPTを参考にすると、$1でGPT 5.5のプロンプト約12回分、または画像18枚分を利用できます。

![NanoGPT add balance screen showing the custom amount and the ten cent minimum](/content-images/nanogpt-add-balance-acc74a4e6d.webp)

### ステップ4：Zcashを選びます

**Digital currencies**、次に一覧から**Zcash**を選びます。

選んだ金額に応じたQRコード、支払いアドレス、ZECでの**送金最低額**が表示されます。この金額はページを読み込んだ時点の価格に基づいています。

![NanoGPT Zcash deposit screen with the QR code, unified address and transfer minimum](/content-images/nanogpt-zec-deposit-bd1980d2f7.webp)

### ステップ5：ウォレットから送金します

アドレスをウォレットにコピーし、金額を入力して送金します。ネットワーク手数料は約**0.00015 ZEC**です。

> **最低額より少し多めに送金してください。** 見積もり価格はページの読み込み時点のもので、トランザクションの承認前にZECが変動することがあります。最低額ちょうどを送ると、テストでは$1.00ではなく**$0.99**が入金されました。同じ名目上の$1に対して少し多めに送ると$1.17が入金されました。これはNanoGPTが実際に送った金額を入金するためです。

![Noir Wallet send screen with the NanoGPT address pasted in and the network fee shown](/content-images/noir-send-6380a5f4ef.webp)

### ステップ6：約30秒待ちます

ウォレットには、まずトランザクションが保留中と表示され、その後、承認中と表示されます。NanoGPTは**最初の承認**で残高に反映するため、3回すべての承認を待つ必要はありません。

![Wallet confirmation showing the amount sent and the transaction hash](/content-images/noir-sent-2d476e94b9.webp)

残高が表示されたら、すぐに使えます。

![NanoGPT balance page showing the credited amount and deposit history](/content-images/nanogpt-balance-0b0c0c86ba.webp)

<br/>

## <img src="/content-images/send-svgrepo-com-b62f643de0.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="send icon"/> 方法2：ZECに対応していないサービス

ほとんどのAIサービスはZECに対応していません。**Venice.ai**と**OpenRouter**は代わりにUSDCを受け付け、OpenRouterではチェックアウト時に決済が確定するチェーンを選べます。

この場合は、[Zodl](/zcash-organizations/zodl)で**CrossPay**を使います。シールドされたZECを使って支払い、中央集権型の取引所やKYCを介さずに、NEAR Intents経由で受取人が指定した資産を送ります。

1. サービスの支払いアドレスと、指定された資産およびチェーンを確認します。例：Base上のUSDC
2. Zodlを開き、**CrossPay**を選びます
3. そのアドレスを入力し、サービスが求める資産を選んで金額を入力します
4. シールドされた残高から送金します

ZECはシールド領域から出ます。サービスには通常のUSDCの支払いが届き、支払いがZECから始まったことは分かりません。

> スワップの処理は送金先チェーン上で確認できるため、USDCでの支払い自体は、ほかのUSDCでの支払いと同様に公開されます。プライバシーが保たれるのはZcash側と、2つの支払いのつながりです。

<br/>

## <img src="/content-images/triangle-exclamation-7a4c4150be.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> 各ステップで公開される情報

多くのガイドが省略しているのは、この点です。

| 起きること | サービスに知られること | チェーン上で公開されること |
|---|---|---|
| 閲覧とプロンプト入力 | 何もありません。アカウントもメールアドレスも不要です | 何もありません |
| 入金アドレスが発行される | 何もありません | 何もありません |
| **Saplingから**支払う | 使用した入金アドレス | 何もありません。シールドからシールドへの送金です |
| **Ironwoodから**支払う | 同上 | **金額とブロック高** |
| **公開型アドレスから**支払う | 同上 | 金額と自分のtアドレス |
| 上記のいずれの場合も | TorまたはVPNを使わない限り、IPアドレス | 該当しません |

### プールが重要な理由

NanoGPTの入金アドレスは統合アドレスです。2026年8月に発行されたアドレスをデコードすると、受取先が正確に2つ表示されます。**Sapling**と**Orchard**です。

[Ironwood](/zcash-tech/ironwood)のアップグレードが2026年7月28日に有効化されて以来、Orchardは支出専用となり、新たな価値を入れることはできません。そのため、支払いが実際に届く受取先は**Saplingだけ**です。

したがって、ZECがすでにSaplingにあれば、支払いはSaplingからSaplingへの送金となり、何も公開されません。一方、Ironwoodに移行済みの場合、支払いによってプールの境界を越えて価値が移動し、[ターンスタイル](/zcash-tech/the-turnstile)によって金額とブロック高が公開されます。送信者と受取人は隠されたままです。

どちらの場合も画面の表示は同じです。支払い用に少額のSapling残高を維持するのが、最も簡単な対策です。

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> よくある間違い

- サインイントークンを保存する前に入金し、その後Cookieを消去する
- 送金最低額ちょうどを送って、1セント不足する
- 取引所から`u1...`アドレスへ直接出金しようとする
- どのプールから支出したか確認せずに、支払いがプライベートだと思い込む
- 身元を知られないことが目的なのに、通常の接続で支払う

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> 関連記事

- [Ironwood](/zcash-tech/ironwood) - 資金が入っているプールが変わった理由
- [ターンスタイル](/zcash-tech/the-turnstile) - プール間で価値が移動すると何が公開されるか
- [ウォレット](/using-zcash/wallets) - メンテナンスされているウォレット
- [ZODL](/zcash-organizations/zodl) - CrossPayを支えるウォレット

<br/>

## 次のステップ

- [本人確認情報を結び付けずに送金する](/zcash-use-cases/send-money-without-linking-identity)

<br/>
