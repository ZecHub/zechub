<a href="https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/PGP_Encryption.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>


# Pretty Good Privacy（PGP）

Pretty Good Privacy（PGP）は、安全でない通信経路を通じた安全な通信を実現する暗号ソフトウェアパッケージです。PGPは暗号化とデジタル署名を組み合わせ、意図した受信者だけがメッセージを読めること、また送信者が本人であることを保証します。

> **限界を理解しましょう。** PGPはメッセージ本文と添付ファイルを暗号化します。誰が誰に書いているか、件名は隠しません。また、前方秘匿性もありません。後に誰かがあなたの秘密鍵を入手すると、ディスクに保存された過去のメッセージを読めてしまいます。リアルタイムチャットについては、[安全なメッセンジャー](/privacy-tools/secure-messengers)をご覧ください。

## ツール

| ツール | プラットフォーム | ノート |
| --- | --- | --- |
| [GnuPG](https://gnupg.org/) | Linux、macOS、Windows | 無料のオープンソース参照実装です。Windowsでは[Gpg4win](https://www.gpg4win.org/)に、macOSでは[GPG Suite](https://gpgtools.org/)に含まれています。 |
| [Thunderbird](https://www.thunderbird.net/) | Windows、macOS、Linux | バージョン78以降、OpenPGPのサポートが組み込まれているため、追加のソフトウェアは必要ありません。 |
| [Mailvelope](https://mailvelope.com/) | Chrome、Edge、Firefox | GmailなどのウェブメールにPGPを追加する、無料のオープンソースブラウザー拡張機能です。 |

その他の選択肢は[openpgp.org/software](https://www.openpgp.org/software/)に掲載されています。

![PGP Tools](/content-images/44984a75-800a-4f7a-94a5-88827e39b431-c66ef53a2b.webp)

## 鍵を生成する

PGPでは鍵ペアを使います。共有する**公開鍵**と、秘密にしておく**秘密鍵**です。

<PointList>

<PointItem n="1" title="PGPソフトウェアを開く">

上記のツールのいずれかを使います。

</PointItem>

<PointItem n="2" title="新しい鍵を作成する">

**鍵を生成**をクリックし、名前とメールアドレスを入力します。

</PointItem>

<PointItem n="3" title="鍵の種類を選ぶ">

ソフトウェアで選択できる場合は、最新のデフォルト（Curve25519）を選びます。RSAを選ぶ場合は、少なくとも3072ビットを使用してください。4096ビットが一般的です。鍵が長いほど強度は高まりますが、効果には限度があります。

</PointItem>

<PointItem n="4" title="パスフレーズで保護する">

**生成**をクリックします。設定したパスフレーズは、ディスク上の秘密鍵を暗号化するため、長くて使い回しのないものにしてください。

</PointItem>

</PointList>

![Generate Keys](/content-images/15721ce1-0a77-4ebe-87f4-33e1455f2a40-7699b1771d.webp)

## メールにPGPを使う

誰かにメールを送るには、その人の**公開鍵**が必要です。PGPツールは公開鍵を使ってメッセージを暗号化します。受信者の**秘密鍵**がなければ、暗号化されたメッセージを読むことはできません。受信者は自分の秘密鍵でメッセージを復号します。

![PGP Email](/content-images/dafb761d-f399-40c9-9323-526ba3bd0bc4-98503ad98b.webp)

### メールを暗号化する

1. PGPソフトウェアと、暗号化したいメールを開きます。
2. 受信者の公開鍵を選択します。
3. **暗号化**をクリックします。

![Encrypt Email](/content-images/a06cd9da-8bc8-45e0-ae2b-83e45aa8163e-6edd4a03ea.webp)

![Encryption Flow](/content-images/da1499e9-fc87-46b2-93ed-28d43cf1fd86-86fdc87d10.webp)

### メールを復号する

1. PGPソフトウェアと、暗号化されたメールを開きます。
2. **復号**をクリックします。
3. パスフレーズを入力します。秘密鍵はキーリング内に保管されるため、どこかに貼り付ける必要はありません。

![Decrypt Email](/content-images/beae714c-020f-4c1e-aa4f-3dd9430670cc-1e9d38f1ef.webp)

## ベストプラクティス

- **秘密鍵を安全に保管してください。** 鍵ペアの中で最も重要なものです。秘密鍵を入手した人は、あなたの公開鍵で暗号化されたすべてのメッセージを読めます。
- **強力なパスフレーズで保護してください。** パスフレーズがあれば、鍵ファイルをコピーした人がそれを使うのを防げます。
- **信頼できる人に公開鍵を共有してください。** 直接共有するか、PGP鍵サーバーを通じて共有し、利用する前に別の経路で所有者にフィンガープリントを確認してください。
- **鍵を作成するときに失効証明書を作り、オフラインで保管してください。** 鍵を紛失したり盗まれたりした場合に、鍵を無効化できます。
- **ソフトウェアを最新の状態に保ってください。** 更新により、バグやセキュリティ上の問題が修正されます。

![Best Practices 1](/content-images/39a6fae4-a9a1-4061-a97c-4a9b975f6383-eced005c8b.webp)

![Best Practices 2](/content-images/6c15d6bb-556b-4ff5-b647-3363c8cbb8fd-50ca49a070.webp)

## ZcashにおけるPGPの用途

PGPは、一部のZcashソフトウェアのリリースに署名するためにも使われます。[検証ガイド](/guides/verifying-zcash-releases)では、ダウンロードしたファイルを実行する前にGPGの署名を確認する方法を説明しています。
