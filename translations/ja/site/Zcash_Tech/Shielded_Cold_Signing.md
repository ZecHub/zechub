# シールドされたコールド署名

> **重要な考え方:** コンパニオンウォレットは、シールドされたトランザクションの構築と監視に必要な情報を扱います。支出を承認する権限を持つのは、ハードウェアウォレットだけです。この分離が、シールドされたコールド署名の要点です。

## 要約

- コールド署名では、支出鍵をハードウェアウォレットに保持し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンウォレットはビューイングキー（viewing key）（UFVK）を保持します。シールドされたアクティビティを確認してトランザクションを準備できますが、支出には署名できません。
- トランザクションは、PCZT（Zcashトランザクション）として2つの間を行き来します。デバイスが内容を確認して署名し、署名済みデータを返します。
- 現在、シールドされたコールド署名はLedger、Keystone、Hitoで利用でき、3つともIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンとの接続 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ接続） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードとBluetooth | 開発中 |

## 作業を分担する理由

シールドされたトランザクションは公開型のトランザクションより処理が重くなります。ノート、ヌリファイア、ゼロ知識証明、署名が関わります。ハードウェアウォレットはメモリと計算能力が限られているため、すべてを処理すべきではありません。コールド署名では、信頼が必要な作業に応じて処理を分担します。

| 手順 | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明生成 | ゼロ知識証明（OrchardおよびIronwood用のHalo 2、Sapling用のGroth16）を生成します | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

証明生成と署名は別の処理です。証明は、トランザクションがプロトコルのルールに従っていることを示します。署名は、所有者が特定の送金を承認していることを示します。証明生成は計算負荷が高く、秘密の権限を必要としません。署名は負荷が低く、支出鍵が必要です。そのため、デバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

シールドされた各プールでは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝であり、導出は一方向です。ビューイングキーを支出鍵に戻すことはできません。

- **支出鍵（Spending key）。** 支出を承認します。コールド署名ではハードウェアウォレットの内部に保持し、決して外部に出しません。
- **フルビューイングキー（FVK）（Full viewing key）、統合Full Viewing Key（UFVK）として共有されます。** 支出鍵から導出されます。ソフトウェアがウォレットのシールドされたアクティビティ（送金を含む）を検出・復号し、残高を計算できるようにします。支出は承認できません。
- **多様化アドレス。** 多数の関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを増やしてもスキャン処理は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から支出を承認する鍵とフルビューイングキーが派生します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashではプロトコルのレベルですでに2つが分離されているため、ハードウェアウォレットのメーカーは独自の仕組みを考案せず、既存の構造を利用できます。

> **プライバシーに関する注意:** UFVKを保持するコンパニオンウォレットは資金を盗めませんが、シールドされたアクティビティをすべて確認できます。これは単なる「公開情報」ではなく、閲覧権限を持つということです。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支出を承認できる鍵をハードウェアウォレットの外に出さないことです。コンパニオンウォレットを実行しているコンピューターやスマートフォンが侵害されると、攻撃者が操作を監視したり、署名前のトランザクションを改ざんしたりする可能性があります。しかし、デバイスから支出鍵を取り出すことはできません。そのため、デバイスは署名しようとしている内容を表示し、自ら検証する必要があります。コンパニオンから送られた内容を無条件に署名してはいけません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTはPartially Created Zcash Transactionを表します。これは、トランザクションを構築する参加者間でデータをやり取りする標準コンテナです。高性能なコンピューターがトランザクションを組み立てて証明を生成し、機能が限られたデバイスは検証と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールフラグなどのグローバルデータを含むPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定されている入力と出力を追加します |
| 3 | 入出力確定者 | 入力と出力がそろったことを宣言し、バインディング署名データを計算し、必要に応じてダミー支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleのウィットネスなど、後続の役割に必要なコンテキストを追加します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTのバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 複数のデバイスが同じトランザクションで作業する場合に、PCZTを結合します |
| 7 | 支出確定者と抽出者 | 必要なデータがすべてそろっていることを確認し、中間データを取り除いて、ブロードキャストできる最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名することはできません。メモリやファームウェアサイズに厳しい制限がある中で、署名対象が承認しようとしている内容と一致することを確認するため、金額や受取人のアドレスなど十分なデータが必要です。証明生成を委任すると、証明生成者はノートの金額、受取人、コミットメントを確認できますが、支出権限を得ることはありません。

2つの提案が異なる方法で同じ制約に取り組んでいます。1つは、オープンソースのハードウェアウォレット向けに定時間証明生成パイプラインを開発する研究助成金（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）です。もう1つは、エアギャップを越えてPCZTを渡すオープンソースのエアギャップ署名デバイス、提案中の[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)です。どちらも提案段階で、製品として提供されてはいません。

2026年6月に提案された、PCZTの相互運用性テストスイートの共同開発はZcash Community Grantsから助成を受けられなかったため、現在、実装間で共通のテストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、ホストから鍵素材を隔離するセキュアエレメントが搭載されています。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティのデベロッパーであるZondaxが開発し、Zkoolなどのコンパニオンウォレットと併用されていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況についてはLedgerのサポートページを確認してください。

**ネイティブ対応：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashに直接対応し、すべての送金をLedgerデバイスで承認します。対象はIronwood内にあるZECのみです。OrchardまたはSaplingの資金は表示も管理もできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間の送金、シールド、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリにはまだ対応していません。

**デバイスから出る情報。** Ledger Zcashアプリは、UFVKまたはOrchardFVKのどちらかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは同期と残高追跡のためにUFVKを保存します。デバイスは支出を承認する署名を生成し、ホストが受け取るのはその署名だけです。証明生成、バインディング署名、最終的な組み立てはホストが処理します。

**アカウントの互換性。** 旧アプリはシールドされたアカウントに異なる導出方式を使っていたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。旧アプリの提供終了が、利用者にとって重要なのはこのためです。

**Zkool。** Zkoolは更新が終了したYwalletの後継で、Ledgerデバイスとの接続にはZondaxアプリを使っていました。参照できた情報源には、旧アプリの提供終了後にZkoolがLedgerデバイスへどう接続するかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取る情報とデバイスに保持される情報" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型のハードウェアウォレットです。署名中、ケーブルや無線接続は使わず、QRコードだけでコンパニオンとデータをやり取りします。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリへ転送されます。アプリはUFVKを使って受信したシールドされたトランザクションを探し、残高を計算し、シールドされたアクティビティを読み取ります。シードと支出鍵はKeystone内に保持され、デバイスから出る情報だけで資金を動かすことはできません。そのため、この組み合わせはシールドされたコールドストレージにあたります。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはQRコードでビューイングキーをコンパニオンアプリに送信します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出する場合、コンパニオンがトランザクションを構築し、未署名のQRコードを表示します。Keystoneがそれを読み取り、解析して、確認できるよう詳細を画面に表示します。署名後、アプリがブロードキャストできるよう、署名済みのデータをQRコードで返します。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneの支出フロー：未署名のQRコードをデバイスに送り、署名済みQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodについて、Keystoneの移行ガイドではCypherpunkファームウェアであるKeystone 3 Proに、ファームウェア3.0.2以降が必要とされています。一度切り替えると、Multi-CoinまたはBitcoin-Onlyファームウェアには戻せません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されます。ガイドではコンパニオンとしてZodl 3.9.0以降、Vizor 0.0.39以降、Noirを挙げており、Orchardの資金に有効期限はなく、移行期限もないと説明しています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)をご覧ください。

## Hito

Hitoも同様のモデルを採用していますが、独自のAndroidウォレットが付属しています。ハードウェアアカウントを設定すると、アプリはUFVK、統合アドレス、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントを識別するためだけのもので、支出機能はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの初期設定：Androidアプリがビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公表した開発マイルストーンによると、未署名のPCZTを作成してエクスポートし、オフラインで署名してから、署名済みのPCZTをインポートするワークフローは動作しています。Bluetoothによる転送と、署名済みPCZTのBBQr QRエクスポートにも対応しています。このページの最終確認時点では、安定版ファームウェアと広範なリリースに向けた作業が続いていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoの署名フロー：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 署名者にとってIronwoodが変えたこと

Ironwood（NU6.3）は、2026年7月28日、ブロック3,428,143で有効化されました。Orchardプロトコルを基盤とする新しいシールドされたプールで、独自のコミットメントツリー、ヌリファイアセット、価値プールを持ちます。Orchardは支出専用となり、新しいシールドされた資金はIronwoodに送られます。その理由については[Ironwood](/zcash-tech/ironwood)をご覧ください。

ハードウェアウォレットでは、次のようになります。

- **ビューイングキーは引き続き機能します。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信者とそのインカミングビューイングキーを単一のプールではなくOrchardプロトコルに紐付けているため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。ウォレットとデバイスは、新しいプールに対応するための更新が必要でした。
- **新しいPCZTのバージョン。** 元のページによると、Ironwoodは、独立したIronwoodバンドル、バージョン6のトランザクション、新しいsighashを備えたPCZT v2を追加しました。このsighashではOrchardとIronwoodのアンカーが除外されるため、コンパニオンが承認対象だと伝える内容を信頼せず、デバイス自身がsighashを再計算する必要があります。隔離モデルに変更はありません。デバイスが返すのは、引き続き支出を承認する署名だけです。
- **移行には多数の署名が必要です。** プール間で移動する金額は公開されるため、ウォレットは時間をかけて複数のトランザクションに分けて移行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要になります。Keystoneのガイドでは、残高を標準的な金額に分割してブロードキャストの時期をずらすZodlの「プライバシーを保って移行」オプションを紹介し、1回のトランザクションで残高全額を移行すると全額が明らかになると説明しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットの対応がSaplingからOrchardを経てIronwoodへ移った経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットは私の資金を使えますか？">

いいえ。コンパニオンウォレットが保持するビューイングキーではアクティビティを確認できますが、支出を承認する署名は生成できません。それができるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットは残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象プールのシールドされたアクティビティをすべて確認でき、送金も含まれます。コールド署名が保護するのは資金であり、コンパニオンアプリからのプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染したらどうなりますか？">

攻撃者が操作を監視したり、未署名のトランザクションを改ざんしたりする可能性があります。保護の要となるのはデバイスの画面です。デバイスが独自に検証して署名するため、金額と受取人を画面で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットはなぜすべての処理を行えないのですか？">

シールドされた証明の生成には、署名デバイスが持つ以上のメモリと計算能力が必要です。証明生成に秘密の権限は必要ないため、コンパニオンが処理し、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更に対応する必要がありますか？">

旧Zondax「Zcash Shielded」アプリを使っていた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet Desktopが対応しているのはIronwood ZECのみです。SaplingまたはOrchardの資金を移す前に、Ledgerのサポートページを確認してください。

</FaqItem>

## 参考資料

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashの今後に向けた道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレット助成金の申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - ハードウェアウォレットの対応を変えたプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcashウォレット同期](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける仕組み
