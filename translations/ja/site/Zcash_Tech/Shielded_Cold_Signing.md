# シールドされたコールド署名

> **要点：** コンパニオンウォレットは、シールドされたトランザクションを構築して監視するために必要な情報を参照します。支払いを承認する権限を持つのは、ハードウェアウォレットだけです。この役割分担が、シールドされたコールド署名の要点です。

## 要約

- コールド署名では、支出鍵をハードウェアウォレットに保管し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンウォレットはビューイングキー（Viewing Key、UFVK）を保持します。シールドされた取引を確認してトランザクションを準備できますが、支払いに署名することはできません。
- トランザクションはPCZT（部分作成済みZcashトランザクション）として2つの間を移動します。デバイスが内容を確認して署名し、署名済みのデータを返します。
- 現在、シールドされたコールド署名はLedger、Keystone、Hitoで利用でき、3つともIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンとの接続方法 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。以前のZondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ接続） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードおよびBluetooth | 開発中 |

## 作業を分担する理由

シールドされたトランザクションは公開型のトランザクションより処理が重くなります。ノート、ヌリファイア、ゼロ知識証明、署名を扱う必要があります。ハードウェアウォレットはメモリと計算能力が限られているため、すべての処理を担うべきではありません。コールド署名では、信頼が必要な作業に応じて処理を分けます。

| 手順 | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明の生成 | ゼロ知識証明を生成します（Halo 2はOrchardとIronwood向け、Groth16はSapling向け） | コンパニオンウォレット |
| 署名 | 支払いを承認する署名を生成します | ハードウェアウォレット |

証明の生成と署名は別の処理です。証明は、トランザクションがプロトコルの規則に従っていることを示します。署名は、所有者がこの特定の送金を承認したことを示します。証明の生成には大きな計算量が必要ですが、秘密の権限は不要です。署名は低コストで済みますが、支出鍵が必要です。そのため、署名はデバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

シールドされた各プールでは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝にあり、導出は一方向にしか進みません。ビューイングキーを支出鍵に戻すことはできません。

- **支出鍵。** 支払いを承認します。コールド署名ではハードウェアウォレット内に保管され、外部に出ることはありません。
- **完全ビューイングキー（FVK）。統合Full Viewing Key（UFVK）として共有されます。** 支出鍵から導出されます。ソフトウェアがウォレットのシールドされた取引を検出・復号し、送金を含む取引内容を確認して残高を計算できます。支払いを承認することはできません。
- **多様化アドレス。** 関連付け不能な複数のアドレスで1つのビューイングキーを共有するため、アドレスを追加で生成してもスキャンの負荷は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から支払いを承認する鍵と完全ビューイングキーが分岐します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashではプロトコルのレベルで2つの鍵がすでに分離されているため、ハードウェアウォレットのメーカーは独自の仕組みを考案するのではなく、既存の構造を利用できます。

> **プライバシーに関する注意点。** UFVKを保持するコンパニオンウォレットが資金を盗むことはできませんが、シールドされた取引をすべて確認できます。これは単なる「公開情報」ではなく、閲覧権限です。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支払いを承認できる鍵がハードウェアウォレットの外に出ないことです。コンパニオンウォレットを実行しているコンピューターやスマートフォンが侵害された場合、攻撃者は操作を監視したり、署名前のトランザクションを改変したりできる可能性があります。しかし、デバイスから支出鍵を取り出すことはできません。そのため、デバイスは署名しようとしている内容を画面に表示し、自ら検証する必要があります。コンパニオンから送られてきたデータにそのまま署名してはいけません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTは部分作成済みZcashトランザクションを意味します。トランザクションを構築する参加者間でデータを受け渡す標準的なコンテナです。高性能なコンピューターがトランザクションを組み立てて証明を生成し、機能が限られたデバイスは内容の確認と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールのフラグなどのグローバルデータを含めてPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに意図した入力と出力を追加します |
| 3 | IO最終化者 | 入力と出力の準備完了を宣言し、バインディング署名データを計算して、必要な場合はダミーの支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleの証人など、後続の役割に必要なコンテキストを追加します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTバージョンでは、この2つの役割は独立しており、順番に実行することも並列実行することもできます |
| 6 | 結合者 | 別々のデバイスが同じトランザクションを処理する場合、PCZTを結合します |
| 7 | 支出最終化者と抽出者 | 必要なものがすべて揃っていることを確認し、中間データを取り除いて、ブロードキャスト可能な最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名できるわけではありません。署名する内容が承認しようとしている内容と一致していることを確認するため、金額や受取人のアドレスなどの十分なデータが必要です。同時に、メモリ使用量とファームウェアのサイズには厳しい制限があります。証明の生成を委任すると、証明生成者はノートの金額、受取人、コミット値を確認できますが、支出権限を得ることはありません。

2つの提案が異なる方向から同じ制約に取り組んでいます。オープンソースのハードウェアウォレット向け定時間証明生成パイプラインの研究助成金（[助成金 #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）と、提案中の[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)です。後者は、エアギャップ越しにPCZTを受け渡すオープンソースのエアギャップ署名者です。どちらも提案段階であり、製品として公開されていません。

2026年6月に提案されたPCZT相互運用性テストスイートの共同開発はZcash Community Grantsから助成を受けられなかったため、現在、実装間で共通のテストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、鍵の素材をホストから隔離して保管するセキュアエレメントが搭載されています。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティの開発元であるZondaxが作成し、Zkoolなどのコンパニオンウォレットと併用されていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移動するようユーザーに案内しました。現在の状況はLedgerのサポートページで確認してください。

**ネイティブ対応：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashに直接対応しており、すべての送金をLedgerデバイス上で承認します。対応するのはZEC内に保管されたIronwoodのみです。OrchardまたはSaplingの資金を表示・管理することはできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間送金、シールド化、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリにはまだ導入されていません。

**デバイスから外部に出るもの。** Ledger Zcashアプリは、UFVKまたはOrchardFVKのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは同期と残高追跡のためにUFVKを保存します。デバイスが支払い承認の署名を生成し、ホストが受け取るのはその署名だけです。証明の生成、バインディング署名、最終的な組み立てはホストが処理します。

**アカウントの互換性。** 旧アプリではシールドされたアカウントに異なる導出方式を使っていたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。旧アプリを利用していた人にとって、提供終了が重要なのはこのためです。

**Zkool。** Zkoolは、更新が停止したYwalletの後継です。Ledgerデバイスとの通信にはZondaxアプリを使用していました。確認できた資料には、旧アプリの提供終了後にZkoolがLedgerデバイスとどのように接続するか記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取る情報とデバイス内に残る情報" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型のハードウェアウォレットです。署名中にケーブルや無線接続を使わず、QRコードだけでコンパニオンとデータをやり取りします。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリに転送されます。アプリはこれを使って受信したシールドされたトランザクションを検出し、残高を計算し、シールドされた取引を確認します。シードと支出鍵はKeystone内に残り、デバイスから外部に出る情報だけで資金を移動することはできません。このため、この組み合わせはシールドされたコールドストレージにあたります。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送信します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支払いを行うとき、コンパニオンがトランザクションを構築し、未署名のQRコードを表示します。Keystoneがそれをスキャンして解析し、確認用の詳細を画面に表示します。内容を確認すると署名し、署名済みの結果をQRコードでアプリに返してブロードキャストします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneでの支払いの流れ：未署名QRコードをデバイスに送り、署名済みQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodの場合、Keystoneの移行ガイドでは、Keystone 3 Proにファームウェア3.0.2以降を適用するよう求めています。これはCypherpunkファームウェアです。一度切り替えると、Multi-CoinまたはBitcoin-Onlyファームウェアには戻せません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されます。ガイドでは、コンパニオンとしてZodl 3.9.0以降、Vizor 0.0.39以降、Noirを挙げており、Orchardの資金に有効期限はなく、移行期限もないと説明しています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)をご覧ください。

## Hito

Hitoも同様の方式を採用していますが、独自のAndroidウォレットが付属します。ハードウェアアカウントをセットアップすると、アプリはUFVK、統合アドレス、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントの識別だけに使われ、支出権限はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoのセットアップ：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開した開発マイルストーンによると、未署名のPCZTを作成してエクスポートし、オフラインで署名して、署名済みのPCZTをインポートする手順は動作しています。Bluetooth転送と、署名済みPCZTのBBQr QRエクスポートにも対応しています。このページの最終確認時点では、安定版ファームウェアと広範なリリースはまだ開発中でした。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoの署名フロー：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みのPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwoodが署名者にもたらした変更

Ironwood（NU6.3）は2026年7月28日、ブロック3,428,143で有効化されました。Orchardプロトコルから構築された新しいシールドプールで、独自のコミットメントツリー、ヌリファイアセット、価値プールを備えています。Orchardは支出専用となり、新たにシールドされた資金はIronwoodに送られます。理由については[Ironwood](/zcash-tech/ironwood)をご覧ください。

ハードウェアウォレットにとって、これは次のことを意味します。

- **ビューイングキーは引き続き使えます。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信者とその受信ビューイングキーを1つのプールではなくOrchardプロトコルに対応付けています。そのため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。新しいプールに対応するため、ウォレットとデバイスの更新は引き続き必要でした。
- **PCZTの新バージョン。** 元のページによると、IronwoodではPCZT v2が追加され、Ironwoodバンドル、バージョン6のトランザクション、新しいsighashに対応しました。このsighashではOrchardとIronwoodのアンカーが除外されるため、デバイスはコンパニオンが提示する承認内容を信頼せず、自らsighashを再計算する必要があります。隔離の仕組みは変わらず、デバイスが返すのは支払いを承認する署名だけです。
- **移行には多くの署名が必要です。** プール間を移動する金額は公開されるため、ウォレットは移行を複数のトランザクションに分け、時間をかけて実行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要です。Keystoneのガイドでは、残高を標準的な金額に分割してブロードキャストを時間差で行うZodlの「プライバシーを保った移行」オプションを紹介し、残高全額を1つのトランザクションで移行すると全額が明らかになると説明しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットの対応がSaplingからOrchardを経てIronwoodへと進んだ経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットで資金を使えますか？">

いいえ。コンパニオンウォレットが保持するのは、取引を確認できても支払いを承認する署名を生成できないビューイングキーです。署名できるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットは残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象のプールにおけるシールドされた取引をすべて確認できます。送金も含まれます。コールド署名は資金を保護しますが、コンパニオンアプリからプライバシーを守るものではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染したらどうなりますか？">

攻撃者は操作を監視したり、未署名のトランザクションを改変したりする可能性があります。保護の要となるのはデバイスの画面です。デバイスは独自に検証して署名するため、金額と受取人を画面で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットだけですべて処理できないのはなぜですか？">

シールドされた証明の生成には、署名デバイスが持つ以上のメモリと計算能力が必要です。証明の生成には秘密の権限が不要なため、コンパニオンが処理し、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更に対応する必要はありますか？">

旧Zondax「Zcash Shielded」アプリを使っていた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移動するよう案内しました。Ledger Wallet Desktopが対応するのはIronwoodのZECのみです。SaplingまたはOrchardの資金を移動する前に、Ledgerのサポートページを確認してください。

</FaqItem>

## 参考資料

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashへの道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレット助成金の申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - 採用の進展によってハードウェアウォレット対応が変わったプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcashウォレット同期](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを検出する方法
