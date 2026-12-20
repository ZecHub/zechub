# MetaMask Zcash Snap 統合ガイド

MetaMask内からプライベートなシールドされたZECを使用できます。ChainSafeが開発し、Hackenの監査を受け、公式のMetaMask Snaps Directoryに掲載されているZcashSnapを使うと、既存のウォレットにZcashアカウントを追加できます。別途Zcashソフトウェアを用意する必要はありません。

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="ZECをMetamaskで使う方法"></iframe>
</div>

## 始める前に

- **デスクトップにMetaMaskをインストールします。** Chrome、Edge、Firefox用の拡張機能を[最新バージョン](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)にして、Snapsに対応させてください。
- **リカバリーフレーズをバックアップします。** SnapはMetaMaskアカウントからZcashキーを導出します。
- **安定した接続を用意します。** ウォレットはZcashネットワークと同期する必要があります。
- **資金を用意します。** ZECにスワップするためのETH、または取引所から出金したZECが必要です。

> **リカバリーフレーズを保護してください。** リカバリーフレーズはETHとZECの両方を管理します。

## 1. ZcashSnapをインストールする

1. [MetaMask Snaps Directory](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)を開きます。
2. ChainSafeが公開した**Zcash Shielded Wallet**（**WebZjsZcashSnap**としても掲載されています）を探します。
3. **MetaMaskに追加**をクリックします。
4. 権限を確認して承認します：**Zcashアカウントの管理**と**デバイスへのデータ保存**。

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. ネットワークを追加する（任意）

ネットワークの追加は任意です。MetaMaskネットワークの詳細とエクスプローラーへのリンクを利用できるようになります。MetaMaskで**ネットワークを追加**を選び、以下の値を入力します。

**BNB Smart Chain**

| 項目 | 値 |
| --- | --- |
| 名前 | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| チェーンID | 56 |
| シンボル | BNB |
| ブロックエクスプローラー | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| 項目 | 値 |
| --- | --- |
| 名前 | Zcash Mainnet |
| RPC URL | `https://zjs.zec.rocks` |
| シンボル | ZEC |

`https://zjs.zec.rocks`はzec.rocks（@emersonian）が運営するWebZjs互換の（gRPC-web）lightwalletdサーバーです。テストネットには`https://zjs.zec.rocks/testnet`を使用してください。WebZjsウェブウォレットを自分でホストする場合は、この値を`LIGHTWALLETD_PROXY`に設定してください。

## 3. WebZjsウォレットに接続する

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)にアクセスします。
2. **MetaMask Snapに接続**をクリックします。

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMaskで接続を承認します。
4. Unified Addressと公開型アドレスが表示されたアカウント概要を確認します。
5. ウォレットを使う前に、同期が完了するまで待ちます。

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. ウォレットに資金を入れる

- **ETHをZECにスワップします。** LeoDexなどのサービスを使い、ZECをシールドされたアドレスに送ります。
- **取引所から出金します。** 購入したZECをWebZjsのシールドされたアドレスに送ります。

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **シールド状態を保ちましょう。** プライバシーを完全に保護するには、シールドされたアドレスを使用してください。

## 5. ZECを送受信する

1. WebZjsで**残高を送金**を開きます。
2. **受取人のシールドされたアドレス**と**金額**を入力します。

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMaskで署名してトランザクションを確定します。

トランザクションが承認されると、受け取った資金がWebZjsに表示されます。

## 6. 確認とトラブルシューティング

MetaMaskにはZECが直接表示されないため、残高の更新を**WebZjs**で確認してください。問題が起きた場合：

- 公式のChainSafeSnapをインストールしたことを確認します。
- ネットワーク設定が正しいことを確認します。
- アドレス形式が正しいことを確認します。
- 必要に応じて**Snapに接続**で再接続します。

> **セキュリティのヒント。** 監査済みのChainSafeSnapのみをインストールし、承認する前に権限を確認してください。

## 7. アドレスの構成要素を確認する

1. **受取**セクションを開きます。Unified Addressがデフォルトで表示されます。
2. コピーして、[ZecBlock](https://zecblock.com)の検索バーに貼り付けます。
3. エクスプローラーにUnified Addressのすべての構成要素が表示されます：**Orchard**、**Sapling**、**公開型**アドレス。

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 知っておくと便利なこと

- シールドされたプルーフの処理には少し時間がかかることがあります。WebAssemblyはブラウザー内で計算を実行します。
- リカバリーは簡単です：MetaMaskとSnapをインストールしてから、既存のシードフレーズをインポートします。
- SnapはデフォルトでシールドされたZECを使用します。公開型アドレスを主な対象としていません。
- トランザクションの確認には[zecblock.com](https://zecblock.com)を使用してください。
