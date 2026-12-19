<a href="https://github.com/zechub/zechub/edit/main/site/guides/Keystone_Zashi.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Keystone Zodl（旧称 Zashi）ユーザーガイド

> シールドされた ZEC はコールドストレージで保管しましょう。Keystone ハードウェアウォレットと Zodl アプリ（旧称 Zashi。2026年2月にブランド名を変更）をペアリングし、QRコードでトランザクションに署名します。

## 要約

* Cypherpunk ファームウェアを搭載した Keystone 3 Pro（または Keystone 3）は、Zodl 用のエアギャップ署名デバイスとして機能するため、シールドされた ZEC をコールドストレージで保管できます。
* 2026年11月5日の NU7 アップグレード以降、Keystone で Zcash トランザクションに署名するには、ファームウェア **3.2.2以降**が必要です。それ以前に設定した場合は、次回送金する前にデバイスをアップデートしてください。
* 始める前に、バッテリー残量が20%を超えていること、ファームウェアのアップデート用USBケーブル（または FAT32 MicroSDカード）、スマートフォンに Zodl アプリがあることを確認してください。
* まず Keystone のウェブサイトでデバイスを検証してください。輸送中に改ざんされていないことを確認できます。
* Keystone でウォレットを作成し、24語のシードフレーズをオフラインで書き留めてください。シードフレーズが Zodl に入ることはありません。
* 接続するには、Keystone で「...」>「ソフトウェアウォレットを接続」>「Zodl」をタップし、次に Zodl で「ハードウェアウォレットを接続」をタップしてQRコードをスキャンします。
* Zodl が各トランザクションを作成します。QRコードを相互にスキャンし、Keystone の画面で承認して署名します。

## 基本説明

ハードウェアウォレットは、インターネットに一度も接続しない別のデバイスに支出鍵を保管します。Keystone はエアギャップ方式です。BluetoothやUSBではなく、QRコードだけを使ってスマートフォンと通信します。

この構成では、Zodl が「閲覧」側です。Zcash ネットワークと同期し、シールドされた残高を表示してトランザクションを準備します。Keystone はシードフレーズを保管し、署名を行います。スマートフォンが侵害されると残高を見られる可能性はありますが、Keystone で承認しない限り、資金を動かすことはできません。

ネットワークアップグレード後は、スマートフォンアプリをアップデートするだけでは不十分です。Keystone も特定のアップグレードに対応して署名する必要があります。2026年11月5日に NU7 が有効化された後、Keystone で Zcash トランザクションに署名できなくなったという報告がありました（[keystone3-firmware#2325](https://github.com/KeystoneHQ/keystone3-firmware/issues/2325)）。ファームウェア [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2)（2026年11月11日、Web3およびCypherpunk）では、デバイスの Zcash コードを NU7 リリースライブラリに移行し、この問題を修正しました。Cypherpunk ファームウェアでは、3.1.4（2026年10月）以降、Zcash シールドされたアドレス検証にも対応しています。デバイスが、統合アドレスが自身のウォレットに属しているかどうかを確認します。

以下の手順では、デバイスの準備、検証、ファームウェアのアップデート、ウォレットの作成、および Zodl への接続方法を説明します。

## 概要

Twitter ガイド： => [Zodl（旧称 Zashi）× Keystone ハードウェアウォレット連携 Twitter ガイド](https://x.com/zashi_app/status/1869793574880973144)

この連携により、シールドされた ZEC のコールドストレージが可能になり、Zcash の使いやすさが大きく進化します。Zcash コミュニティは、過去に他のハードウェアウォレットプラットフォームで挫折を経験しましたが、Keystone は限界に挑み、Electric Coin Company と共に革新を進める意欲を持つ協業パートナーとして加わりました。Keystone チームは、自らの取り組みを後押しするために ZCG 助成金を受け取りました。

## Keystone × Zodl チュートリアル

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/ktYf7josJKM"
    title="Keystone × Zodl チュートリアル"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

## 準備
[Keystone 3 Pro または Keystone 3 を注文して受け取る](https://keyst.one)

バッテリー残量：Keystoneデバイスのバッテリー残量が20%を超えていることを確認してください。

USBケーブルまたはSDカード：

- ファームウェアのアップデート用USBケーブル（同梱）。
- アップグレード用Micro SDカード（1 TB未満、別途購入）。

検証とファームウェアのアップデートには、Keystoneの公式ウェブサイトにアクセスしてください。

モバイルデバイスで Zodl アプリを設定してください。

## [手順ガイド（Keystone デバイス）](https://keyst.one/get-started)


**言語を選択**

- **デバイスの検証（QRコードを使用）：** デバイスの検証は、輸送中の改ざんの可能性を検出し、サプライチェーン攻撃を防ぎ、インストール済みファームウェアの安全性を確保するために重要です。
  - Keystone のウェブサイトでデバイス検証ページを開きます。
  - 公式ウェブサイトで「QRコードをスキャン」をクリックします。
  - Keystone のカメラで、ウェブサイトに表示されたQRコードをスキャンします。
  - Keystone の画面に検証コードが表示されます。
  - このコードをウェブサイトに入力し、検証を完了します。

- **ファームウェアのアップデート：**
  - Zcash の場合は、3.2.2以降をインストールしてください。それ以前のファームウェアでは、NU7 以降トランザクションに署名できません（上記参照）。
  - MicroSDカードでアップデートする
    - Keystone ウォレットのバッテリー残量が20%以上あることを確認します。
    - SDカードをコンピューターに挿入し、FAT32 としてフォーマットします。
    - [Keystone ファームウェアアップデートページ](https://keyst.one/firmware)から最新の Cypherpunk ファームウェアをダウンロードし、keystone3.binファイルをMicroSDカードのルートディレクトリに保存します。
    - ファームウェアを保存したSDカードを Keystone ウォレットに挿入します。
    - Keystone ウォレットで「アップグレード」を選択し、画面の指示に従ってアップデートを開始します。
  - **USBケーブルでアップデートする**
    - ファームウェアのバージョンが1.0.4未満の場合、USBでアップデートする前に、MicroSDカードを使って最初のアップデートを行う必要があります。
    - Keystone ウォレットのバッテリー残量が20%以上あることを確認します。
    - 「USB経由」をタップし、USBケーブルで Keystone ウォレットをコンピューターに接続します。「[Approve]」をタップして Keystone ウォレットにUSBアクセスを許可してください。許可しないと、充電のみが許可される場合があります。
    - コンピューターのウェブブラウザーを開き、[Keystone ファームウェアアップデートページ](https://keyst.one/firmware)にアクセスします。
    - アップデートページで「アップデートをインストール」をクリックし、表示される手順に従って最新のファームウェアをインストールします。
- **ウォレットを作成する：**
    - パスワードを設定する：ウォレットを保護するため、強力なPINまたはパスワードを選択します。
    - ウォレットに名前を付ける（任意）：識別しやすいようにウォレットに名前を付けるか、この手順をスキップします。
    - 初めてウォレットを設定する場合は、「新しいウォレットを作成」を選択します。
    - デバイスが24語のシードフレーズを生成します。
    - このシードフレーズを書き留め、安全な場所に保管します。
    - 画面に表示された正しい順序で単語を確認し、シードフレーズを検証します。
- **Zodl + Keystone ウォレットを接続する：**
    - Keystone デバイスで、メインページの「…」をタップします。
    - 「ソフトウェアウォレットを接続」をタップし、Zodl を選択します。Zodl への接続用QRコードが表示されます。
    - Zodl アプリで、Zodl ドロップダウン（画面左上）をタップします。
    - 「ハードウェアウォレットを接続」をタップします。
    - 「スキャンする準備ができました」をタップします。
    - Keystone デバイスに表示されたQRコードをスキャンします。
    - Zodl アプリで、表示されたアカウントをタップして Keystone ウォレットアカウントを確認します。
    - 画面下部の「接続」をタップします。


## 追加ヘルプ

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/Jr6LqtD1W0s"
    title="Keystone ハードウェアウォレットを Zodl に接続する"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
    

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/t_OHb1KqrRg"
    title="Keystone で送信トランザクションに署名する"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>
