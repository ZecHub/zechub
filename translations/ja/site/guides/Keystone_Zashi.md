<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Keystone Zodl（旧称 Zashi）ユーザーガイド

> シールドされたZECをコールドストレージで保管しましょう。KeystoneハードウェアウォレットとZodlアプリ（旧称 Zashi、2026年2月にリブランド）をペアリングし、QRコードでトランザクションに署名します。

## 要約

* Keystone 3 Pro（または Keystone 3）とCypherpunkファームウェアは、Zodl用のエアギャップ署名機として機能するため、シールドされたZECをコールドストレージに保管できます。
* NU7アップグレード（2026年11月5日）以降、KeystoneでZcashトランザクションに署名するには、ファームウェア **3.2.2以降** が必要です。それ以前にセットアップした場合は、次回の送信前にデバイスを更新してください。
* 開始前に必要なものは、20%以上のバッテリー残量、ファームウェア更新用のUSBケーブル（またはFAT32 MicroSDカード）、およびスマートフォン上のZodlアプリです。
* まずKeystoneのウェブサイトでデバイスを検証してください。これにより、輸送中に改ざんされていないことを確認できます。
* Keystone上でウォレット（Wallet）を作成し、24語のシードフレーズ（seed phrase）をオフラインで書き留めてください。これはZodlに入ることはありません。
* 接続するには、Keystoneで「...」>「Connect Software Wallet」> Zodlをタップし、Zodlで「Connect Hardware Wallet」をタップしてQRコードをスキャンします。
* Zodlが各トランザクションを作成します。QRコードを相互にスキャンし、Keystoneの画面で承認して署名します。

## 基本説明

ハードウェアウォレット（hardware wallet）は、支出鍵（spending key）をインターネットに一切接続しない別個のデバイスに保管します。Keystoneはエアギャップ型です。BluetoothやUSBではなく、QRコードのみを通じてスマートフォンと通信します。

このセットアップでは、Zodlが「監視」側です。Zcashネットワークと同期し、シールドされた残高を表示してトランザクションを準備します。Keystoneがシードフレーズを保持し、署名します。侵害されたスマートフォンでも残高は確認できますが、Keystoneでの承認なしに資金を移動することはできません。

ネットワークアップグレード後は、スマートフォンアプリの更新だけでは不十分です。Keystoneも特定のアップグレードに対して署名します。2026年11月5日にNU7が有効化された後、ユーザーからKeystoneがZcashトランザクションに署名できなくなったとの報告がありました（[keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)）。ファームウェア[3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2)（2026年11月11日、Web3およびCypherpunk）は、デバイスのZcashコードをNU7リリースライブラリへ移行することでこれを修正しました。Cypherpunkファームウェアには、3.1.4（2026年10月）以降、Zcashシールドされたアドレス（address）の検証機能もあります。デバイスは、統合アドレスが自身のウォレットに属するかどうかを確認します。

以下の手順では、デバイスの準備、検証、ファームウェア更新、ウォレット作成、およびZodlへの接続について説明します。

## 概要

Twitterガイド： => [Zodl（旧称 Zashi）x Keystoneハードウェアウォレット統合Twitterガイド](https://x.com/zashi_app/status/1869793574880973144) 

この統合は、シールドされたZECのコールドストレージを可能にすることで、Zcashの使いやすさを大きく進化させます。Zcashコミュニティは過去に他のハードウェアウォレットプラットフォームで困難に直面しましたが、Keystoneは限界を押し広げ、Electric Coin Companyとともに革新を進める意思のある協力的なパートナーとして登場しました。Keystoneチームは、その作業を進めるためにZCG助成金（grant）を受けました。

## Keystone X Zodl チュートリアル

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone X Zodl Tutorial"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## 準備
[Keystone 3 ProまたはKeystone 3を注文して受け取る](https://keyst.one) 

バッテリー残量：keystoneデバイスのバッテリー残量が20%を超えていることを確認してください。

USBケーブルまたはSDカード：

- ファームウェア更新用USBケーブル（付属）。
- アップグレード用Micro SDカード（1 TB未満、別途購入）。

検証およびファームウェア更新のため、Keystone公式ウェブサイトにアクセスしてください。

モバイルデバイスでZodlアプリをセットアップしてください。

## [ステップバイステップガイド（Keystoneデバイス）](https://keyst.one/get-started) 


**言語を選択する**

- **デバイス検証（QR経由）：** デバイス検証は、輸送中に発生する可能性のある汚染を検出し、サプライチェーン攻撃を防ぎ、インストール済みファームウェアの安全性を確保するために不可欠です。
  - Keystoneウェブサイトのデバイス検証ページにアクセスします。
  - 公式ウェブサイトで「Scan QR Code」をクリックします。
  - Keystoneのカメラを使用して、ウェブサイトに表示されたQRコードをスキャンします。
  - 検証コードがKeystone画面に表示されます。
  - このコードをウェブサイトに入力して、検証プロセスを完了します。

- **ファームウェア更新：**
  - Zcashでは、3.2.2以降をインストールしてください。NU7以降、古いファームウェアではトランザクションに署名できません（上記を参照）。
  - MicroSDカード経由で更新
    - Keystoneウォレットのバッテリー残量が少なくとも20%あることを確認してください。
    - SDカードをコンピューターに挿入し、FAT32としてフォーマットします。
    - [Keystoneファームウェア更新ページ](https://keyst.one/firmware)から最新のCypherpunkファームウェアバージョンをダウンロードし、keystone3.binファイルをMicroSDカードのルートに保存します。
    - ファームウェアを保存したSDカードをKeystoneウォレットに入れます。
    - Keystoneウォレットで「Upgrade」オプションにアクセスし、画面上の指示に従って更新プロセスを開始します。
  - **USBケーブル経由で更新**
    - ファームウェアのバージョンが1.0.4未満の場合、USB更新を行う前にMicroSDカードを使用して初回更新を実行する必要があります。
    - Keystoneウォレットのバッテリー残量が少なくとも20%あることを確認してください。
    - 「via USB」をタップし、USBケーブルでKeystoneウォレットをコンピューターに接続します。[Approve]をタップしてKeystoneウォレットへのUSBアクセスを許可してください。許可しない場合、充電のみが可能になることがあります。
    - コンピューターのウェブブラウザーを開き、[Keystoneファームウェア更新ページ](https://keyst.one/firmware)にアクセスします。
    - 更新ページで「Install Update」ボタンをクリックし、表示される手順に従って最新ファームウェアをインストールします。
- **ウォレットを作成する：**
    - 安全なパスワード：ウォレットを保護するために、強力なPINまたはパスワードを選択してください。
    - ウォレットに名前を付ける（任意）：識別しやすいように任意でウォレット名を付けるか、この手順をスキップします。
    - 初めてウォレットを設定する場合は、「Create New Wallet」を選択してください。
    - デバイスが24語のシードフレーズを生成します。
    - このシードフレーズを書き留め、安全に保管してください。
    - 画面に表示された順序どおりに単語を確認して、シードフレーズを確認します。
- **Zodl + Keystoneウォレットを接続する：**
    - Keystoneデバイスで：メインページの「…」をタップします。
    - 「Connect Software Wallet」をタップし、Zodlを選択します。Zodlへの接続用QRコードが表示されます。
    - Zodlアプリで：Zodlドロップダウン（画面左上）をタップします。
    - 「Connect Hardware Wallet」をタップします。
    - 「Ready to Scan」をタップします。
    - Keystoneデバイスに表示されたQRコードをスキャンします。
    - Zodlアプリで：表示されたアカウントをタップしてKeystoneウォレットアカウントを確認します。
    - 画面下部の「Connect」をタップします。


## 追加ヘルプ

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Connect Keystone Hardware Wallet to Zodl"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Sign an Outgoing Transaction with Keystone"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
