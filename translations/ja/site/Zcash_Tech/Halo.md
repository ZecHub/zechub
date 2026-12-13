<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Halo

Haloは、計算の基になるデータを明かさず、またシステムを設定するための秘密のセレモニーも必要とせずに、計算が正しく行われたことを証明する方法です。Sean BoweがElectric Coin Companyでこれを発見し、その実用向け実装であるHalo 2は、ZcashのOrchardシールドされたプールのプルーフシステムです。

## 要約

- Haloは、トラステッドセットアップ（trusted setup）が不要で、再帰にも対応するゼロ知識（zero-knowledge）プルーフシステム（zk-SNARK）です。
- Sean Boweがこれを発見しました（[Haloの論文](https://eprint.iacr.org/2019/1021.pdf)）。Halo 2はRustの実装です。
- ZcashはHalo 2をOrchardプールで使用しており、2022年5月31日にNU5で有効化されました（Ironwood、NU6.3以降は支出専用です）。
- [MITおよびApache 2.0](https://github.com/zcash/halo2#readme)のもとでオープンソースとして公開されています。

## 2026年に起きたこと

Halo 2は2026年、初めて深刻なセキュリティ事象に見舞われました。5月29日、研究者がOrchard回路にサウンドネスのバグを発見しました。これは、可変ベースのスカラー乗算を行うガジェットに制約が欠けていたというものです（CVE-2026-54496）。理論上、このバグにより悪意のある証明者が有効に見えるプルーフを偽造し、Orchardプール内の価値を作り出したり、盗んだりできる可能性がありました。このバグは、2022年にNU5が有効化されて以来存在していました。悪用されたことを示す証拠はありません。

- **6月2日:** 緊急のソフトフォークにより、Orchardのトランザクションが一時停止されました。
- **6月3日:** [NU6.2](/zcash-tech/nu6-2)が回路を修正し（`halo2_gadgets` 0.5.0および`orchard` 0.14.0）、Orchardを再び有効にしました。
- **7月28日:** [Ironwood（NU6.3）](/zcash-tech/ironwood)によって新しいプールが追加され、Orchardは支出専用になりました。

公開された勧告では、1つの回路ガジェットに制約が欠けていたことが説明されています。また、損害はターンスタイルによって制限されていたとも記されています。ターンスタイルは、プールから出られる価値の上限を定めます。2026年7月、zkSecurityは[修正後のコードを監査した報告書](https://reports.zksecurity.xyz/reports/zcash-orchard/)を公開しました（orchard 0.14.0およびhalo2_gadgets 0.5.0）。この監査はTachyon Foundationの委託によるもので、報告書では、監査で見つかった事項は実運用中のOrchardプロトコルのセキュリティに影響しないと述べています。

## Haloが重要な理由

### トラステッドセットアップが不要

以前のZcashプールでは、公開パラメーターを作成するために1度限りのセレモニーが必要なプルーフシステム（Sprout向けのBCTV14、Sapling向けのGroth16）が使われていました。これらのパラメーターの秘密、いわゆる「有害な廃棄物」が保管されていた場合、誰かがプルーフを偽造できる可能性がありました。セレモニーは慎重に実施されましたが、それでも秘密が破棄されたと全員が信頼する必要がありました。

Haloはその手順をなくします。セレモニーも秘密もないため、破棄すべきものはなく、次のアップグレードで同じリスクを繰り返すこともありません。

### 再帰

再帰的なプルーフの合成では、1つのプルーフが他のプルーフを保証できるため、大量の検証済み作業を、すばやく確認できる小さなプルーフ1つにまとめられます。Halo以前は、これを実現するためにトラステッドセットアップか、大量の計算が必要でした。

Haloの重要な技術は**ネストされた償却**です。楕円曲線のサイクルを通じて、難しい問題の複数のインスタンスを繰り返しまとめていくことで、プルーフが自分自身について効率的に推論できるようにします。

イメージとしては、新しいスタンプがその下にあるスタンプの束全体を証明するようなものです。最後のスタンプを確認するだけで、束全体を信頼できます。

## Halo 2の仕組み

Halo 2はHaloのアイデアを実用的なRustライブラリにしたもので、3つの要素から構成されています。

1. **多項式コミットメント方式**（内積論法）。証明者は短い値で多項式にコミットでき、後から検証者が選んだ点における多項式の評価値を証明できます。
2. **PLONKスタイルのプルーフシステム。**アプリケーションのニーズに合わせて、効率的な実装を柔軟に構築できます。
3. **蓄積方式。**新しいプルーフはアキュムレーターと呼ばれるオブジェクトに追加され、追加のたびにそれまでの状態について推論します。現在のアキュムレーターを確認すれば、帰納的に、それ以前のすべてのプルーフも確認できます。

![Halo puzzle: how repeated proofs collapse into one](/content-images/Halo-puzzle-03-1024x517-e034023d10.webp)

![Accumulation: each new proof folds into the accumulator that carries all earlier checks](/content-images/l4HrYgE-1ea7bc32f7.webp)

## Haloの利用先

**Zcash。**OrchardシールドされたプールではHalo 2が使われています。[Project Tachyon](/zcash-tech/project-tachyon)は、プルーフキャリーイングデータを基盤としています。これはHaloの再帰によって実用化された技術であり、検証のスケーリングに使われています。

**その他のプロジェクト。**Halo 2はMITおよびApache 2.0のもとでオープンソースとして公開されているため、誰でもその上に構築できます。2021年、Electric Coin CompanyはProtocol Labs、Filecoin FoundationおよびEthereum Foundationと、Haloの研究開発を検討するための合意を発表しました（[発表](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)）。このページでは、現在これを利用しているプロジェクトの一覧は掲載していません。

## よくある誤解

| よくある認識 | 実際の状況 |
| --- | --- |
| 「Haloは、Zcashが待ち望んでいる将来のアップグレードです。」 | Orchardは2022年のNU5以降、Halo 2上で稼働しています。 |
| 「2026年のOrchardのバグは、Halo自体の欠陥でした。」 | 勧告で説明されているのは、Orchard回路の1つのガジェットに制約が欠けていたことです。NU6.2で修正されており、悪用されたことを示す証拠はありません。 |
| 「Halo 2とHaloの論文は同じものです。」 | 論文ではネストされた償却について説明しています。Halo 2はRust実装であり、蓄積方式とPLONKスタイルの演算を備えています。 |

## 関連ページ

- [zk-SNARKs](/zcash-tech/zk-snarks): Haloが属する一般的な技術
- [NU6.2](/zcash-tech/nu6-2)および[Ironwood](/zcash-tech/ironwood): Orchardのバグ発覚後の修正と新しいプール
- [ターンスタイル](/zcash-tech/the-turnstile): 監査対象のプール間で価値がどのように移動するか
- [Project Tachyon](/zcash-tech/project-tachyon): プルーフキャリーイングデータを基盤としたスケーリングの取り組み
- [Zcashシールドされた資産](/zcash-tech/zcash-shielded-assets): Orchardの拡張機能

## さらに学ぶ

- [技術解説: HaloとZcash](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Dystopia LabsでのSean Boweによる解説](https://www.youtube.com/watch?v=KdkVTEHUxgo)
- [ZKPとHalo 2の紹介、Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Dairaとstr4dによるHalo 2の解説、ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [PLONKの概要](https://www.youtube.com/watch?v=P1JeN30RdwQ)

**ドキュメント**

- [Halo 2の書籍](https://zcash.github.io/halo2/)
- [Halo 2、GitHub](https://github.com/zcash/halo2)
- [Halo 2のリソース](https://github.com/mhchia/awesome-halo2)
- [セキュリティ勧告GHSA-2x4w-pxqw-58v9](https://github.com/zcash/orchard/releases/tag/0.14.0)、orchard 0.14.0のリリースノート
- [Zcashの監査: Orchard](https://reports.zksecurity.xyz/reports/zcash-orchard/)、zkSecurity、2026年7月
