# MetaMask Zcash Snap 統合ガイド

MetaMask内から、プライベート（private）でシールドされた（shielded）ZECを利用できます。ChainSafeが開発し、Hackenの監査を受け、公式のMetaMaskスナップディレクトリに掲載されているZcash Snapを使うと、既存のウォレット（wallet）にZcashアカウントを追加できます。別途Zcashソフトウェアを用意する必要はありません。

<div>
<iframe src="https://www.youtube.com/embed/UJh9Ilkohdw" title="MetamaskでZECを使う方法"></iframe>
</div>

## 始める前に

- **デスクトップにMetaMaskをインストールします。** Snapsに対応するよう、Chrome、Edge、またはFirefox用の拡張機能を[最新バージョン](https://chromewebstore.google.com/detail/metamask/nkbihfbeogaeaoehlefnkodbefgpgknn?hl=en)にします。
- **リカバリーフレーズをバックアップします。** Snapは、MetaMaskアカウントからZcashキーを導出します。
- **安定した接続を用意します。** ウォレットをZcashネットワークと同期する必要があります。
- **資金を用意します。** ZECとスワップ（swap）するETH、または取引所（exchange）から出金したZECを用意します。

> **リカバリーフレーズを保護してください。** リカバリーフレーズはETHとZECの両方を管理します。

## 1. Zcash Snapをインストールする

1. [MetaMaskスナップディレクトリ](https://snaps.metamask.io/snap/npm/chainsafe/webzjs-zcash-snap/)を開きます。
2. ChainSafeが公開している**Zcash Shielded Wallet**（**WebZjs Zcash Snap**としても掲載されています）を探します。
3. **MetaMaskに追加**をクリックします。
4. 権限を確認して承認します：**Zcashアカウントの管理**と**デバイス上のデータの保存**。

![Installing the Zcash Snap from the MetaMask Snaps Directory](/content-images/Hy5MSG2Oex-42d0c5b346.webp)

## 2. ネットワークを追加する（任意）

ネットワークの追加は任意です。追加すると、MetaMaskネットワークの詳細とエクスプローラーへのリンクを利用できます。MetaMaskで**ネットワークを追加**を選択し、以下の値を入力します。

**BNB Smart Chain**

| フィールド | 値 |
| --- | --- |
| 名前 | BNB Smart Chain |
| RPC URL | `https://bsc-dataseed.binance.org` |
| チェーンID（Chain ID） | 56 |
| シンボル | BNB |
| ブロックエクスプローラー（block explorer） | `https://bscscan.com` |

![Adding a custom network in MetaMask](/content-images/S1hq7f2Oel-e1ca8b9044.webp)

**Zcash Mainnet**

| フィールド | 値 |
| --- | --- |
| 名前 | Zcash Mainnet |
| RPC URL | `https://zjs.zec.rocks` |
| シンボル | ZEC |

`https://zjs.zec.rocks`は、zec.rocks（@emersonian）が運営するWebZjs互換の（gRPC-web）lightwalletdサーバーです。テストネットでは`https://zjs.zec.rocks/testnet`を使用してください。WebZjsウェブウォレットを自分でホストする場合は、この値を`LIGHTWALLETD_PROXY`に設定してください。

## 3. WebZjsウォレットに接続する

1. [webzjs.chainsafe.dev](https://webzjs.chainsafe.dev)にアクセスします。
2. **MetaMask Snapに接続**をクリックします。

![WebZjs wallet connection screen](/content-images/Sk8nSz3dgl-98ce36cc67.webp)

3. MetaMaskで接続を承認します。
4. アカウントの概要を確認します。概要にはユニファイドアドレスと公開型（transparent）アドレスが表示されます。
5. ウォレットを使う前に、同期が完了するまで待ちます。

![Account summary with Unified and Transparent addresses](/content-images/r17c_Mhdel-f4963826d5.webp)

## 4. ウォレットに資金を入れる

- **ETHをZECにスワップします。** LeoDexなどのサービスを利用し、ZECをシールドされたアドレス（address）に送ります。
- **取引所から出金します。** 購入したZECをWebZjsのシールドされたアドレスに送ります。

![Swapping ETH for ZEC with LeoDex](/content-images/HyLQ0G2ugg-8d82ef24f6.webp)

> **シールドされた状態を保ちましょう。** プライバシー（privacy）を完全に保つには、シールドされたアドレスを使用してください。

## 5. ZECを送受信する

1. WebZjsで**残高を送金**を開きます。
2. **送信先のシールドされたアドレス**と**金額**を入力します。

![Transfer Balance screen in WebZjs](/content-images/rkvcFfhdex-bd55d079eb.webp)

3. MetaMaskで署名してトランザクション（transaction）を確定します。

受け取った資金は、トランザクションが確定するとWebZjsに表示されます。

## 6. 確認とトラブルシューティング

MetaMaskにはZECが直接表示されないため、残高の更新は**WebZjs**で確認してください。問題が発生した場合は、以下を確認します。

- 公式のChainSafe Snapをインストールしたことを確認します。
- ネットワーク設定が正しいことを確認します。
- アドレスの形式が正しいことを確認します。
- 必要に応じて、**Snapに接続**から再接続します。

> **セキュリティのヒント。** 監査済みのChainSafe Snapのみをインストールし、権限を承認する前に確認してください。

## 7. アドレスの構成要素を確認する

1. **受取**セクションを開きます。ユニファイドアドレスがデフォルトで表示されます。
2. コピーして、[ZecBlock](https://zecblock.com)の検索バーに貼り付けます。
3. エクスプローラーには、ユニファイドアドレスの各構成要素、すなわち**Orchard**、**Sapling**、および**公開型**アドレスが表示されます。

![Unified Address components in the block explorer](/content-images/SyPR2f2_gg-3907c5bf58.webp)

## 知っておくと便利なこと

- シールドされたプルーフ（proof）の生成には少し時間がかかることがあります。WebAssemblyはブラウザー内で計算を実行します。
- 復元は簡単です。MetaMaskとSnapをインストールし、既存のシードフレーズをインポートしてください。
- Snapは、デフォルトでシールドされたZECを使用します。公開型アドレスは主な用途ではありません。
- トランザクションを確認するには[zecblock.com](https://zecblock.com)を使用してください。
