# よくある質問

Zcashに関する、よくある質問の一覧です。Zcashクライアントのトラブルシューティングについては、[公式トラブルシューティングガイド](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html)をご覧ください。

## すぐにわかる回答

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## 基本情報

<FaqItem q="What is Zcash?">

Zcashは、高速で機密性の高いトランザクションと低い手数料を実現するデジタル通貨です。プライバシー（Privacy）はZcashの中核となる機能です。すべてのトランザクションを暗号化するために、ゼロ知識プルーフ（zero-knowledge proofs）を初めて活用しました。

即時のモバイル決済、安全でプライベートな支払いに利用できるウォレットが複数あります。[ウォレット](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

ZECは、[カストディアル取引所](/using-zcash/custodial-exchanges)、[DEX](/using-zcash/dex)、または[中央集権型スワッププラットフォーム](/using-zcash/centralized-swaps)で購入できます。

ピアツーピアでZcashを購入したり、マイニングで入手したりすることもできます。

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcashは、ビットコインやイーサリアムよりも根本的にプライバシーが強化されています。ブロック生成時間の短さ（NU7が2026年11月に有効化されてからは25秒。それ以前は75秒）、低い手数料、定期的なアップグレードが特徴です。

ユーザーは、**公開型**または**シールドされた**トランザクションを選択できます。詳しくは、[シールドされたエコシステム](https://electriccoin.co/blog/shielded-ecosystem)をご覧ください。

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**はい。** Zcashでは、シールドされたトランザクションの送信者、金額、受信者のデータが暗号化されます。

Zcashでは、次の情報は**保護されません**。

- マルチシグトランザクション（FROSTとの統合は未対応）
- 公開型トランザクションとの相関関係
- IPアドレス

詳しくは、[シールドされたエコシステム](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)をご覧ください。

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

プロトコルは、**Zcash改善提案（ZIP）**のプロセスを通じてガバナンスされています。誰でもZIPの草案を提出できます。草案はコミュニティで議論され、ZIPの編集者が採択または却下します。

- [Daira Hopwood](https://twitter.com/feministPLT)（Electric Coin Company）
- [Deirdre Connolly](https://twitter.com/durumcrustulum)（Zcash Foundation）

決定内容は仕様書に記載され、ネットワークが採用するとオンチェーンで批准されます。

</FaqItem>

## 送受信

<FaqItem q="Where is my Transaction?">

まず、[ブロックエクスプローラーのガイド](/guides/blockchain-explorers)をお読みください。次に、[Zcashブロックエクスプローラー](https://mainnet.zcashexplorer.app)を確認してください。

25分で期限切れになる仕組みや、自動返金タイマーはありません。ウォレットに記録されている有効期限の高さと、元の支払いがマイニングされたかどうかを確認してください。マイニングされないまま期限切れになった場合、オンチェーンで決済されていません。期限切れになっても返金トランザクションは作成されません。ウォレットを同期してから、ウォレットの再試行手順に従ってください。[トランザクションのトラブルシューティング](/using-zcash/transactions#troubleshooting-stuck-transactions)と[ZIP203](https://zips.z.cash/zip-0203)もご覧ください。

**トランザクションが表示されない主な原因：**

- 接続が失われている
- トランザクション手数料が低すぎる
- ネットワークの過負荷
- 公開型の入力が多すぎる（サイズが大きすぎる）

**うまくいくためのヒント：**

- 安定した接続を使用する
- 標準の手数料を支払う（優先処理を希望する場合は、それ以上の額を支払う）
- 待ってから再試行する
- 入力を減らして、トランザクションのサイズを小さくする

</FaqItem>

## ソフトウェアとアップグレード

<FaqItem q="zcashd stopped working, what do I run now?">

zcashdは廃止されました。バージョン6.20.0は、2026年7月18日にブロック3417100で自動的に停止しました。また、Ironwood（NU6.3）には対応していなかったため、アップグレード先となる後続バージョンはありません。

代わりにZ3スタックを実行してください。以前はzcashdが単独で担っていた役割を、3つのプログラムで分担します。

- **[Zebra](/zcash-tech/zebra-full-node)**はチェーンを検証します
- **[Zaino](/zcash-tech/zaino)**はチェーンをインデックス化し、ウォレットデータを提供します
- **[Zallet](/zcash-tech/zallet)**は資金を保持します

[Zakura](/zcash-tech/zakura-node)は、別のフルノードです。さらに、その上でzcashdも実行するため、古いインターフェースを依然として必要とするソフトウェアを使う場合に役立ちます。

まずは[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)をご覧ください。

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zalletは既存の`wallet.dat`を移行するため、資金とアドレスをそのまま引き継げます。

最初に`wallet.dat`をバックアップしてから、[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)に従ってください。Zalletで残高を確認するまで、そのバックアップを保管しておいてください。

移行後の日常的なコマンドについては、[Zalletクイックリファレンス](/using-zcash/zallet-quick-reference-guide)をご覧ください。

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

IronwoodはネットワークアップグレードNU6.3です。2026年7月28日、ブロック3,428,143からメインネットで有効になりました。修正済みの回路に基づくシールドされたプールが追加され、古い[Orchard](/using-zcash/shielded-pools)プールが封印されたため、ZECが偽造されていないことを誰でも検証できます。

**シールドされた資金を保有している場合、移動が必要になることがあります。**価値がOrchardから出るのは[ターンスタイル](/zcash-tech/the-turnstile)を通る場合のみです。ウォレットによって、移動のタイミングや方法は異なります。自分で手動で移動する前に、ウォレットの提供元に確認してください。

変更点とその理由については、[Ironwood](/zcash-tech/ironwood)をご覧ください。

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)**はzcashdの直接の後継で、移行ガイドで前提とされているノードです。特別な理由がなければ、こちらを選んでください。

**[Zakura](/zcash-tech/zakura-node)**は、規模拡大を目的とした2つ目の実装で、同期がより速く、ネイティブのブロック刈り込みに対応しています。これらの機能が必要な場合や、zcashdと通信するソフトウェアに依存している場合は、こちらを選んでください。

どちらも同じチェーンを検証するため、これはコンセンサス上の選択ではなく、運用上の選択です。

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

[Zcashライブラリ](/glossary-and-faqs/zcash-library)をご覧ください。ノードやウォレットのソフトウェア、シールドされたプール、そしてよく目にするZIPの番号について説明しています。

</FaqItem>

## よくある誤解

| 誤解 | 正しい回答 |
| --- | --- |
| Zcashは中央集権型のコインですか？ | いいえ。商標契約により、Zcash FoundationもECCもコミュニティのコンセンサスに反する行動を取れません。ガバナンスが分散型であることは実証されています（[Messariレポート](https://messari.io/report/decentralizing-zcash)をご覧ください）。コミュニティの投票、ZecHub、Zcash Foundation A/V Clubはいずれも、幅広い参加を可能にしています。 |
| Zcashにはバックドアがありますか？ | いいえ。Zcashにも、私たちが開発した暗号ソフトウェアにもバックドアは含まれておらず、今後も含まれることはありません。 |
| Zcashは企業に管理されていますか？ | 違います。研究のために企業と提携することはありますが、Zcashは分散化への取り組みを続けています。複数の自律的な組織が、自己管理とプライバシーの権利を目指して協力しています。 |
| Zcashは、他のプライバシーコインと比べてプライバシーが限定的です | いいえ。Monero/Grin型のプライバシーはデコイに依存しており、破られる可能性があります。Zcashはシールドされたトランザクションのデータをすべて暗号化するため、プール内のすべてのトランザクションを互いに区別できません。[プライバシーは不十分？](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/)をご覧ください。 |

**最終更新日：**2026年10月  
**貢献をご希望ですか？**[GitHubでこのページを編集](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
