# シールドされたコールド署名

> **重要な考え方：** コンパニオンウォレットは、シールドされたトランザクションの作成と監視に必要な情報を確認できます。支出を承認する権限を持つのはハードウェアウォレットだけです。この分離が、シールドされたコールド署名の要点です。

## 要約

- コールド署名では、支出鍵をハードウェアウォレットに保持し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンウォレットはビューイングキー（Viewing key）（UFVK）を保持します。シールドされたアクティビティを確認し、トランザクションを準備できますが、支出には署名できません。
- トランザクションは、PCZT（部分作成Zcashトランザクション）として2つの間を移動します。デバイスが内容を確認して署名し、署名済みのものを返します。
- 現在、シールドされたコールド署名はLedger、Keystone、Hitoで機能し、3つともIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンとの接続 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードおよびBluetooth | 開発中 |

## 作業を分担する理由

シールドされたトランザクションは公開型のトランザクションよりも処理が重くなります。ノート、ヌリファイア、ゼロ知識証明、署名を含むためです。ハードウェアウォレットはメモリと計算能力が限られているため、すべての処理を担うべきではありません。コールド署名では、信頼が必要な対象に応じて作業を分担します。

| ステップ | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明生成 | ゼロ知識証明（Halo 2：OrchardとIronwood用、Groth16：Sapling用）を生成します | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

証明生成と署名は別の処理です。証明は、トランザクションがプロトコルのルールに従っていることを示します。署名は、所有者がこの特定の送金を承認したことを示します。証明生成は計算負荷が高く、秘密の権限を必要としません。署名は低負荷で、支出鍵を必要とするため、デバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

各シールドプールは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝にあり、導出は一方向にしか進みません。ビューイングキーを支出鍵に戻すことはできません。

- **支出鍵（Spending key）。** 支出を承認します。コールド署名ではハードウェアウォレット内に保持され、外部にエクスポートされることはありません。
- **フルビューイングキー（FVK）。統合Full Viewing Key（UFVK）として共有されます。** 支出鍵から導出されます。ソフトウェアがウォレットのシールドされたアクティビティを検出して復号し、送金を含むアクティビティを確認し、残高を計算できるようにします。支出を承認することはできません。
- **多様化されたアドレス。** 多数の関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを増やしてもスキャン処理の負荷は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から支出を承認する鍵とフルビューイングキーが分岐します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashでは、プロトコルのレベルで2つがすでに分離されているため、ハードウェアウォレットのメーカーは独自の仕組みを考案せず、既存の構造を活用できます。

> **プライバシーに関する注意。** UFVKを保持するコンパニオンウォレットは、資金を盗むことはできませんが、シールドされたアクティビティをすべて確認できます。これは「公開情報」だけでなく、閲覧権限を持つということです。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支出を承認できる鍵がハードウェアウォレットの外に出ないことです。コンパニオンウォレットを実行するコンピューターやスマートフォンが侵害されると、攻撃者に操作を監視されたり、署名前のトランザクションを改変されたりする可能性があります。しかし、デバイスから支出鍵を取り出すことはできません。そのため、デバイスはコンパニオンから送られてきた内容にそのまま署名するのではなく、署名しようとしている内容を画面に表示し、自ら検証する必要があります。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTは部分作成Zcashトランザクションを表します。トランザクションを構築する参加者間で受け渡すための標準コンテナです。高性能なコンピューターがトランザクションを組み立てて証明を生成し、処理能力に制約のあるデバイスは確認と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールのフラグなどのグローバルデータを含むPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定する入力と出力を追加します |
| 3 | 入出力の確定者 | 入力と出力が揃ったことを宣言し、バインディング署名データを計算し、必要に応じてダミーの支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleの証人など、後続の役割に必要なコンテキストを追加します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 異なるデバイスが同じトランザクションを処理する場合、PCZTを結合します |
| 7 | 支出の確定者と抽出者 | 必要なものがすべて揃っていることを確認し、中間データを除去して、ブロードキャスト可能な最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名することはできません。メモリやファームウェアサイズの厳しい制限内で、金額や受取人のアドレスなど、署名する内容が承認しようとしているものと一致することを確認するためのデータが必要です。証明生成を委任すると、証明生成者はノートの価値、受取人、コミットメントを確認できますが、支出権限を得ることはありません。

2つの提案が、異なる側面から同じ制約に取り組んでいます。1つはオープンソースのハードウェアウォレット向け、定時間の証明生成パイプラインに関する研究助成金（[助成金 #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）です。もう1つは提案中の[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)で、エアギャップを越えてPCZTを渡すオープンソースのエアギャップ署名デバイスです。どちらも提案段階で、まだ製品化されていません。

2026年6月に提案された、共通のPCZT相互運用性テストスイートへの助成金はZcash Community Grantsから採択されなかったため、現在、実装間で共通のテストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、鍵の素材をホストから隔離するセキュアエレメントがあります。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティの開発者であるZondaxが開発し、Zkoolなどのコンパニオンウォレットとともに使われていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況はLedgerのサポートページで確認してください。

**ネイティブ対応：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashに直接対応しており、送金の承認はすべてLedgerデバイス上で行われます。Ironwood内に保有するZECのみが対象です。OrchardまたはSaplingの資金を表示したり管理したりすることはできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間の送金、シールド、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリにはまだ対応していません。

**デバイスから出る情報。** Ledger Zcashアプリは、UFVKまたはOrchardFVKのいずれかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは、同期と残高の追跡のためにUFVKを保存します。デバイスが支出承認の署名を生成し、ホストが受け取るのはその署名だけです。証明生成、バインディング署名、最終的な組み立てはホストが行います。

**アカウントの互換性。** 旧アプリでは、シールドされたアカウントに異なる導出方式が使われていたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。旧アプリの提供終了は、旧アプリを使っていた人にとって重要です。

**Zkool。** Zkoolは、更新が停止したYwalletの後継であり、Ledgerデバイスとの通信にはZondaxアプリを使っていました。確認できた資料には、旧アプリの提供終了後にZkoolがLedgerデバイスとどのように接続するかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取る情報とデバイス内に残る情報" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型のハードウェアウォレットです。署名時にケーブルや無線接続を使わず、QRコードだけでコンパニオンとデータをやり取りします。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリに転送されます。アプリはその情報を使って、受信したシールド済みトランザクションを見つけ、残高を計算し、シールドされたアクティビティを読み取ります。シードと支出鍵はKeystone内に残り、デバイスから出る情報だけで資金を動かすことはできません。そのため、この組み合わせはシールドされたコールドストレージとして機能します。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送信します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出するときは、コンパニオンがトランザクションを構築し、署名前のQRコードを表示します。Keystoneがそれをスキャンして解析し、確認用の詳細を画面に表示します。内容を確認すると署名し、署名済みの結果をQRコードでアプリに返し、アプリがブロードキャストします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneでの支出フロー：署名前のQRコードをデバイスに送り、署名済みのQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodについては、Keystoneの移行ガイドによると、Keystone 3 Proではファームウェア3.0.2以降が必要で、これはCypherpunkファームウェアです。一度切り替えると、マルチコインまたはビットコイン専用ファームウェアには戻せません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されました。ガイドでは、Zodl 3.9.0以降、Vizor 0.0.39以降、Noirがコンパニオンとして挙げられており、Orchardの資金に期限はなく、移行期限もないと説明されています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)をご覧ください。

## Hito

Hitoも同様の方式を採用していますが、独自のAndroidウォレットが付属しています。ハードウェアアカウントの初期設定時に、アプリはUFVK、統合アドレス、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはどのアカウントかを識別するだけで、支出する能力はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの初期設定：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開した開発マイルストーンによると、署名前のPCZTを作成してエクスポートし、オフラインで署名して、署名済みのPCZTをインポートするワークフローは稼働しています。Bluetoothによる転送と、署名済みPCZTのBBQr QRエクスポートにも対応しています。このページの最終確認時点では、安定版ファームウェアと、より広範なリリースに向けた作業が続いていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoの署名フロー：アプリがPCZTを作成し、Hitoがオフラインで署名し、アプリが署名済みのPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 署名者にとってIronwoodがもたらした変化

Ironwood（NU6.3）は、2026年7月28日にブロック3,428,143で有効になりました。Orchardプロトコルを基にした新しいシールドプールで、独自のコミットメントツリー、ヌリファイアのセット、価値プールを持ちます。Orchardは支出専用となったため、新たにシールドする資金はIronwoodに送られます。理由については[Ironwood](/zcash-tech/ironwood)をご覧ください。

ハードウェアウォレットにとって、これは次のことを意味します。

- **ビューイングキーは引き続き使えます。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信者とその受信ビューイングキーを特定のプールではなくOrchardプロトコルにひも付けるため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。ウォレットとデバイスは、新しいプールに対応するため更新が必要でした。
- **新しいPCZTバージョン。** 元のページによると、Ironwoodでは、別個のIronwoodバンドル、バージョン6のトランザクション、新しいシグハッシュを含むPCZT v2が追加されました。このシグハッシュでは、OrchardとIronwoodのアンカーが除外されるため、デバイスはコンパニオンが承認対象だと示す内容を信頼せず、自らシグハッシュを再計算する必要があります。隔離の仕組みは変わらず、デバイスが返すのは引き続き支出承認の署名だけです。
- **移行には多くの署名が必要です。** プール間を移動する金額は公開されるため、ウォレットは移行を複数のトランザクションに分け、時間をかけて実行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要です。Keystoneのガイドでは、Zodlの「プライバシーを保って移行」オプションについて、残高を標準額に分割してブロードキャストのタイミングをずらすと説明されています。また、全残高を1つのトランザクションで移行すると、金額全体が明らかになるとも記載されています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットの対応がSaplingからOrchardを経てIronwoodへ進んだ経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットで資金を使えますか？">

いいえ。コンパニオンウォレットが保持するのはビューイングキーで、アクティビティを確認できますが、支出承認の署名は作成できません。それができるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットで残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象のプールにおけるシールドされたアクティビティをすべて確認でき、送金も含まれます。コールド署名が保護するのは資金であり、コンパニオンアプリに対するプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染したらどうなりますか？">

攻撃者は操作を監視したり、署名前のトランザクションを改変したりする可能性があります。保護の要となるのはデバイスの画面です。デバイスは独自に検証して署名するため、金額と受取人を画面上で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットだけですべてを処理できないのはなぜですか？">

シールドされた証明には、署名デバイスが持つ以上のメモリと計算能力が必要です。証明生成には秘密の権限が必要ないためコンパニオンが行い、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更にあたり、何かする必要がありますか？">

旧Zondax「Zcash Shielded」アプリを使っていた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet Desktopが対応しているのはIronwoodのZECのみです。SaplingまたはOrchardの資金を移す前に、Ledgerのサポートページをご確認ください。

</FaqItem>

## リソース

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashへの道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレットの助成金申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできることとできないこと
- [Ironwood](/zcash-tech/ironwood) - 採用の拡大がハードウェアウォレットの対応に影響したプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcashウォレットの同期](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける仕組み
