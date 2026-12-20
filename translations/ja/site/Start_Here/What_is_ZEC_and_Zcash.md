<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/What_is_ZEC_and_Zcash.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zcashの基本

## ZECとは何ですか？

<iframe width="640" height="360" src="https://www.youtube.com/embed/J1Nr1VL5dGU" frameBorder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>

ZECはZcashブロックチェーン（blockchain）のデジタル通貨です。Bitcoinと同じように、銀行などの仲介者を介さずに保有したり送金したりできます。Bitcoinとは異なり、支払い（payment）を公開する必要はありません。誰が誰にいくら支払ったかを知ることなく、ネットワークが支払いを検証できます。

#### プライベートな通貨が重要なのはなぜですか？

Bitcoinのような公開型（transparent）のブロックチェーンでは、すべての支払いが誰にでも見え、アドレス（address）が実在の人物と結び付けられることもよくあります。あなたのアドレスを知った人は誰でも、残高や取引履歴を確認できます。ブロックチェーンを分析する企業は、こうした分析を大規模に行っています。

現金はそのような仕組みではありません。Zcashを使えば、いつ、誰に金融情報を開示するかを選べます。

#### リソース

- [Zcashとプライバシーの意義](https://www.zcashzeal.org/blog/the-case-for-zcash-amp-privacy)
- [シールドされたエコシステム](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Zcashプライバシーに関する推奨事項](https://z.cash/support/security/privacy-security-recommendations/)

## Zcashとは何ですか？

Zcashは、Zerocashプロトコルを実装したオープンソースのブロックチェーン（blockchain）です。このプロトコルは、ゼロ知識プルーフ（zero-knowledge proofs）（zk-SNARKs）を使って[トランザクション（transaction）メタデータ](https://nym.com/blog/what-is-metadata)を保護します。最初のノード（node）ソフトウェアはBitcoinのコードベースから派生したもので、ネットワークでは今もプルーフ・オブ・ワーク（proof of work）が使われ、コインの上限は2,100万枚です。プライバシー（privacy）が主な違いです。

#### リソース

- [基本](https://z.cash/the-basics/)
- [仕組み](https://z.cash/technology/)

## シールドされた・公開型

Zcashには2種類のアドレスがあり、その違いによって支払いで明らかになる情報の量が決まります。

| | 公開型 | シールドされた |
|--|--|--|
| 送信者 | 公開 | 非公開 |
| 受信者 | 公開 | 非公開 |
| 金額 | 公開 | 非公開 |
| メモ | なし | 最大512バイトの暗号化されたノート |
| 仕組み | Bitcoin | 現金 |

資金は別々のプール（pool）に保管されます。公開型プールと、シールドされたプール（Sprout、Sapling、Orchard、Ironwood）です。公開型プールとシールドされたプールの間で資金を移動すると、その事実と移動額が公開されます。シールドされたプール内にとどまる送金だけが、完全にプライベートです。[シールドされたプール](/using-zcash/shielded-pools)のページでは各プールについて説明し、[統合アドレス](/zcash-tech/unified-addresses)のページでは、1つのアドレスで複数のプールを利用する方法を紹介しています。

## 自分の条件で情報を開示する

Zcashにおけるプライバシーは、秘密にすることと同じではありません。会計士、監査人、または取引相手に取引履歴を見せる必要がある場合は、[ビューイングキー](/zcash-tech/viewing-keys)を共有できます。ビューイングキーを使うと、1つのアカウントに読み取り専用でアクセスできますが、資金を使うことはできません。一度共有すると取り消せないため、目的に答えるために必要な範囲に限ったキーを共有してください。

## Zcashでできないこと

- デフォルトで匿名になるわけではありません。公開型アドレスを使ったり、見分けのつく金額やタイミングでシールドされたプールに資金を出し入れしたりすると、追跡の手掛かりが残ることがあります。
- トランザクションが行われた事実を隠すことはできません。隠せるのは、その中身だけです。
- 侵害されたデバイスを保護することはできません。シードフレーズはオフラインで、他人に知られないように保管してください。

---

## 関連ページ

- [新規ユーザーガイド](/start-here/new-user-guide) - ZECを初めて利用する人向けのステップごとの案内
- [ウォレット](/using-zcash/wallets) - ZECを保管するシールドされたウォレットを選ぶ
- [ZECの購入](/using-zcash/buying-zec) - ZECの入手先と入手方法
- [シールドされたプール](/using-zcash/shielded-pools) - Zcashのプールがトランザクションのプライバシーを守る仕組み
- [統合アドレス](/zcash-tech/unified-addresses) - 複数のプールで使える1つのアドレス
- [ビューイングキー](/zcash-tech/viewing-keys) - 資金を使う権限を手放さずに選択的開示を行う方法
- [zk-SNARKs](/zcash-tech/zk-snarks) - Zcashのプライバシーを支える暗号技術
