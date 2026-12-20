# シールドされたオフライン署名

> **重要な考え方：** コンパニオンウォレットは、シールドされたトランザクションの構築と監視に必要な情報を扱います。支出を承認する権限を持つのはハードウェアウォレットだけです。この分離が、シールドされたオフライン署名の要点です。

## 要約

- オフライン署名では、支出鍵をハードウェアウォレットに保管し、それ以外の処理をオンラインのコンパニオンウォレットに任せます。
- コンパニオンはビューイングキー（Viewing key）（UFVK）を保持します。シールドされたアクティビティを確認してトランザクションを準備できますが、支出に署名することはできません。
- トランザクションは、PCZT（一部作成済みZcashトランザクション）の形式で両者の間を移動します。デバイスが内容を確認して署名し、署名済みのものを返します。
- 現在、シールドされたオフライン署名はLedger、Keystone、Hitoで利用でき、3つすべてがIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンへの接続方法 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ接続） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードとBluetooth | 開発中 |

## 処理を分ける理由

シールドされたトランザクションは、公開型のものより複雑です。ノート、ヌリファイア、ゼロ知識証明、署名が関わります。ハードウェアウォレットのメモリと計算能力は限られているため、すべての処理を担わせるべきではありません。オフライン署名では、信頼が必要な処理に応じて作業を分担します。

| ステップ | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| 証明生成 | ゼロ知識証明（Halo 2をOrchardとIronwoodに使用、SaplingにはGroth16）を生成します | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

証明生成と署名は別の処理です。証明は、トランザクションがプロトコルのルールに従っていることを示します。署名は、所有者がこの特定の送金を承認したことを示します。証明生成には大きな計算コストがかかりますが、秘密の権限は必要ありません。署名は低コストですが支出鍵が必要なので、デバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

シールドされた各プールでは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝にあり、導出の方向は一方通行です。ビューイングキーを支出鍵に戻すことはできません。

- **支出鍵。** 支出を承認します。オフライン署名ではハードウェアウォレット内に保持され、外部に出ることはありません。
- **完全ビューイングキー（FVK）。統合Full Viewing Key（UFVK）として共有します。** 支出鍵から導出されます。ソフトウェアがウォレットのシールドされたアクティビティを検出・復号し、送金を含む履歴を確認して残高を計算できます。支出を承認することはできません。
- **多様化アドレス。** 多数の関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを増やしてもスキャンの作業量は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から、支出を承認する鍵と完全ビューイングキーが枝分かれします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashではプロトコルのレベルで両者がすでに分離されているため、ハードウェアウォレットのメーカーは独自の仕組みを考案せず、既存の構造を利用できます。

> **プライバシーに関する注意：** UFVKを持つコンパニオンウォレットは、資金を盗むことはできませんが、シールドされたアクティビティをすべて確認できます。これは単なる「公開情報」ではなく、閲覧権限です。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支出を承認できる鍵がハードウェアウォレットの外に出ないことを意味します。コンパニオンウォレットを実行するコンピューターやスマートフォンが侵害された場合、攻撃者は行動を監視したり、署名前のトランザクションを変更したりできる可能性があります。しかし、デバイスから支出鍵を取り出すことはできません。そのため、デバイスは署名しようとしている内容を画面に表示し、自ら検証する必要があります。コンパニオンから送られた内容をそのまま署名してはいけません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：引き渡し形式

PCZTは、一部作成済みZcashトランザクションを表します。トランザクションを構築する参加者間で受け渡す標準的なコンテナです。高性能なコンピューターでトランザクションを組み立てて証明を生成し、制約のあるデバイスでは検証と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスのブランチID、プールのフラグなど、全体データを含むPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定する入力と出力を追加します |
| 3 | 入出力の確定者 | 入力と出力が揃ったことを宣言し、バインディング署名のデータを計算して、必要な場合はダミー支出に署名します |
| 4 | 更新者 | 後続の役割で必要となるビューイングキー、アンカー、Merkleの証人などのコンテキストを追加します |
| 5 | 証明生成者と署名者 | 証明と署名を生成します。現在のPCZTのバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 異なるデバイスが同じトランザクションを処理した場合に、PCZTを結合します |
| 7 | 支出の確定者と抽出者 | 必要なものがすべて揃っていることを確認し、中間データを取り除いて、ブロードキャスト可能な最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名できるわけではありません。署名する内容が承認しようとしているものと一致することを確認するため、金額や受取人のアドレスなど、十分なデータが必要です。また、メモリとファームウェアのサイズにも厳しい制約があります。証明生成を委任すると、証明生成者はノートの金額、受取人、コミットメントを確認できますが、支出権限を得ることはありません。

同じ制約に異なる側面から取り組む2つの提案があります。オープンソースのハードウェアウォレット向けに、一定時間で動作する証明生成パイプラインを研究する助成金提案（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）と、エアギャップを越えてPCZTを渡すオープンソースのエアギャップ署名デバイス、[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)の提案です。どちらも提案段階で、製品としてリリースされていません。

2026年6月に提案された、PCZTの相互運用性を検証する共通テストスイートはZcash Community Grantsから助成を受けられなかったため、現在、実装間で共通のテストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、ホストから鍵の素材を隔離して保護するセキュアエレメントがあります。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashには2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティのZondaxが開発し、Zkoolなどのコンパニオンウォレットと併用されていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況はLedgerのサポートページで確認してください。

**ネイティブサポート：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashを直接サポートし、すべての送金をLedgerデバイスで承認できます。ZECのうち、Ironwoodに保持されているもののみが対象です。OrchardやSaplingの資金は表示も管理もできません。元のページによると、Ledger Wallet Desktop 4.21以降とZcashデバイスアプリ3.9.4以降が必要で、プライベート間送金、シールド、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリではまだ利用できません。

**デバイスの外に出るもの。** Ledger Zcashアプリは、UFVKまたはOrchardFVKのどちらかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは、同期と残高の追跡にUFVKを保存します。デバイスは支出を承認する署名を生成し、ホストが受け取るのはその署名だけです。証明生成、バインディング署名、最終的な組み立てはホストが行います。

**アカウントの互換性。** 旧アプリはシールドされたアカウントに異なる導出方式を使用していたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。旧アプリの提供終了は、これを利用していた人にとって重要です。

**Zkool。** Zkoolは、更新が停止したYwalletの後継で、Ledgerデバイスとの通信にはZondaxアプリを利用していました。参照できた情報源には、旧アプリの提供終了後にZkoolがLedgerデバイスとどう接続するかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取る情報とデバイス内に残る情報" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型のハードウェアウォレットです。署名中にコンパニオンとデータをやり取りする方法はQRコードだけで、ケーブルや無線接続は使いません。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリに転送されます。アプリはそのキーを使って、受信したシールドトランザクションを見つけ、残高を計算し、シールドされたアクティビティを読み取ります。シードと支出鍵はKeystone内に残り、デバイスの外に出る情報だけで資金を移動することはできません。そのため、この組み合わせはシールドされたコールドストレージとして機能します。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出するときは、コンパニオンがトランザクションを構築し、未署名のQRコードを表示します。Keystoneがそれをスキャンして解析し、画面に詳細を表示します。あなたが内容を確認すると、署名した結果をQRコードで返し、アプリがブロードキャストします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneの支出フロー：未署名のQRコードをデバイスに送り、署名済みのQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodについて、Keystoneの移行ガイドでは、Keystone 3 ProにCypherpunkファームウェア3.0.2以降が必要とされています。一度移行すると、マルチコイン版またはビットコイン専用版のファームウェアには戻せません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されています。ガイドでは、コンパニオンとしてZodl 3.9.0以降、Vizor 0.0.39以降、Noirが挙げられています。また、Orchardの資金に有効期限はなく、移行期限もないと説明されています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)を参照してください。

## Hito

Hitoも同様の方式を採用していますが、独自のAndroidウォレットが付属します。ハードウェアアカウントの設定時に、アプリはUFVK、統合アドレス、ZIP-32シードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントを識別するだけで、支出権限はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの設定：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開している開発マイルストーンによると、未署名のPCZTの作成、エクスポート、オフライン署名、署名済みPCZTの再インポートまでのワークフローが動作しています。Bluetoothによる転送と、署名済みPCZTのBBQr QRエクスポートにも対応しています。このページの最終確認時点では、安定版ファームウェアと広範なリリースに向けた作業が続いていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoの署名フロー：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwoodが署名者にもたらした変更

Ironwood（NU6.3）は2026年7月28日、ブロック3,428,143で有効化されました。Orchardプロトコルを基盤とする新しいシールドプールで、独自のコミットメントツリー、ヌリファイアセット、バリュープールを持ちます。Orchardは支出専用になったため、新しいシールド資金はIronwoodに送られます。理由については[Ironwood](/zcash-tech/ironwood)を参照してください。

ハードウェアウォレットにとって、これは次のことを意味します。

- **ビューイングキーは引き続き機能します。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信先とその受信用ビューイングキーの適用範囲を、1つのプールではなくOrchardプロトコルにしています。そのため、同じキーでOrchardとIronwoodの両方のノートを復号できます。ウォレットとデバイスは、新しいプールに対応するための更新が必要でした。
- **PCZTの新しいバージョン。** 元のページによると、IronwoodではPCZT v2に別個のIronwoodバンドル、バージョン6のトランザクション、新しいシグハッシュが追加されました。このシグハッシュではOrchardとIronwoodのアンカーが除外されるため、コンパニオンが承認対象だと伝える内容を信頼せず、デバイス自身がシグハッシュを再計算しなければなりません。隔離の仕組みは変わらず、デバイスが返すのは支出を承認する署名だけです。
- **移行には多くの署名が必要です。** プール間を移動する金額は公開されるため、ウォレットは時間をかけて複数のトランザクションに分けて移行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要です。Keystoneのガイドでは、Zodlの「プライバシーを保って移行」オプションを説明しています。この機能は残高を標準的な金額に分け、ブロードキャストを時間差で行います。また、全残高を1回のトランザクションで移行すると、全額が明らかになると注意しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットのサポートがSaplingからOrchard、そしてIronwoodへと移行した経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットは私の資金を支出できますか？">

いいえ。コンパニオンウォレットが持つビューイングキーでアクティビティを確認できますが、支出を承認する署名は作成できません。それができるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットは残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象となるプールのシールドされたアクティビティをすべて確認でき、送金も含まれます。オフライン署名が保護するのは資金であり、コンパニオンアプリに対するプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染したらどうなりますか？">

攻撃者は行動を監視したり、未署名のトランザクションを変更したりする可能性があります。保護となるのはデバイスの画面です。デバイスが独自に検証して署名するため、金額と受取人を画面で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットですべての処理を行えないのはなぜですか？">

シールドされた証明の生成には、署名デバイスが持つ以上のメモリと計算能力が必要です。証明生成に秘密の権限は必要ないため、コンパニオンがその処理を担い、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更に伴い、何か対応が必要ですか？">

旧Zondax「Zcash Shielded」アプリを使用していた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet DesktopがサポートするのはIronwood ZECのみです。SaplingやOrchardの資金を移す前に、Ledgerのサポートページを確認してください。

</FaqItem>

## リソース

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使う方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashの今後の道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレットの助成金申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - 採用状況がハードウェアウォレットのサポートを変えたプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支える証明システム
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける仕組み
