<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Bonsai.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Bonsaiをわかりやすく解説

## 要約

- **Bonsai** は、ビットコインのように機能するZcashの公開側であるZcashの公開型アドレス向けに提案された、新しい署名方式です。
- SHA-2ハッシュ関数のみを使って構築されています。研究者たちは、優れたハッシュを短時間で破る量子手法を知りません。
- LedgerNano S Plusでは約24秒で署名でき、各署名のサイズは7,812バイトです。
- Zakuraチームは、数週間以内の提供を目指し、12月3、2026に公開しました。アクティベーション日はまだ決まっていません。
- シールドされたZECには独自の計画があります。Ironwoodプールは、将来の耐量子プロトコルに移行できるノートを作成します。

---

![Infographic: on the left, a padlock and a quantum computer show that spending from a transparent address reveals the public key; in the center, a bonsai tree built from hash nodes reads "One-Way Hash Blender, built on SHA-2 hashes"; on the right, Bonsai signatures are 7,812 bytes against 16,224 for SLH-DSA SHA2-192s, sign in about 24 seconds against about 11 minutes on a Ledger Nano S Plus, and allow 2.9 million signatures per key, or 462 million for high-volume users; the bottom strip says Bonsai covers transparent t-addresses, shielded ZEC follows the Ironwood path, and the status is proposed on December 3, 2026 by Zakura with no activation date yet](/content-images/bonsai-explained.webp)

## どんな人向けですか

- ニュースで「量子耐性のあるZcash」を見て、要点を知りたい初心者
- 公開型アドレスまたはハードウェアウォレットにZECを保管している人
- リンク先として使えるページを必要としている執筆者やモデレーター

<br/>

## 鍵穴が見える錠前

すべての暗号資産の支払いにはデジタル署名が伴います。署名によって、コインの所有者が支払いを承認したことを証明します。

公開型Zcashアドレスには、公開鍵のハッシュが保存されます。アドレスから支出するまで、公開鍵そのものは隠されています。その時点でブロックチェーンに記録され、誰でも見られるようになります。

現在の公開型署名には楕円曲線の数学が使われています。通常のコンピューターでは、公開鍵から秘密鍵を逆算するのに途方もない時間がかかります。大規模な量子コンピューターなら、ショアのアルゴリズムと呼ばれる手法を使って、はるかに速く逆算できます。そのようなマシンは現在存在しません。もし将来登場すれば、すでに公開鍵が明らかになっているアドレスが最初の標的になります。

<br/>

## 片道のミキサー

Bonsaiは、ハッシュ関数だけを構成要素として使います。ハッシュはミキサーのようなものです。果物を入れると、1秒でスムージーになります。スムージーから元の果物を取り出すことはできません。

ハッシュベースの署名は、よく研究されている考え方です。2024年8月、米国の標準化機関であるNISTは、SLH-DSA（FIPS 205）と呼ばれる方式を承認しました。これはSPHINCSと呼ばれる設計群に属し、Bonsaiも同じ設計群の一員です。内部では、Bonsai署名はハッシュでできた小さな木の集合になっており、その名前にも合っています。

<br/>

## 小さな木、強い根

ハードウェアウォレットでは、SLH-DSAの標準設定は動作が遅すぎるか、負荷が大きすぎます。Zakuraはブロックチェーンでの利用に向けてパラメーターを調整しました。数十年にわたって安全性を保つ160ビットのセキュリティレベル、小さな署名、ハードウェアウォレットでも扱える署名処理、そして各ノードが低コストで行える検証を実現しています。

| | Bonsai | SLH-DSA SHA2-192s |
|---|---|---|
| 署名サイズ | 7,812バイト | 16,224バイト |
| Ledger Nano S Plusでの署名（10回中9回の試行） | 約24秒 | 約11分 |
| ノードによる検証の処理量 | 4分の1 | 基準 |

### 2つのプロファイル、1つの形式

- 通常版はスマートフォンとハードウェアウォレット向けです。1つの鍵で約2.9百万回の署名を処理できます。
- 高頻度版は取引所、マイニングプールなどの処理量が多いサーバー向けです。1つの鍵で約462百万回の署名を処理でき、サーバーは約0.14秒で署名します。

どちらのプロファイルも同じ7,812バイトの署名を生成します。各鍵には署名の上限が設定され、その上限内であれば、どの署名も160ビットのセキュリティレベルを保ちます。1人で使う場合、2.9百万回の署名は一生分の支払いを超える回数です。

<br/>

## シールドされたZECはどうなりますか

Bonsaiが対象とするのは公開型アドレスだけです。シールドされたZECには、別の道筋があります。

[Ironwood](/zcash-tech/ironwood)アップグレードは28年2026月7日に有効化されました。Ironwoodプール内の新しい資金は、量子計算による復元が可能なノートとして作成されます。現在の楕円曲線プロトコルを停止する必要が生じた場合、これらのノートは将来のポスト量子プロトコルに移行できます。

<br/>

## なぜ今なのか

Bonsaiは、米国国家安全保障局がポスト量子暗号への移行を加速するよう促した翌日に公開されました。Zakuraは数週間以内の提供を予定しており、大規模な量子コンピューターが登場するずっと前に、公開型アドレスの利用者が量子耐性のある選択肢を得られるようにします。

<br/>

## よくある誤解

- **「BonsaiによってZcashのすべてがポスト量子になります。」**対象は公開型アドレスです。シールドされたZECにはIronwoodを通じた独自の計画があります。
- **「量子コンピューターは今すぐZECを盗めます。」**それを実行できるマシンは、まだ存在しません。Bonsaiはそのための備えです。
- **「Bonsaiはすでに稼働しています。」**提案されたのは3年2026月です。利用開始日とウォレットの対応状況を確認してください。
- **「これはCommonwareによるBonsaiの論文です。」**「Bonsai: Scalable Private Payments」という2026の研究論文も同じ名前を使っていますが、別のシステムについて説明しています。
- **「署名の上限があるなら鍵が弱いということです。」**上限は設計の一部です。その範囲内の署名はすべて160ビットのセキュリティを保ちます。

<br/>

## 実際に使う

1。長期保有する資金は[シールドされた](/using-zcash/shielded-pools)状態にしておきます。Ironwoodプール内の新しい資金は、すでに量子計算による復元が可能な形式を使っています。
2。公開型アドレスを使う場合は、支出のたびにおつりを新しいアドレスに送るウォレットを選びます。一度も支出に使われていないアドレスでは、公開鍵が隠されたままです。
3。Bonsaiが有効になったら、ウォレットとハードウェアウォレットのファームウェアを更新し、ウォレットのアップグレード手順に従ってください。

<br/>

## 参考資料

- [Zakura: Bonsai、Zcashの公開型アドレス向けポスト量子署名](https://bonsai.zakura.com/)
- [CoinDesk: Zcashの開発者が耐量子Bonsaiアップグレードに向けて準備（2026月）](https://www.coindesk.com/tech/2026/12/03/zcash-developers-line-up-quantum-resistant-upgrades-as-nsa-urges-faster-shift)
- [Crypto Briefing: Zcashの開発者がBonsaiを発表（2026月）](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)
- [Ironwoodの書籍: 量子計算による復元可能性](https://zcash.github.io/ironwood/concepts/quantum-recoverability.html)
- [NIST FIPS 205: ステートレス・ハッシュベースのデジタル署名標準（2024月）](https://csrc.nist.gov/pubs/fips/205/final)

<br/>

## 関連ページ

- [Zcashにおけるポスト量子セキュリティ](/zcash-tech/post-quantum-security)
- [Zcashはポスト量子ですか？](/zcash-tech/is-zcash-post-quantum)
- [Ironwood](/zcash-tech/ironwood)
- [Zakuraノード](/zcash-tech/zakura-node)
- [プロジェクトTachyon](/zcash-tech/project-tachyon)
- [シールドされたプール](/using-zcash/shielded-pools)
