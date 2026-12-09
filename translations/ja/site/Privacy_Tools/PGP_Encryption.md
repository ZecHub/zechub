<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Pretty Good Privacy (PGP)

Pretty Good Privacy (PGP)は、安全でない通信経路を介した安全な通信を実現する暗号ソフトウェアパッケージです。PGPは暗号化（encryption）とデジタル署名（signature）を組み合わせて使用し、意図した受信者だけがメッセージを読めること、また送信者が名乗った本人であることを保証します。

> **限界を理解しましょう。** PGPはメッセージ本文と添付ファイルを暗号化します。誰が誰に書いているのか、件名は隠しません。また、前方秘匿性もありません。後になって秘密鍵を入手した人は、ディスクに保存された過去のメッセージを読むことができます。リアルタイムチャットについては、[安全なメッセンジャー](/privacy-tools/secure-messengers)をご覧ください。

## ツール（Tools）

| ツール | プラットフォーム | 備考 |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux、macOS、Windows | 無料のオープンソース参照実装です。Windowsでは[Gpg4win](https://www.gpg4win.org/)に、macOSでは[GPG Suite](https://gpgtools.org/)に同梱されています。 |
| [Thunderbird](https://www.thunderbird.net/) | Windows、macOS、Linux | バージョン78以降、OpenPGPに対応しているため、追加のソフトウェアは必要ありません。 |
| [Mailvelope](https://mailvelope.com/) | Chrome、Edge、Firefox | GmailなどのウェブメールにPGP機能を追加する、無料のオープンソースブラウザー拡張機能です。 |

その他の選択肢は[openpgp.org/software](https://www.openpgp.org/software/)に掲載されています。

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## 鍵を生成する

PGPでは鍵ペアを使用します。共有する**公開鍵**と、秘密にしておく**秘密鍵**です。

<PointList>

<PointItem n="1" title="Open your PGP software">

上記のツールのいずれかを使います。

</PointItem>

<PointItem n="2" title="Create a new key">

**Generate Key**をクリックし、名前とメールアドレス（address）を入力します。

</PointItem>

<PointItem n="3" title="Choose the key type">

ソフトウェアで選択できる場合は、最新のデフォルト設定（Curve25519）を選びます。RSAを選ぶ場合は、少なくとも3072ビットを使用してください。4096ビットが一般的です。鍵は長いほど強度が上がりますが、効果には限度があります。

</PointItem>

<PointItem n="4" title="Protect it with a passphrase">

**Generate**をクリックします。設定したパスフレーズは、ディスク上の秘密鍵を暗号化するため、長くて他と使い回していないものにしてください。

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## メールにPGPを使う

相手にメッセージを送るには、その人の**公開鍵**が必要です。PGPツールはその鍵を使ってメッセージを暗号化するため、受信者の**秘密鍵**を持たない人には読めません。受信者は自分の秘密鍵でメッセージを復号します。

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### メールを暗号化する

1. PGPソフトウェアと、暗号化したいメールを開きます。
2. 受信者の公開鍵を選択します。
3. **Encrypt**をクリックします。

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### メールを復号する

1. PGPソフトウェアと、暗号化されたメールを開きます。
2. **Decrypt**をクリックします。
3. パスフレーズを入力します。秘密鍵はキーリングに保管されたままなので、どこかに貼り付ける必要はありません。

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## ベストプラクティス

- **秘密鍵を安全に保管しましょう。** 鍵ペアの中で最も重要なものです。入手した人は誰でも、あなたの公開鍵宛てに暗号化されたすべてのメッセージを読めます。
- **強力なパスフレーズで保護しましょう。** パスフレーズがあれば、鍵ファイルをコピーした人がそれを使うのを防げます。
- **信頼できる人に公開鍵を共有しましょう。** 直接共有するか、PGP鍵サーバーを通じて共有し、鍵を信頼して使う前に、別の連絡手段で所有者に指紋を確認してください。
- **鍵を作成するときに失効証明書を作成し、オフラインで保管しましょう。** 鍵を紛失したり盗まれたりした場合に、鍵を無効化できます。
- **ソフトウェアを最新の状態に保ちましょう。** アップデートではバグやセキュリティ上の問題が修正されます。

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## ZcashでのPGPの利用例

PGPは、一部のZcashソフトウェアのリリースに署名する際にも使われています。[検証ガイド](/guides/verifying-zcash-releases)では、ダウンロードしたファイルを実行する前にGPG署名を確認する方法を説明しています。
