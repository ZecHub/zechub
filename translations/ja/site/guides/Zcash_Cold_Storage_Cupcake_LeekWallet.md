# ZcashとCupcake、LeekWalletを使ったコールドストレージ

## 概要

- Cupcakeを備えた専用のオフラインスマートフォンと、Cake Walletを備えた別のデバイスを使い、QRコードのみの構成にします。
- LeekWallet Zcashはテストネット用のプロジェクトとして構築します。AndroidのコンパニオンアプリはUSBまたはBluetoothでペアリングでき、実験的なQR署名に対応しています。
- リカバリー用の単語をオフラインでバックアップし、どちらの構成を使う場合も、利用前に復元を練習します。

コールドストレージでは、ZECを使用するための鍵を別のデバイスに保管します。オンラインウォレットで残高を確認し、トランザクションを準備します。オンラインウォレットがブロードキャストする前に、署名デバイスで支出の内容を確認して承認します。

| 署名デバイス | オンラインコンパニオンアプリ | 使用する構成 |
| --- | --- | --- |
| 専用のAndroidスマートフォンまたはiPhone上のCupcake | Android、iPhone、iPad上のCake Wallet | 予備のスマートフォンを使ったQRコードのみの構成です。Cupcake 1.2.0とCake Wallet 6.5.4以降が必要です。[対応バージョン](https://docs.cakewallet.com/cupcake/zcash) |
| ESP32-S3 CAMボード上のLeekWallet Zcash | プロジェクトのLeekWallet Zcash Androidフォーク | 学習とテストネット向けの実験的なビルドです。QR署名を試す前に、文書化された手順に従ってUSBまたはBluetoothでペアリングします。 |

コンパニオンアプリにはビューイングキーを設定します。これにより、トランザクションを検索して受取アドレスを生成できます。このキーを入手した人は誰でも、ウォレットの利用状況を把握できます。支払者には受取アドレスを共有してください。ペアリング用QRコードとビューイングキーは秘密にしてください。[Zcash統合ビューイングキー](https://zips.z.cash/zip-0316)

## Cupcakeをセットアップする

### オフラインのスマートフォンでウォレットを作成する

1。カメラが動作し、対応するOSを搭載した専用スマートフォンに、公式サイトからCupcakeをインストールします。別のデバイスにはCake Walletをインストールします。Cupcakeのインストール後、署名デバイスにSIMが入っている場合は取り外し、機内モードをオンにして、Wi-FiとBluetoothがオフになっていることを確認します。以降、このスマートフォンをオフラインに保ちます。[Cupcakeダウンロード](https://cupcakewallet.com/) · [Cake Walletリリース](https://github.com/cake-tech/cake_wallet/releases)  
2。Cupcakeで**Zcash（ZEC）**を選択し、**新しいウォレットを作成**を選びます。PINまたはパスワードを設定し、表示された12リカバリー用の単語を順番どおりに書き留めます。アプリのバックアップ確認を完了します。単語は安全な場所でオフライン保管してください。写真、クラウド上のメモ、チャットへのコピーを使うと、支出鍵がオンラインシステムに置かれます。[Cupcakeセットアップ](https://docs.cakewallet.com/cupcake/getting-started)  
3。バックアップと復元の計画がない限り、シードパスフレーズの設定はオフにしておきます。有効にすると、復元には単語に加えて、大文字と小文字も含めた正確なパスフレーズが必要になります。デバイスのPINはアプリのロックを解除します。後で適切なスキャン開始日を設定できるよう、リカバリー情報と一緒にウォレットのおおよその作成日を書き留めます。[Cupcake Zcashオプション](https://docs.cakewallet.com/cupcake/zcash)

### Cake WalletをリンクしてZECを受け取る

1。Cupcakeのメニューで**Cake Walletにリンク**を開きます。オンラインデバイスで**ウォレット → ウォレットを復元 → Cupcakeアプリ**に進み、オフラインのスマートフォンに表示されたペアリング用QRコードを直接スキャンします。これによりビューイングキーがインポートされます。リカバリー用の単語はオフラインの署名デバイスでのみ入力してください。[Cupcakeペアリング手順](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)  
2。ウォレット作成日の数日前を復元開始日に設定します。Cupcakeで既存のウォレットを復元した場合は、その最初のトランザクションより前の日付を使います。日付が遅すぎると、古い資金がスキャンされないことがあります。ブロック高を0のままにすると、処理にかなり時間がかかります。Cake Walletの同期を待ちます。[Cupcakeスキャン開始日](https://docs.cakewallet.com/cupcake/zcash#pair-it-with-cake-wallet)  
3。ペアリング済みのCake Wallet上のCupcakeアカウントで**受取**を開きます。Ironwoodに対応した送信者には**シールドされた**を使います。送信者が互換性のあるシールドされたオプションを必要とする場合は**統合型**を選び、相手のウォレットからそのアドレスに送金できることを確認します。**公開型**は公開型アドレスです。送金する前に、送信アプリに表示された送金先全体と、ペアリング済みアカウントのアドレスが一致していることを確認します。テストに使ってもよい少額を入金し、承認を待ちます。[Cupcakeアドレスの種類](https://docs.cakewallet.com/cupcake/zcash#receive-zec)

### 少額の送金を試す

1。Cake Walletの同期が完了したら、自分が管理するアドレスに少額を送る準備をします。アドレス、金額、ネットワーク手数料を確認します。Cake Walletで送金を承認すると、Cupcakeが読み取るためのアニメーションQRコードが表示されます。  
2。Cupcakeのスキャナーでアニメーション全体を読み取ります。Cupcakeの確認画面で送金先が支払う予定のアドレスと一致していることを確認します。署名する前に金額と手数料を確認します。内容が異なる場合はキャンセルしてください。  
3。Cake Walletで**QRコードをスキャン**を選び、Cupcakeから署名済みのアニメーションを読み取ります。スキャンが終わるとCake Walletがブロードキャストします。Cake Walletで承認を確認し、受取側のウォレットに資金が届いたことを確かめます。[Cupcake送金の手順](https://docs.cakewallet.com/cupcake/zcash#send-zec)

公開型アドレスで受け取ると、Cake Walletにはその資金が別に表示されます。シールドされていない資金の通知を開き、シールドを開始します。Cupcakeで自分宛ての送金と手数料を確認して署名し、応答をCake Walletにスキャンします。シールドされた残高から支出する前に、承認を待ちます。[Cupcakeシールドの手順](https://docs.cakewallet.com/cupcake/zcash#shield-zec-that-arrives-at-a-public-address)

## テストネット用のLeekWalletを構築する

LeekWalletは、独立した監査を受けていないDIY署名デバイスです。ファームウェア`v0.1.0`では、フラッシュ暗号化とセキュアブートが無効になっています。この状況では、ボードに物理的にアクセスされるとフラッシュの内容が漏れる可能性があり、PINによる保護も限定的です。新しいテスト用シードを使い、このビルドに貯蓄を保管しないでください。10月のコンパニオンアプリのビルドはNU7ネットワークアップグレードより前のものです。オンチェーンでテストする前に、更新されたコンパニオンアプリがないか互換性に関する注意事項を確認してください。10月のコンパニオンアプリしかない場合は、まずシミュレーターを使います。[プロジェクトの状況](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#status) · [NU7互換性に関する注意事項](https://github.com/0xOucan/leekwallet-zcash/blob/zecathon/docs/zcash/MAINNET.md#nu7)

### 署名デバイスを組み立て、検証して初期化する

1。オリジナルのOLEDビルドには、OV5640カメラ付きのESP32-S3-N16R8 CAMボードと、1.5インチのSH1107 128 × 128 I²C OLED、EC11ロータリーエンコーダー、キャンセルボタンを使います。正確なボードに対応したピン配置表に従い、各モジュールには3.3 Vの電源を供給します。配線を変更する前にボードの電源を切ってください。[OLEDビルドの配線](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/firmware/docs/WIRING-S3CAM.md)  
2。そのボードとディスプレイ用のファームウェアを検証します。リリースのチェックサム一覧にある署名を確認してから、ダウンロードしたファイルと署名済みハッシュを照合します。空のボードをUSBで接続し、プロジェクトのフラッシュ手順に従います。プロビジョニング用イメージを使うと、保存済みのウォレットが消去されます。既存のボードを使う場合は、リカバリーのバックアップを確認し、そのボード専用の更新手順に従ってください。[リリース検証ガイド](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#verifying-a-download) · [プロビジョニングとイメージの更新](https://github.com/0xOucan/leekwallet-zcash/blob/v0.1.0/RELEASES.md#what-a-release-contains)  
3。フラッシュ後、ボードをコンピューターから取り外します。QRコードを使うときは、独立した電源から給電します。ボードで**新しいウォレット**を選び、新しいシードを生成してオフラインで記録します。保存ウォレットのオプションを使う場合はPINを設定します。この演習の間、ボードとコンパニオンアプリの両方をテストネット上で使ってください。[ファームウェアの概要](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#what-works)

### テストネットのコンパニオンアプリをペアリングして送金を確認する

1. プロジェクトのZODLフォークから、64ビット版のAndroid **LeekWallet Zcash（テストネット）**アプリを使用します。`3.17.0-leek.2`プレリリースでは、`leek.1`のペアリングの問題が修正されています。コンパニオンアプリの署名付きリリース情報と照合して、アプリを検証してください。[Androidリリース](https://github.com/0xOucan/leekwallet-zcash-android/releases) · [アプリの検証ガイド](https://github.com/0xOucan/leekwallet-zcash-android/blob/v3.17.0-leek.2/LEEKWALLET-RELEASE.md)
2. コンパニオンアプリで、**LeekWallet**をハードウェアウォレットとして追加します。セットアップにはUSB On-The-GoケーブルまたはBluetoothを選び、両方の画面に表示された6桁の数字が一致することを確認してから、ボード上で承認します。コンパニオンアプリは、スキャン開始のブロック高とともに閲覧専用アカウントをインポートします。[Androidペアリング手順](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#using-it-with-the-board)
3. 接続中にリンクされたウォレットの受取画面で「デバイスで検証」を使い、ボードに表示されたアドレスとスマートフォンに表示されたアドレスを照合します。ネットワークに対応したビルドでテストする場合は、テストネットコイン（TAZ）を使います。コンパニオンアプリの同期が完了するまで待ちます。[LeekWallet受取アドレスの検証](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)
4. 実験的なQR署名を行うには、USBデータ接続を切断し、Bluetoothをオフのままにします。ペアリング済みのLeekWalletアカウントからテスト送金を準備し、署名画面でQRを選択します。ボードのカメラが署名前のアニメーション付きトランザクションを読み取れるよう、スマートフォンを動かさずに持ちます。ボードに表示される各出力を確認してから承認します。ボードに表示された返信用QRをスマートフォンでスキャンします。コンパニオンアプリが署名を適用し、トランザクションを証明してブロードキャストします。次の送金を試す前に、受取側のテストネットウォレットを確認してください。[LeekWallet署名の流れ](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon#how-it-works) · [AndroidQR対応](https://github.com/0xOucan/leekwallet-zcash-android/tree/v3.17.0-leek.2#what-it-adds-to-zodl)

利用できるリリースでテストネット上の送金ができない場合は、プロジェクトのシミュレーション用ボードと公開テスト鍵を使って、一連の流れを試します。実際のリカバリー用の単語をシミュレーター、コンパニオンアプリ、ブラウザーに入力しないでください。[LeekWalletシミュレーター](https://github.com/0xOucan/leekwallet-zcash/tree/zecathon/firmware/sim)

## コールドストレージに頼る前に復元を確認する

使用した署名デバイスとネットワーク、ウォレットの作成日またはブロック高、署名デバイスが複数のアカウントに対応する場合はそのアカウントを記録します。予備のオフライン署名デバイスで、リカバリー用の単語と任意のパスフレーズからの復元を練習します。資金を追加する前に、同じアカウントが再現されることを確認してください。オンラインデバイスだけを紛失した場合は、署名デバイスと再度ペアリングしてコンパニオンアプリを再作成し、元のウォレット作成日から再スキャンします。復元を試すために、唯一の正常に動作する署名デバイスを消去しないでください。

*このガイドの手順は、リリースノート、プロジェクトの文書、ソースコードの確認に基づいています。*

## 関連ページ

- [Zcashウォレット](/using-zcash/wallets)
- [シールドされたコールド署名](/zcash-tech/shielded-cold-signing)
