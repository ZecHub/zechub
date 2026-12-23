<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Metamask_Snap.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# MetaMask Zcash Snap 統合ガイド

> MetaMaskブラウザー拡張機能から、ChainSafeのZcash SnapとWebZjsウェブウォレットを使って、シールドされたZECを保有し、送金できます。

## 要約

* ChainSafe Zcash Snapにより、デスクトップ版（Chrome、Edge、Firefox）のMetaMaskでシールドされたZECを利用できます。別途Zcashソフトウェアを用意する必要はありません。
* Zcashのキーは、MetaMaskのリカバリーフレーズから導出されます。このフレーズ1つで、ETHとZECの両方を保護できます。
* ZECはWebZjsウォレット（webzjs.red.dev）で管理します。MetaMask独自の資産一覧では管理できません。
* アカウントには統合アドレスが割り当てられるため、送信者は対応している中で最もプライベートなプールに送金できます。
* スワップ（例：ETHからZECへ）するか、取引所からシールドされたアドレスにZECを出金して資金を入れます。
* 復元するには、MetaMaskとSnapを再インストールし、既存のリカバリーフレーズをインポートします。

## 基本解説

MetaMask Snapは、小さなサンドボックス化されたアドオンで、MetaMaskに新しいブロックチェーンを追加します。ChainSafeが開発し、Hackenが監査したZcash Snapを使うと、MetaMaskは既存のリカバリーフレーズからZcashキーを導出し、Zcashトランザクションに署名できます。

MetaMask自体にはZEC残高は表示されません。代わりに、WebZjsウェブウォレットがSnapに接続し、lightwalletdサーバーを通じてZcashネットワークと同期して、アドレスと残高を表示します。シールドされたプルーフはWebAssemblyを使ってブラウザー内で計算されるため、送金には少し時間がかかることがあります。

以下の手順では、Snapのインストール、WebZjsの接続、ウォレットへの入金、送受信、統合アドレスの各要素の確認方法を説明します。

## 詳細ガイド

詳しい手順と図解については、こちらの[**YouTubeガイド**](https://www.youtube.com/watch?v=UJh9Ilkohdw)をご覧ください。

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/UJh9Ilkohdw"
    title="MetaMaskでのZECの使い方"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
     

MetaMaskでは、**シールドされたZcash（ZEC）**が、**ChainSafeが開発したZcash Snap**を通じて利用できるようになりました。これにより、ブラウザーウォレットから直接、プライベートなZECを送受信・管理できます。**Hackenによる監査済み**で、**MetaMask公式Snaps Directory**に掲載されており、必要なのはMetaMaskとSnapだけで、**別途Zcashソフトウェアを用意する必要はありません**。

---

## **前提条件**


> [**MetaMask拡張機能**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)（デスクトップのみ）：Chrome、Edge、またはFirefox。
> MetaMaskアカウント：シードフレーズを安全に保管してください。SnapはそこからZcashキーを導出します。  
> 安定したインターネット接続：Zcashネットワークとの同期に必要です。  
> 資金：ZECと交換するためのETH、または取引所からのZEC。

> **ヒント：** MetaMaskのリカバリーフレーズを保護してください。ETHとZECの両方を管理します。

---

## **1. Zcash Snapをインストールする**

1. [**MetaMask Snaps Directory**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)にアクセスします。  
2. [**「Zcash WebZjs Wallet」**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)または[**「WebZjs Zcash Snap」**](https://snaps.metamask.io/snap/npm/zcashcommunitygrants/webzjs-zcash-snap/)を検索します。  
3. **インストール／MetaMaskに追加**をクリックします。
4. 次のような権限を承認します：
   ```
      Manage Zcash accounts 
      Store data on your device
   ```

![Zcash-snap-install](/content-images/Hy5MSG2Oex-42d0c5b346.webp)


---

## **2. ネットワークの追加は不要です**

MetaMaskにZcashネットワークを追加する必要はありません。MetaMaskの**ネットワークを追加**フォームは、イーサリアム形式（EVM）のRPCエンドポイントのみ受け付け、各エンドポイントのチェーンIDを確認します。Zcashにはどちらもないため、Zcashサーバーを入力すると「チェーンIDを取得できませんでした。RPC URLが正しいか確認してください。」と表示され、拒否されます。SnapとWebZjsウォレットは、Zcashに自動で接続します。

WebZjsウォレットは、[zec.rocks](https://zec.rocks)（@emersonian）が運用するWebZjs互換（gRPC-web）のlightwalletdサーバーである`https://zjs.zec.rocks/mainnet`を通じてZcashにアクセスします。テストネットでは`https://zjs.zec.rocks/testnet`を使用してください。WebZjsウェブウォレットを自分で運用する場合は、この値を`LIGHTWALLETD_PROXY`に設定してください。

---

## **3. WebZjsウォレットに接続する**

1. [webzjs.red.dev](https://webzjs.red.dev)にアクセスします。このウォレットサイトは、MetaMask Snaps DirectoryでこのSnap向けに掲載されています。以前のwebzjs.chainsafe.devサイトは別のSnapを要求しますが、MetaMaskはインストールを拒否します（「このSnapは許可リストにありません」）。  
2. **MetaMask Snapに接続**をクリックします。  

![Zcash-web-wallet](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. 接続を承認します。  
4. Zcashアカウントの概要を確認します。次の情報が表示されます：
   - 統合アドレスと公開型アドレス

![Account-summary-unif....](/content-images/r17c_Mhdel-f4963826d5.webp)


5. 同期が完了するまで待ちます。




---

## **4. ウォレットに入金する**

> **ETHをスワップしてZECにする** - **LeoDex**などのサービスを使い、シールドされたアドレスに送金します。  
> **取引所から出金する** - 購入したZECをWebZjsのシールドされたアドレスに出金します。  

![LeoDex-SWAP](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)


> => **完全なプライバシー**を確保するには、シールドされた（z）アドレスを使います。

---

## **5. ZECを送受信する**

1. **WebZjs**で**残高を送金**を選択します。  
2. 次の情報を入力します：
```
   - Shielded recipient address  
   - Amount
```
   ![Transfer-Balance](/content-images/rkvcFfhdex-bd55d079eb.webp)

4. MetaMaskでトランザクションを確認します（トランザクションに署名します）。  
5. 確認後、受け取った資金がWebZjsに表示されます。

---

## **6. 確認／トラブルシューティング**

> 残高の最新情報は**WebZjs**で確認してください（**MetaMaskにはZECが直接掲載されていません**）。  
> 問題が発生した場合：
  ```
  - Confirm you have the official Snap (Zcash WebZjs Wallet, from the MetaMask Snaps Directory).  
  - Check correct network settings.  
  - Ensure correct address format.  
  - Reconnect via **Connect Snap** if needed.
  ``` 

> **セキュリティに関するヒント：** MetaMask Snaps Directoryから、**監査済みのZcash WebZjs Wallet Snap**のみをインストールしてください。承認する前に権限を確認してください。

---

## **7. アドレスの各要素を確認する**

1. **受取**セクションを開きます。統合アドレスがデフォルトで表示されます。  
2. 統合アドレスをコピーし、[Zcashブロックエクスプローラー](https://mainnet.zcashexplorer.app/)にアクセスします。  
3. 検索バーに統合アドレスを貼り付けます。  
4. 統合アドレスを構成するすべての要素が表示されます：
``` 
   Orchard Address  
   Sapling Address  
   Transparent Address
``` 

![Address-components](/content-images/SyPR2f2_gg-3907c5bf58.webp)



---

## **補足事項**

> [**MetaMaskの最新バージョン**](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)を使ってください。公開版はSnapsに対応しています。  
> シールドされたプルーフの計算には時間がかかることがあります。計算はWebAssemblyがブラウザー内で行います。  
> 復元は簡単です。MetaMaskとSnapをインストールし、既存のシードをインポートしてください。  
> Snapでは**シールドされたZEC**がデフォルトです。公開型アドレスは**主な対象ではありません**。  
> トランザクションの確認には[mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app)を使ってください。
