# シールドされたコールド署名

> **要点:** コンパニオンウォレットは、シールドされたトランザクションの構築と監視に必要な情報を参照します。支出を承認する権限を持つのはハードウェアウォレットだけです。この分離こそが、シールドされたコールド署名の目的です。

## 要約

- コールド署名では、支出鍵をハードウェアウォレットに保管し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンウォレットはビューイングキー（viewing key）（UFVK）を保持します。シールドされたアクティビティを確認してトランザクションを準備できますが、支出には署名できません。
- トランザクションはPCZT（部分作成済みZcashトランザクション）の形式で2つのウォレット間を移動します。デバイスが内容を確認して署名し、署名済みデータを返します。
- 現在、シールドされたコールド署名はLedger、Keystone、Hitoで利用でき、3つともIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンとの接続 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ接続） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードとBluetooth | 開発中 |

## 作業を分ける理由

シールドされたトランザクションは公開型のトランザクションより処理が重くなります。ノート、ヌリファイア、ゼロ知識証明、署名が必要です。ハードウェアウォレットはメモリと計算能力が限られているため、すべての処理を担うべきではありません。コールド署名では、信頼が必要な作業を次のように分担します。

| 手順 | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明生成 | ゼロ知識証明（Halo 2ではOrchardとIronwood、SaplingではGroth16）を生成します | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

証明生成と署名は別の処理です。証明はトランザクションがプロトコルのルールに従っていることを示します。署名は、所有者が特定の送金を承認したことを示します。証明生成は計算コストが高く、秘密の権限を必要としません。署名は低コストですが支出鍵が必要なため、デバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

シールドされた各プールでは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧権限は別々の枝にあり、導出は一方向です。ビューイングキーから支出鍵を復元することはできません。

- **支出鍵。** 支出を承認します。コールド署名ではハードウェアウォレット内に保管され、外部に出ることはありません。
- **フルビューイングキー（FVK）、Unified Full Viewing Key（UFVK）として共有されます。** 支出鍵から導出されます。ソフトウェアはこれを使って、送金を含むウォレットのシールドされたアクティビティを検出して復号し、残高を計算できます。支出を承認することはできません。
- **多様化アドレス。** 多くの関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを増やしてもスキャンの負荷は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から支出を承認する鍵とフルビューイングキーが分岐します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashではプロトコルレベルですでに2つが分離されているため、ハードウェアウォレットのメーカーは独自の仕組みを考案せず、既存の構造を利用できます。

> **プライバシーに関する注意点。** UFVKを保持するコンパニオンウォレットは資金を盗めませんが、シールドされたアクティビティをすべて見ることができます。これは単なる「公開情報」ではなく、閲覧権限です。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の分離

鍵の分離とは、支出を承認できる鍵をハードウェアウォレットの外に出さないことです。コンパニオンウォレットを実行しているコンピューターやスマートフォンが侵害された場合、攻撃者はあなたの操作を監視したり、署名前のトランザクションを改ざんしたりできる可能性がありますが、デバイスから支出鍵を取り出すことはできません。そのためデバイスは、コンパニオンから送られた内容をそのまま署名するのではなく、署名する内容を画面に表示し、自ら検証する必要があります。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の分離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTは、部分作成済みZcashトランザクションを表します。これは、トランザクションを構築する参加者間で受け渡すための標準コンテナです。高性能なコンピューターでトランザクションを組み立てて証明を生成し、処理能力が限られたデバイスでは確認と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールフラグなどの全体データを含むPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定する入力と出力を追加します |
| 3 | 入出力の確定者 | 入力と出力の完了を宣言し、バインディング署名データを計算し、必要に応じてダミーの支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleのウィットネスなど、後続の役割に必要なコンテキストを追加します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTのバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 異なるデバイスが同じトランザクションに取り組む場合、PCZTを結合します |
| 7 | 支出の確定者と抽出者 | 必要なものがすべて揃っていることを確認し、中間データを取り除いて、ブロードキャストできる最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名することはできません。署名する内容が承認しようとしている内容と一致していることを確認するため、金額や送信先アドレスなどの十分なデータが必要です。同時に、メモリとファームウェアのサイズには厳しい制限があります。証明生成を委任すると、証明生成者はノートの金額、送信先、コミットメントを確認できますが、支出権限を得ることはありません。

2つの提案は、異なる方向から同じ制約に取り組んでいます。オープンソースのハードウェアウォレット向け定時間証明生成パイプラインに関する研究助成金（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）と、提案中の[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)です。後者は、エアギャップを介してPCZTを受け渡すオープンソースのエアギャップ署名デバイスです。どちらも提案段階であり、製品として提供されてはいません。

2026年6月に提案された、共通のPCZT相互運用性テストスイートはZcash Community Grantsから助成を受けられなかったため、現在、実装をまたいで利用できる共通テストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、ホストから鍵素材を隔離するセキュアエレメントが搭載されています。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティの開発者であるZondaxが開発し、Zkoolなどのコンパニオンウォレットと一緒に使われていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況はLedgerのサポートページで確認してください。

**ネイティブ対応: Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashを直接サポートし、すべての送金はLedgerデバイス上で承認されます。Ironwoodのみで保有されているZECに対応しています。OrchardまたはSaplingの資金は表示も管理もできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間送金、シールド、シールド解除、メモに対応しています。シールドされたZECは、まだLedgerのモバイルアプリでは利用できません。

**デバイスの外に出るもの。** Ledger Zcashアプリは、UFVKまたはOrchard FVKのいずれかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは同期と残高の追跡のためにUFVKを保存します。デバイスは支出を承認する署名を生成し、ホストが受け取るのはその署名だけです。証明生成、バインディング署名、最終的な組み立てはホストが処理します。

**アカウントの互換性。** 旧アプリはシールドされたアカウントに別の導出方式を使っていたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。このため、旧アプリを使っていた人にとって提供終了が重要です。

**Zkool。** Zkoolは、更新が停止したYwalletの後継です。Ledgerデバイスとの通信にはZondaxアプリが使われていました。確認できた情報源には、旧アプリの提供終了後にZkoolがLedgerデバイスへどう接続するかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取るものとデバイスに残るもの" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型ハードウェアウォレットです。署名中にコンパニオンとデータをやり取りする方法はQRコードのみで、ケーブルや無線接続は使いません。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリに転送されます。アプリはこの鍵で、受信したシールドされたトランザクションを検出し、残高を計算して、シールドされたアクティビティを読み取ります。シードと支出鍵はKeystone内に保管され、デバイスから出る情報だけで資金を移動することはできません。そのため、この組み合わせはシールドされたコールドストレージとして機能します。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出する場合は、コンパニオンがトランザクションを構築し、未署名のQRコードを表示します。Keystoneがそれをスキャンして解析し、確認用に詳細を画面に表示してから署名します。署名済みデータはQRコードとしてアプリに返され、アプリがブロードキャストします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneの支出フロー：未署名のQRコードをデバイスに送り、署名済みQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodでは、Keystoneの移行ガイドに従い、Keystone 3 Proにファームウェア3.0.2以降をインストールする必要があります。これはCypherpunkファームウェアです。移行後はMulti-CoinまたはBitcoin-Onlyファームウェアに戻せません。ファームウェア3.0.2では、ZcashのバッチPCZT署名が追加されます。ガイドでは、コンパニオンとしてZodl 3.9.0以降、Vizor 0.0.39以降、Noirが挙げられています。また、Orchardの資金に有効期限はなく、移行期限もないと説明しています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)をご覧ください。

## Hito

Hitoも同様の方式ですが、独自のAndroidウォレットが付属します。ハードウェアアカウントの初期設定時に、アプリはUFVK、Unified Address、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントを識別するためだけのもので、支出権限はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの初期設定：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開している開発マイルストーンによると、未署名のPCZTの作成、エクスポート、オフラインでの署名、署名済みPCZTのインポートというワークフローは稼働しています。Bluetoothで転送し、署名済みPCZTをBBQr QRでエクスポートできます。このページの最終確認時点では、安定版ファームウェアとより広範なリリースの準備が進められていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoの署名フロー：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## 署名者にとってIronwoodで変わったこと

Ironwood（NU6.3）は2026年7月28日、ブロック3,428,143で有効化されました。Orchardプロトコルを基にした新しいシールドプールで、独自のコミットメントツリー、ヌリファイアセット、バリュープールを備えています。Orchardは支出専用となり、新たにシールドされた資金はIronwoodに送られます。理由については[Ironwood](/zcash-tech/ironwood)をご覧ください。

ハードウェアウォレットにとっては、次のような意味があります。

- **ビューイングキーは引き続き使えます。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信先とそのインカミングビューイングキーを単一のプールではなくOrchardプロトコルに関連付けます。そのため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。ウォレットとデバイスは新しいプールに対応するため、引き続き更新が必要でした。
- **新しいPCZTバージョン。** 元のページによると、IronwoodはPCZT v2を追加し、独立したIronwoodバンドル、バージョン6のトランザクション、新しいsighashに対応しました。このsighashではOrchardとIronwoodのアンカーが除外されるため、デバイスはコンパニオンが承認対象として伝える内容を信頼せず、自身でsighashを再計算する必要があります。分離の仕組みは変わりません。デバイスが返すのは、引き続き支出を承認する署名だけです。
- **移行には多数の署名が必要です。** プール間を移動する金額は公開されるため、ウォレットは移行を複数のトランザクションに分け、時間をかけて実行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要です。Keystoneのガイドでは、残高を標準額に分割してブロードキャストの時期をずらす、Zodlの「プライバシーを保って移行」オプションを説明しています。また、残高全額を1つのトランザクションで移行すると、全額が明らかになると記載しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットの対応がSaplingからOrchardを経てIronwoodへ進んだ経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットは私の資金を使えますか？">

いいえ。コンパニオンウォレットが保持するのはビューイングキーで、アクティビティを確認できますが、支出を承認する署名は生成できません。それができるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットは残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象プールのシールドされたアクティビティをすべて確認できます。送金も含まれます。コールド署名が保護するのは資金であり、コンパニオンアプリに対するプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染したらどうなりますか？">

攻撃者はあなたの操作を監視したり、未署名のトランザクションを改ざんしたりする可能性があります。保護の要はデバイスの画面です。デバイスは自ら内容を検証して署名するため、金額と送信先を画面で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットですべての処理をできないのはなぜですか？">

シールド証明には、署名デバイスが持つ以上のメモリと計算能力が必要です。証明生成には秘密の権限が必要ないため、コンパニオンが行い、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更に対応する必要はありますか？">

旧Zondax「Zcash Shielded」アプリを使っていた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet Desktopが対応しているのはIronwoodのZECのみです。SaplingやOrchardの資金を移す前に、Ledgerのサポートページを確認してください。

</FaqItem>

## リソース

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashの今後の道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレット助成金の申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - 普及によってハードウェアウォレットの対応が変わったプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcash Walletの同期](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける方法
