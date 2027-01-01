[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Zcashアドレスを視覚化する

## 要約

- プレフィックスでアドレスの種類がわかります。`t1`は公開型、`zs`はSapling、`u1`は統合型です。
- 統合アドレス（Unified Address, UA）には1つ以上の受信先が含まれます。受信先が増えるほどアドレスは長くなり、QRコードは密になります。
- このページにある5つの統合アドレスは互いに無関係に見えますが、同じ3種類の受信先を異なる組み合わせで使用しています。
- `u1`アドレスにどの受信先が含まれているかは、見ただけではわかりません。ソフトウェアでデコードする必要があります。
- Ironwoodアドレスという独立した形式はありません。ウォレットは現在、Orchard受信先への支払いをIronwoodプールに送金します。既存の統合アドレスも引き続き使用できます。
- ここにあるアドレスは例です。ZECを送金しないでください。

## 基本説明

Zcashは、公開型、シールドされた形式、および混合型の[トランザクション](/using-zcash/transactions)に対応しています。同じプール内で完結する完全にシールドされたトランザクションでは、送信者、受信者、金額が隠されます。公開型アドレスが関与するトランザクションでは、これらの情報の一部またはすべてが明らかになり、シールドされたプール間で資金を移動すると金額が明らかになります。

[ZIP 316](https://zips.z.cash/zip-0316)で定義されている統合アドレスには、公開型とシールドされた受信先の両方を含められます。受信先とは、特定のプロトコルを使って支払いを受ける方法をウォレットに伝える、アドレスの一部です。

### 主な3種類のアドレス

#### 公開型

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35文字：

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78文字：

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### 3種類すべての受信先を含む統合型

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213文字：

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

QRコードでは、長いアドレスを格納するために、より多くのモジュール（小さな四角形）が必要です。同じ印刷サイズなら、四角形1つ1つが小さくなります。

OrchardとIronwoodには独自のアドレス形式がありません。Orchard受信先は常に統合アドレス内にあり、現在はその受信先への支払いはIronwoodプールに届きます。

### 同じ受信先を異なる組み合わせで使う

ウォレットは、含める受信先を選べます。以下の4つのアドレスは、上記の213文字のアドレスに含まれる受信先を再利用しています。

#### 公開型とSapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141文字：

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### 公開型とOrchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141文字：

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### SaplingとOrchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178文字：

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Orchardのみ

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106文字：

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### 7種類を比較する

| アドレスの種類 | 公開型 | Sapling | Orchard | 文字数 |
|---|---|---|---|---|
| 公開型 | あり | なし | なし | 35 |
| Sapling | なし | あり | なし | 78 |
| 統合型 | あり | あり | あり | 213 |
| 統合型 | あり | あり | なし | 141 |
| 統合型 | あり | なし | あり | 141 |
| 統合型 | なし | あり | あり | 178 |
| 統合型 | なし | なし | あり | 106 |

2つの統合アドレスは同じ長さです。Sapling受信先とOrchard受信先はどちらも43バイトで、サイズが同じだからです。公開型受信先は20バイトです。

単独のアドレスも対応しています。213文字のアドレスをデコードすると、`t1`アドレスと`zs1`アドレスがそれぞれ符号化しているものと同じ公開型受信先とSapling受信先が見つかります。

### Ironwood以降、支払いが届く場所

送信者のウォレットは、対応している受信先のうち最適なものを使います。まずOrchard、次にSapling、最後に公開型です。2026年の2つのアップグレードにより、資金が届くプールが変わりました。

| 受信先 | 新しい支払いが届く場所 |
|---|---|
| Orchard | Ironwoodプール。2026年7月28日のNU6.3以降（[ZIP 326](https://zips.z.cash/zip-0326)） |
| Sapling | Saplingプール。ただし、すでにそのプールにある資金からの支払いに限ります。2026年12月17日のNU8以降（[ZIP 219](https://zips.z.cash/zip-0219)） |
| 公開型 | 支払いが公開される公開型プール |

[Ironwood](/zcash-tech/ironwood)は現在の主要なシールドされたプールです。アドレス形式は変更されていないため（[ZIP 229](https://zips.z.cash/zip-0229)）、アップグレード前に作成されたこのページの例も引き続き有効です。

- **統合アドレスにOrchard受信先が含まれている場合は、**そのまま使い続けられます。Ironwoodに届く支払いを検出できるよう、ウォレットを最新の状態に保ってください。
- **公開型受信先とSapling受信先しか含まれていない場合は、**Ironwood資金からのシールドされた支払いを受け取れません。最新のウォレットでOrchard受信先を含む新しいアドレスを取得してください。ZIP 219では、新しい統合アドレスにSapling受信先を含めないこともウォレットに推奨しています。

旧Orchardプールは支出専用です。ウォレットにまだそのプールの資金が表示されている場合は、移行オプションを使ってIronwoodに移してください。移動する金額は公開されます。

### 似たアドレスが大きく異なって見える理由

統合アドレスをテキストで表す前に、その内容はF4Jumbleと呼ばれるスクランブル処理を受けます。内容がわずかに変わるだけで、文字列全体が変わります。そのため、5つの例は受信先を共有しているにもかかわらず、`u1`以降は共通点がありません。

スクランブルによって内容が隠されるわけではありません。誰でも統合アドレスをデコードして受信先を確認できます。受信先を共有する2つのアドレスを誰かに渡すと、それらを比較して両方があなたのものだと知られる可能性があります。それぞれの相手に新しい受信先を持つ新しいアドレスを生成するよう、ウォレットに依頼してください。

デコード手順については、[統合アドレス（ZIP 316）の検証](/zcash-tech/unified-addresses)をご覧ください。

## 視覚的な例え

最大3本の鍵が不透明な箱に封じられ、キーホルダーに付いているところを想像してください。箱の大きさから中に何本鍵があるかは推測できますが、どの鍵かは見えません。2つの箱はまったく違って見えても、同じ鍵の複製を入れていることがあります。

箱が統合アドレスで、鍵が受信先です。

## よくある誤解

- **`u1`プレフィックスだけでプライバシーを判断する。** アドレスには公開型受信先が含まれている場合があり、その受信先への支払いは公開されます。
- **文字列が異なれば、ウォレットも異なると思い込む。** 無関係に見える統合アドレスでも、同じ受信先を含むことがあります。
- **Ironwoodアドレスを探す。** Ironwoodでは、統合アドレス内のOrchard受信先を使います。`u1`アドレスはアップグレード前と同じ形式です。

## 参考資料

- [ZIP 316：統合アドレスと統合ビューイングキー](https://zips.z.cash/zip-0316)
- [ZIP 229：バージョン6のトランザクション形式](https://zips.z.cash/zip-0229)。Ironwoodとアドレス形式について
- [ZIP 326：ウォレットへのNU6.3の影響](https://zips.z.cash/zip-0326)（草案）
- [ZIP 219：SaplingチェーンのValue Poolへの新たな価値の追加を無効化](https://zips.z.cash/zip-0219)（草案。NU8以降、メインネットで有効）
- [Orchard設計ノート：鍵とアドレス](https://zcash.github.io/orchard/design/keys.html)
- [トランザクションのプライバシー](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e)（Hanh Huynh Huu、2022年）

## 関連ページ

- [統合アドレス](/using-zcash/unified-addresses)：日常的な統合アドレスの使い方。
- [統合アドレス（技術編）](/zcash-tech/unified-addresses)：形式の符号化と検証方法。
- [Zcashアドレス](/zero-to-zero-knowledge/zcash-addresses)：アドレスの種類についての初心者向け入門。
- [Ironwood](/zcash-tech/ironwood)：現在の主要なシールドされたプールと、その作成理由。
- [シールドされたプール](/using-zcash/shielded-pools)：各プールの用途と現在の状況。
- [Orchard](/zcash-tech/orchard)：Orchard受信先を支えるプロトコル。
