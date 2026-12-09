# よくある質問

Zcashに関する、よくある質問の一覧です。Zcashクライアントのトラブルシューティングについては、[公式トラブルシューティングガイド](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html)をご覧ください。

## 簡単な回答

<FaqGlance items='[{"label":"Buy ZEC","text":"On exchanges, DEXs or swap platforms.","href":"#how-can-i-acquire-zcash"},{"label":"Privacy","text":"Shielded transactions hide sender, amount and recipient.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"Retired. Run Zebra, Zaino and Zallet instead.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Live since 28 July 2026. Shielded funds may need to move.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## 基本事項

<FaqItem q="What is Zcash?">

Zcashは、高速で機密性の高いトランザクションと低い手数料を実現するデジタル通貨です。プライバシーはZcashの中心的な特徴です。すべてのトランザクションを暗号化するために、ゼロ知識プルーフをいち早く採用しました。

即時のモバイル決済や、安全でプライベートな支払いに対応したウォレットがいくつかあります。[ウォレット](/using-zcash/wallets)

</FaqItem>

<FaqItem q="How can I acquire Zcash?">

ZECは、[カストディアル取引所](/using-zcash/custodial-exchanges)、[DEX](/using-zcash/dex)、または[中央集権型スワッププラットフォーム](/using-zcash/centralized-swaps)で購入できます。

また、Zcashはピアツーピアで購入するか、マイニングで入手できます。

</FaqItem>

<FaqItem q="What is the difference between Zcash and other cryptocurrencies?">

Zcashは、BitcoinやEthereumよりも根本的にプライバシーに優れています。ブロック生成時間が短く（NU7が2026年11月に有効化されてからは、75秒から25秒に短縮）、手数料が低く、定期的なアップグレードが行われます。

ユーザーは、**公開型**または**シールドされた**トランザクションを選べます。詳しくは、[シールドされたエコシステム](https://electriccoin.co/blog/shielded-ecosystem)をご覧ください。

</FaqItem>

<FaqItem q="Is Zcash really Private?">

**はい。**Zcashは、シールドされたトランザクションの送信者、金額、受取人のデータを暗号化します。

Zcashは、次のことは**行いません**。

- マルチシグトランザクションの暗号化（FROSTとの統合は保留中です）
- 公開型トランザクションとの相関関係からの保護
- IPアドレスの秘匿

詳しくはこちらをご覧ください。[シールドされたエコシステム](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

プロトコルは、**Zcash改善提案（ZIP）**プロセスによって運営されています。誰でもZIPの草案を提出できます。草案はコミュニティで議論され、ZIP編集者によって採択または却下されます。

- [Daira Hopwood](https://twitter.com/feministPLT)（Electric Coin Company）
- [Deirdre Connolly](https://twitter.com/durumcrustulum)（Zcash Foundation）

決定は仕様に記載され、ネットワークが採用するとオンチェーンで承認されます。

</FaqItem>

## 送受信

<FaqItem q="Where is my Transaction?">

まず、[ブロックエクスプローラーに関するガイド](/guides/blockchain-explorers)をお読みください。次に、[Zcashブロックエクスプローラー](https://mainnet.zcashexplorer.app)を確認してください。

一律の25分間の有効期限や、自動返金のタイマーはありません。ウォレットに記録された有効期限の高さと、元の支払いがマイニングされたかどうかを確認してください。マイニングされないまま期限切れになった場合、オンチェーンでは決済されていません。有効期限が切れても返金トランザクションは作成されません。再試行の案内に従う前に、ウォレットの同期が完了するまでお待ちください。[トランザクションのトラブルシューティング](/using-zcash/transactions#troubleshooting-stuck-transactions)と[ZIP203](https://zips.z.cash/zip-0203)もご覧ください。

**トランザクションが表示されない主な理由：**

- 接続の切断
- トランザクション手数料が低すぎる
- ネットワークの過負荷
- 公開型の入力が多すぎる（サイズが大きすぎる）

**成功させるためのヒント：**

- 安定した接続を使用する
- 標準の手数料を支払う（優先処理を希望する場合はそれ以上）
- しばらく待ってから再試行する
- 入力を減らしてトランザクションを小さくする

</FaqItem>

## ソフトウェアとアップグレード

<FaqItem q="zcashd stopped working, what do I run now?">

zcashdは廃止されました。バージョン6.20.0は、2026年7月18日にブロック3417100で自動的に停止しました。また、Ironwood（NU6.3）に対応したことはないため、アップグレード先となる後続バージョンはありません。

代わりにZ3スタックを実行してください。3つのプログラムで、以前はzcashdが単独で担っていた役割を分担します。

- **[Zebra](/zcash-tech/zebra-full-node)**はチェーンを検証します
- **[Zaino](/zcash-tech/zaino)**はチェーンをインデックス化し、ウォレットデータを提供します
- **[Zallet](/zcash-tech/zallet)**は資金を保管します

[Zakura](/zcash-tech/zakura-node)は、もう1つのフルノードです。自身の上でzcashdも実行するため、古いインターフェースをまだ必要とするソフトウェアがある場合に役立ちます。

まず、[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)をご覧ください。

</FaqItem>

<FaqItem q="How do I move my zcashd wallet to Zallet?">

Zalletを使うと、既存の`wallet.dat`を移行できるため、資金とアドレスをそのまま引き継げます。

まず`wallet.dat`をバックアップしてから、[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet)に従ってください。Zalletで残高を確認できるまで、バックアップを保管しておきましょう。

移行後の日常的なコマンドについては、[Zalletクイックリファレンス](/using-zcash/zallet-quick-reference-guide)をご覧ください。

</FaqItem>

<FaqItem q="What is Ironwood, and do I need to do anything?">

IronwoodはネットワークアップグレードNU6.3です。2026年7月28日にブロック3,428,143でメインネット上で有効になりました。修正済みの回路に基づくシールドされたプールが追加され、古い[Orchard](/using-zcash/shielded-pools)プールが封印されたため、ZECが偽造されていないことを誰でも検証できます。

**シールドされた資金を保有している場合、移動が必要になることがあります。**資金がOrchardから出るのは[ターンスタイル](/zcash-tech/the-turnstile)を通じてのみです。移動のタイミングや方法はウォレットによって異なります。手動で資金を移動する前に、ウォレットの提供元に確認してください。

何が、なぜ変わったのかについては、[Ironwood](/zcash-tech/ironwood)をお読みください。

</FaqItem>

<FaqItem q="Which full node should I run?">

**[Zebra](/zcash-tech/zebra-full-node)**はzcashdの直接的な後継で、移行ガイドが前提としているノードです。特別な理由がなければ、こちらを選んでください。

**[Zakura](/zcash-tech/zakura-node)**は、スケーラビリティを重視した第2の実装で、より高速な同期とネイティブなブロックのプルーニングに対応しています。これらの機能が必要な場合や、zcashdとやり取りするソフトウェアに依存している場合はこちらを選んでください。

どちらも同じチェーンを検証するため、これはコンセンサス上の選択ではなく、運用上の選択です。

</FaqItem>

<FaqItem q="Where do I look up a term from a release note?">

[Zcashライブラリ](/glossary-and-faqs/zcash-library)をご覧ください。ノードやウォレットのソフトウェア、シールドされたプール、そしてよく登場するZIPの番号について説明しています。

</FaqItem>

## よくある誤解

| 誤解 | 正しい回答 |
| --- | --- |
| Zcashは中央集権型のコインですか？ | いいえ。商標契約により、Zcash FoundationやECCがコミュニティのコンセンサスに反する行動を取ることはできません。ガバナンスが分散型であることは実証されています（[Messariレポート](https://messari.io/report/decentralizing-zcash)をご覧ください）。コミュニティの投票、ZecHub、Zcash Foundation A/V Clubによって、幅広い参加が可能になっています。 |
| Zcashにはバックドアがありますか？ | いいえ。Zcashにも、私たちが開発した暗号ソフトウェアにも、バックドアは含まれていません。今後も決して含まれることはありません。 |
| Zcashは企業に支配されていますか？ | いいえ。研究のために企業と提携することはありますが、Zcashは分散化への取り組みを続けています。複数の自律的な組織が、自己管理とプライバシーの権利を目指して協力しています。 |
| Zcashは他のプライバシーコインと比べてプライバシーが限定的です | いいえ。Monero/Grin型のプライバシーはデコイに依存しており、突破される可能性があります。Zcashはシールドされたトランザクションのデータをすべて暗号化するため、プール内のすべてのトランザクションを区別できません。[プライバシーは不十分？](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/)をご覧ください。 |

**最終更新：**2026年10月  
**貢献をご希望ですか？**[GitHubでこのページを編集](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
