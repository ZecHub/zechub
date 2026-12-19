# シールドされたオフライン署名

> **要点：** コンパニオンウォレットは、シールドされたトランザクションの構築と監視に必要な情報を参照します。支出を承認する権限を持つのはハードウェアウォレットだけです。この役割分担こそが、シールドされたオフライン署名の要点です。

## 要約

- オフライン署名では、支出鍵をハードウェアウォレットに保管し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンはビューイングキー（UFVK）を保持します。シールドされた利用状況を確認し、トランザクションを準備できますが、支出に署名することはできません。
- トランザクションは、PCZT（部分作成Zcashトランザクション）として両者の間をやり取りされます。デバイスが内容を確認して署名し、返送します。
- 現在、シールドされたオフライン署名はLedger、Keystone、Hitoで利用でき、3つともIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンへの接続方法 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ接続） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードとBluetooth | 開発中 |

## 作業を分担する理由

シールドされたトランザクションは公開型のトランザクションより処理が重くなります。ノート、ヌリファイア、ゼロ知識証明、署名が関係します。ハードウェアウォレットはメモリも計算能力も限られているため、すべての処理を担うべきではありません。オフライン署名では、信頼が必要な対象に応じて作業を分担します。

| 手順 | 内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明の生成 | ゼロ知識証明（Halo 2をOrchardとIronwoodに、Groth16をSaplingに使用）を生成します | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

証明の生成と署名は別の処理です。証明は、トランザクションがプロトコルのルールに従っていることを示します。署名は、所有者がこの特定の送金を承認したことを示します。証明の生成は計算量が多く、秘密の権限を必要としません。署名は処理が軽く、支出鍵を必要とするため、デバイス上で行うのが適切です。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

シールドされた各プールでは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝であり、導出は一方向にしか行えません。ビューイングキーから支出鍵に戻すことはできません。

- **支出鍵。** 支出を承認します。オフライン署名ではハードウェアウォレット内に保管され、外部に出ることはありません。
- **フルビューイングキー（FVK）、統合Full Viewing Key（UFVK）として共有。** 支出鍵から導出されます。ソフトウェアがウォレットのシールドされた利用状況（送金を含む）を検出・復号し、残高を計算できるようにします。支出を承認することはできません。
- **多様化アドレス。** 多数の関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを増やしてもスキャン処理は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から、支出を承認する鍵とフルビューイングキーが分岐します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashはプロトコルのレベルですでに2つを分離しているため、ハードウェアウォレットのメーカーは独自の仕組みを考案するのではなく、既存の構造を活用できます。

> **プライバシーに関する注意点。** UFVKを保持するコンパニオンウォレットは資金を盗めませんが、シールドされた利用状況をすべて見ることができます。これは単なる「公開情報」ではなく、閲覧権限です。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支出を承認できる鍵がハードウェアウォレットの外に出ないことを意味します。コンパニオンウォレットを実行するコンピューターやスマートフォンが侵害された場合、攻撃者は利用状況を監視したり、署名前のトランザクションを改変したりできる可能性がありますが、デバイスから支出鍵を取り出すことはできません。そのため、デバイスは署名しようとしている内容を画面に表示し、自ら検証しなければなりません。コンパニオンから送られたものをそのまま署名するのではありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTは部分作成Zcashトランザクションを意味します。これは、トランザクションを構築する参加者の間でやり取りする標準的なコンテナです。高性能なコンピューターがトランザクションを組み立てて証明を生成する一方、機能が制限されたデバイスは確認と署名だけを行えます。

| # | 役割 | 内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールフラグなどのグローバルデータを含めてPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定している入力と出力を追加します |
| 3 | IO最終確定者 | 入力と出力が完成したことを宣言し、バインディング署名データを計算し、必要に応じてダミー支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleのウィットネスなど、後続の役割に必要なコンテキストを添付します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTのバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 異なるデバイスが同じトランザクションを処理する場合、PCZTを結合します |
| 7 | 支出最終確定者と抽出者 | 必要なものがすべて揃っていることを確認し、中間データを削除して、ブロードキャスト可能な最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名することはできません。厳しいメモリ制限やファームウェアサイズの制限を守りながら、金額や受取人のアドレスなど、署名する内容が承認しようとしている内容と一致することを確認できるだけのデータが必要です。証明の生成を委任すると、証明生成者はノートの金額、受取人、コミットメントを参照しますが、支出権限を得ることはありません。

2つの提案が異なる方向から同じ制約に取り組んでいます。オープンソースのハードウェアウォレット向け定時間証明生成パイプラインに関する研究助成金（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）と、エアギャップ越しにPCZTを渡す、提案段階のオープンソース・エアギャップ署名デバイス[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)です。どちらも提案段階であり、製品として提供されているわけではありません。

2026年6月に提案された、共通のPCZT相互運用性テストスイートはZcash Community Grantsから助成を受けられなかったため、現時点では実装間で共通のテストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、鍵の素材をホストから隔離して保管するセキュアエレメントがあります。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティの開発者であるZondaxが構築し、Zkoolなどのコンパニオンウォレットとともに使われていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況はLedgerのサポートページで確認してください。

**ネイティブ対応：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashに直接対応しており、送金はすべてLedgerデバイス上で承認されます。対象はIronwood内に保管されたZECのみです。OrchardまたはSaplingの資金を表示・管理することはできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間送金、シールド化、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリにはまだ対応していません。

**デバイスから外に出るもの。** Ledger Zcashアプリは、UFVKまたはOrchardFVKのいずれかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは同期と残高の追跡のためにUFVKを保存します。デバイスは支出承認署名を生成し、ホストが受け取るのはその署名だけです。証明の生成、バインディング署名、最終的な組み立てはホストが行います。

**アカウントの互換性。** 旧アプリではシールドされたアカウントに異なる導出方式を使っていたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。このため、旧アプリの提供終了は、旧アプリを使っていた方にとって重要です。

**Zkool。** Zkoolは、アップデートが停止したYwalletの後継であり、Ledgerデバイスとの通信にZondaxアプリを使っていました。確認できた情報源には、旧アプリの提供終了後にZkoolがLedgerデバイスとどのように接続するかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取るものとデバイスに残るもの" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型ハードウェアウォレットです。署名中にケーブルや無線接続を使うことはなく、QRコードだけでコンパニオンとデータをやり取りします。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリに転送されます。アプリはこれを使って、受信したシールドトランザクションを見つけ、残高を算出し、シールドされた利用状況を読み取ります。シードと支出鍵はKeystoneに保管され、デバイスの外に出る情報だけでは資金を動かせません。そのため、この組み合わせはシールドされたコールドストレージとみなされます。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送信します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出する場合、コンパニオンがトランザクションを構築し、未署名のQRコードを表示します。Keystoneがそれをスキャンして解析し、確認できるよう詳細を画面に表示してから署名します。署名済みの結果はQRコードとして返され、アプリがブロードキャストします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneでの支出の流れ：未署名のQRコードをデバイスに送り、署名済みのQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodについては、Keystoneの移行ガイドによると、Keystone 3 Proではファームウェア3.0.2以降が必要です。これはCypherpunkファームウェアです。これに移行すると、Multi-CoinまたはBitcoin-Onlyファームウェアに戻すことはできません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されます。ガイドに記載されているコンパニオンは、Zodl 3.9.0以降、Vizor 0.0.39以降、Noirです。また、Orchardの資金に有効期限はなく、移行期限もないと説明されています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)をご覧ください。

## Hito

Hitoも同様の方式を採用していますが、独自のAndroidウォレットが付属します。ハードウェアアカウントの初期設定時に、アプリはUFVK、統合アドレス、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントを識別するためだけのもので、支出権限はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの初期設定：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開している開発マイルストーンによると、未署名のPCZTを作成してエクスポートし、オフラインで署名して、署名済みのPCZTをインポートする手順は稼働しています。Bluetoothでの転送と、署名済みPCZTのBBQr QRエクスポートにも対応しています。このページの最終確認時点では、安定版ファームウェアと、より広範なリリースに向けた作業が続いていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoでの署名の流れ：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwoodが署名者にもたらした変更

Ironwood（NU6.3）は2026年7月28日、ブロック3,428,143で有効化されました。これはOrchardプロトコルを基に構築された新しいシールドプールで、独自のコミットメントツリー、ヌリファイアセット、バリュープールを備えています。Orchardは支出専用となったため、新たにシールドする資金はIronwoodに送られます。理由については[Ironwood](/zcash-tech/ironwood)をご覧ください。

ハードウェアウォレットにとって、これは次のことを意味します。

- **ビューイングキーは引き続き機能します。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信者とその受信ビューイングキーを特定のプールではなくOrchardプロトコルに関連付けるため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。ウォレットとデバイスは新しいプールに対応するための更新が必要でした。
- **新しいPCZTバージョン。** 元のページによると、Ironwoodでは、個別のIronwoodバンドル、バージョン6のトランザクション、新しいsighashを備えたPCZT v2が追加されました。このsighashではOrchardとIronwoodのアンカーが除外されるため、コンパニオンが承認対象だと伝える内容を信頼するのではなく、デバイス自身がsighashを再計算する必要があります。隔離のモデルに変更はありません。デバイスが返すのは引き続き支出承認署名だけです。
- **移行には多数の署名が必要です。** プール間で移動する金額は公開されるため、ウォレットでは複数のトランザクションに分け、時間をかけて移行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要になります。Keystoneのガイドでは、Zodlの「プライバシーを保ちながら移行」オプションについて説明しています。この機能は残高を標準的な金額に分割し、ブロードキャストを時間差で行います。また、残高全額を1回のトランザクションで移行すると、全額が明らかになると注意しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットの対応がSaplingからOrchard、そしてIronwoodへと移行した経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットで資金を支出できますか？">

いいえ。コンパニオンが保持するのはビューイングキーです。利用状況を確認できますが、支出承認署名を作成することはできません。署名できるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットから残高やトランザクションを見られますか？">

はい。UFVKが対象とするプールのシールドされた利用状況はすべて確認でき、送金も含まれます。オフライン署名が保護するのは資金であり、コンパニオンアプリに対するプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染した場合はどうなりますか？">

攻撃者は利用状況を監視したり、未署名のトランザクションを改変したりする可能性があります。保護となるのはデバイスの画面です。デバイスが独自に検証して署名するため、金額と受取人を画面上で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットですべての処理を行えないのはなぜですか？">

シールドされた証明の生成には、署名デバイスが備えるより多くのメモリと計算能力が必要です。証明の生成に秘密の権限は必要ないため、コンパニオンがそれを行い、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更に際して、何か対応する必要はありますか？">

旧Zondax「Zcash Shielded」アプリを使っていた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet Desktopが対応しているのはIronwood ZECのみです。SaplingまたはOrchardの資金を移す前に、Ledgerのサポートページをご確認ください。

</FaqItem>

## 参考資料

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashへの道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレット助成金申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - ハードウェアウォレット対応の変化をもたらしたプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcash Walletの同期](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける仕組み
