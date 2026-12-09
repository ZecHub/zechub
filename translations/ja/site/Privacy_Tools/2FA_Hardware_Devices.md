[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/2FA_Hardware_Devices.md)

# 2FAハードウェアデバイス

データのセキュリティとプライバシー（privacy）は、個人にとっても企業にとっても重要な課題です。サイバー攻撃やデータ漏えいはますます一般的になっており、機密データを保護し、プライバシーを維持するために、積極的な対策を講じることが欠かせません。その対策の1つがハードウェアセキュリティキー（hardware security key）の利用です。デバイスとデータを保護するための、さらなるセキュリティ層を提供します。

## ハードウェアキーとは

ハードウェアセキュリティキーとは、アカウントやデバイスを保護するために使用する、2要素認証（two-factor authentication、2FA）用の物理デバイスです。ユーザー名とパスワードと組み合わせて使用することで、許可されたユーザーだけがアカウントやデータにアクセスできるようにします。

USBメモリ、NFCカード、Bluetoothデバイスなど、さまざまな形状のものがあります。

![Hardware Security Key Example](/content-images/1dff66a4-d8e6-483f-9a1e-065d3974d665-a4c6c73e00.webp)

## 仕組み

この技術に対応しているウェブサイトやプラットフォームで、ハードウェアセキュリティキーを使った2FAを有効にする必要があります。たとえば、BinanceやCoinbase取引所などが対応しています。

YubiKeyのようなハードウェアセキュリティキーを使う場合、デスクトップパソコン、ノートパソコン、またはスマートフォンのUSBポートやType-Cポートにキーを挿し込むだけで、キーが認証を完了します。

## 使用する理由

FIDO U2FまたはFIDO2/WebAuthnと併用する場合、ハードウェアセキュリティキーは入力用のコードを生成するのではなく、新しいチャレンジに署名して認証します。サービス側には公開鍵が保存され、秘密鍵は認証器に保管されます。認証情報はサービスごとに限定され、ブラウザーは認証を要求するサイトの正当性を確認して、フィッシングへの耐性を高めます。これらの利点はFIDO認証について説明したものであり、マルチプロトコルキーがサポートするすべての方式に当てはまるわけではありません。利用する方式に、お使いのサービス、ブラウザー、デバイス、接続方式が対応していることをご確認ください。[YubicoのWebAuthn入門ガイド](https://developers.yubico.com/WebAuthn/)と、[FIDO2/WebAuthn開発者向けガイド](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/)をご覧ください。

## 購入前に

### 互換性

ハードウェアセキュリティキーにはさまざまな形式があり、すべてのデバイスやオペレーティングシステムに対応しているとは限りません。キーを購入する前に、お使いのデバイスとオペレーティングシステムに対応していることをご確認ください。

![Hardware Security Key Form Factors](/content-images/a830c435-ad20-4183-b381-475afe1089b3-5537cd7388.webp)

### 1つのキーで複数のアカウントを保護

はい、1つのハードウェアセキュリティキーで、異なるウェブサイトやサービスの複数のアカウントを保護できます。

### キーを紛失した場合

ハードウェアセキュリティキーを紛失すると、アカウントにアクセスできなくなるおそれがあります。このような事態を避けるため、予備のキーを用意するか、別の認証方法を設定しておくことをおすすめします。

## 3種類のキーを比較

以下は、市場で入手できる2FAハードウェアの例です。

| キー | 接続方式 | 規格 | 知っておきたいこと |
| --- | --- | --- | --- |
| Yubico YubiKey 5 NFC | USB-A（アダプター使用でUSB-C）またはNFC | FIDO U2Fおよび多くのサービスに対応 | コンパクトで丈夫、防水仕様 |
| Thetis Fido U2F | USB、折りたたみ式 | FIDO U2Fのみ | コストパフォーマンスに優れています。Bluetooth、UAF、OTPには非対応です |
| CryptoTrust OnlyKey | キーパッド内蔵USB | FIDO2 U2F、Yubico OTP、TOTP | OTPアカウント、パスワード、ユーザー名を24件保存できます。インターフェースは使いにくいです |

### Yubico YubiKey 5 NFC

![Yubico YubiKey 5 NFC](/content-images/bf1ac95e-7277-4559-b5ef-63117b66971b-3aa542aba7.webp)

多くのセキュリティキーで採用されているオープン認証規格FIDO U2Fの共同開発者であるYubicoが製造しているため、YubiKey 5 NFCなら安心してデバイスを保護できます。名前のとおり、USB-A（アダプターを使えばUSB-C）またはNFCで動作します。

Google Chrome、Facebook、Dropbox、LastPass、1Passwordなど、多くのサービスに購入後すぐ対応しています。YubiKey 5はコンパクトで丈夫、軽量で、さらに防水仕様です。

サービスの案内に従い、指示があったときにキーをUSBスロットに挿し込めば、YubiKeyを2つ目のU2F要素として問題なく設定できます。キーの金色の丸い部分をタップまたは押すと登録されます。次回ログインするときは、パスワードを入力してキーを挿し込み、タップするだけです。

### Thetis Fido U2Fセキュリティキー

![Thetis Fido U2F Security Key](/content-images/b83e42e5-bba6-4175-ad6c-d64972ef54ef-a2ef17a10d.webp)

価格に対して優れたセキュリティキーをお探しなら、Thetisのこのモデルを候補に加えるとよいでしょう。Bluetoothは内蔵されておらず（より高価なモデルには搭載されています）、FIDO U2F規格のみをサポートしているため、UAFやOTPには対応していません。ただし、Windows、macOS、LinuxでChromeまたはOperaをブラウザーとして使用すれば、安全にウェブサイトへアクセスできます。

手頃な価格のこのセキュリティキーは、回転式のアルミニウムケースを備えたコンパクトな折りたたみ式デザインです。持ち運び中にコネクターが露出して破損するのを防ぎます。ブラック、ゴールド、シルバーの魅力的な3色から選べます。

プラスチックケースは頑丈で比較的耐久性がありますが、バッグの中で重い物と一緒に入れるのは避けたほうがよいでしょう。キーの穴は小さいため、キーチェーンやストラップの取り付け方は限られます。

### CryptoTrust OnlyKey

![CryptoTrust OnlyKey](/content-images/13be6ecc-227e-498c-8a36-6d52c023cd78-06e3e924dc.webp)

名前のとおり、OnlyKeyには競合製品にはない便利な機能がいくつかあります。コンピューターに侵入したキーロガーを回避できるキーパッドが内蔵されているため、コンピューターやウェブサイトが侵害された場合でも、オンラインアカウントを安全に保てます。FIDO 2 U2F、Yubico OTP、TOTPなど、複数の2FA方式に対応しています。

一般的な用途で最も優れたパスワードマネージャーというわけではありませんが、OnlyKeyは1つのキーにOTPアカウントを24件、パスワードを24件、ユーザー名/URLを24件保存できます。複数のパスワードを覚えるのが苦手で、キーに管理を任せたい方には便利な機能です。

暗号化バックアップ、自己破壊機能（一定回数の誤入力後にデバイスを消去する機能）、新機能を利用するためのファームウェア更新などの機能を備えています。一方で、ユーザーインターフェースは使いやすいとは言えません。

## Googleアカウントにキーを追加する

2FAハードウェアキーの概要と仕組みがわかったところで、キーをGoogleアカウントに接続する方法を説明します。

<PointList>

<PointItem n="1" title="Log into your Gmail account and click on Manage Your Google Account">

![Google Account - Manage Account](/content-images/995fc955-791a-4456-9218-7e5964da48b5-31c64640b2.webp)

</PointItem>

<PointItem n="2" title="Click on Security">

![Google Security Settings](/content-images/246db235-6596-41ff-bd7a-f8ee4f80962b-340193c2c3.webp)

</PointItem>

<PointItem n="3" title="Click on 2-Step Verification">

![2-Step Verification Screen](/content-images/19cd202a-1a70-47e6-a02a-aa24f6e199fa-a9fcb911ce.webp)

</PointItem>

<PointItem n="4" title="Select Show More Options">

![Show More Options](/content-images/2ade9531-1cf6-48e8-b9a8-178d41a4cd30-b1e9ea1400.webp)

</PointItem>

<PointItem n="5" title="Now select Security Key and then click on Advance">



</PointItem>

<PointItem n="6" title="Connect your 2FA security key">



</PointItem>

<PointItem n="7" title="Write the name you want for the device and click Done">



</PointItem>

</PointList>
