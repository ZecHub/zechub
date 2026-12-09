# シールド型コールド署名（Shielded Cold Signing）

> **要点：** コンパニオンウォレット（Companion wallet）は、シールドされたトランザクション（Shielded transaction）の構築と監視に必要な情報を参照します。支出を承認する権限を持つのはハードウェアウォレットだけです。この分離こそが、シールド型コールド署名の要点です。

## 要約

- コールド署名では、支出鍵をハードウェアウォレットに保持し、それ以外の処理はオンラインのコンパニオンウォレットに任せます。
- コンパニオンウォレットはビューイングキー（Viewing key、UFVK）を保持します。シールドされたアクティビティを確認し、トランザクションを準備できますが、支出に署名することはできません。
- トランザクションは、PCZT（部分作成済みZcashトランザクション）の形式で2つの間をやり取りします。デバイスが内容を確認して署名し、署名済みのものを返します。
- 現在、シールド型コールド署名はLedger、Keystone、Hitoで利用でき、3つすべてがIronwoodへの対応を進めています。

## デバイス別の状況

| デバイス | コンパニオン | コンパニオンとの接続方法 | Ironwood |
|---|---|---|---|
| Ledger | Ledger Wallet Desktop。旧Zondaxアプリは提供終了予定です | USBまたはBluetooth | Ironwoodのみ |
| Keystone 3 Pro | Zodl、Vizor、Noir | QRコード（エアギャップ） | ファームウェア3.0.2以降 |
| Hito | Hito独自のAndroidウォレット | QRコードとBluetooth | 開発中 |

## 作業を分担する理由

シールドされたトランザクションは、公開型のトランザクションよりも処理が重くなります。ノート、ヌリファイア、ゼロ知識プルーフ、署名が関わります。ハードウェアウォレットはメモリと計算能力が限られているため、すべての処理を担うべきではありません。コールド署名では、信頼が必要な対象に応じて作業を分担します。

| ステップ | 処理内容 | 実行場所 |
|---|---|---|
| 構築 | 支出するノートを選び、入力、出力、手数料を設定し、ヌリファイアを導出します | コンパニオンウォレット |
| プルーフ生成 | ゼロ知識プルーフを生成します（Halo 2：OrchardとIronwood、Groth16：Sapling） | コンパニオンウォレット |
| 署名 | 支出を承認する署名を生成します | ハードウェアウォレット |

プルーフ生成と署名は別の処理です。プルーフは、トランザクションがプロトコルのルールに従っていることを示します。署名は、所有者がこの特定の送金を承認したことを示します。プルーフ生成は計算コストが高く、秘密の権限を必要としません。署名は低コストで、支出鍵を必要とします。そのため、署名はデバイス上で行います。

![Shielded cold signing process](/content-images/cold-signing-process.webp)

## 鍵：コンパニオンが保持できるもの、できないもの

各シールド型プールは、1つのルートからツリー状に鍵を導出します。支出権限と閲覧機能は別々の枝であり、導出は一方向にしかできません。ビューイングキーから支出鍵に戻すことはできません。

- **支出鍵（Spending key）。** 支出を承認します。コールド署名ではハードウェアウォレット内に保管され、外部にエクスポートされることはありません。
- **完全ビューイングキー（Full viewing key、FVK）。ユニファイドFull Viewing Key（UFVK）として共有されます。** 支出鍵から導出されます。ソフトウェアはこの鍵を使って、送金を含むウォレットのシールドされたアクティビティを検出・復号し、残高を計算できます。支出を承認することはできません。
- **多様化アドレス（Diversified addresses）。** 多数の関連付け不能なアドレスが1つのビューイングキーを共有するため、アドレスを追加で生成してもスキャンの作業量は増えません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-derivation-diagrams.webp" alt="SaplingとOrchardにおける鍵の導出：支出鍵から、支出を承認する鍵と完全ビューイングキーが分岐します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Zcashでは、プロトコルのレベルでこの2つがすでに分離されています。そのため、ハードウェアウォレットのメーカーは独自の仕組みを考案するのではなく、既存の構造を活用できます。

> **プライバシーに関する注意点。** UFVKを保持するコンパニオンウォレットが資金を盗むことはできませんが、シールドされたアクティビティをすべて確認できます。保持しているのは単なる「公開情報」ではなく、閲覧する権限です。信頼できるコンパニオンソフトウェアをインストールしてください。

## 鍵の隔離

鍵の隔離とは、支出を承認できる鍵をハードウェアウォレットの外に出さないことです。コンパニオンウォレットを実行しているコンピューターやスマートフォンが侵害された場合、攻撃者はあなたの操作を監視したり、署名前のトランザクションを改ざんしたりできる可能性があります。しかし、デバイスから支出鍵を取り出すことはできません。そのため、デバイスは署名しようとしている内容を画面に表示し、自分自身で検証する必要があります。コンパニオンから送られてきた内容にそのまま署名してはいけません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/key-isolation.webp" alt="鍵の隔離：コンパニオンウォレットがトランザクションを準備し、署名できるのはハードウェアウォレットだけです" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## PCZT：受け渡し形式

PCZTは、部分作成済みZcashトランザクションを表します。これは、トランザクションを構築する参加者の間でトランザクションをやり取りするための標準コンテナです。高性能なコンピューターがトランザクションを組み立ててプルーフを生成し、性能の限られたデバイスは確認と署名だけを行えます。

| # | 役割 | 処理内容 |
|---|---|---|
| 1 | 作成者 | トランザクションのバージョン、コンセンサスブランチID、プールフラグなどのグローバルデータを含むPCZTを開始します |
| 2 | 構築者 | 公開型、Sapling、Orchard、Ironwoodの各プールに、予定している入力と出力を追加します |
| 3 | 入出力のファイナライザー | 入力と出力が完成したことを宣言し、バインディング署名のデータを計算して、必要に応じてダミーの支出に署名します |
| 4 | 更新者 | ビューイングキー、アンカー、Merkleのウィットネスなど、後続の役割に必要なコンテキストを付加します |
| 5 | プルーフ生成者と署名者 | プルーフと署名を生成します。現在のPCZTのバージョンでは、この2つの役割は独立しており、順番に実行することも並行して実行することもできます |
| 6 | 結合者 | 異なるデバイスが同じトランザクションに取り組んだ場合に、PCZTを結合します |
| 7 | 支出のファイナライザーと抽出者 | 必要なものがすべてそろっていることを確認し、中間データを取り除いて、ブロードキャストできる最終トランザクションを生成します |

署名者は、任意のデータを受け取って署名することはできません。メモリやファームウェアサイズに厳しい制限がある中でも、署名対象が承認しようとしている内容と一致することを確認できるだけのデータが必要です。たとえば、金額や受取人のアドレスなどです。プルーフ生成を委任すると、プルーフ生成者はノートの金額、受取人、コミットメントを確認できますが、支出する権限を得ることはありません。

2つの提案が、それぞれ異なる方法で同じ制約に取り組んでいます。オープンソースのハードウェアウォレット向け定時間プルーフ生成パイプラインの研究助成金（[Grant #423](https://forum.zcashcommunity.com/t/grant-application-research-on-a-fully-constant-time-proving-pipeline-for-open-source-hardware-wallet-architectures-reusable-for-standard-computers/57555)）と、提案中の[Zcash SeedSigner](https://forum.zcashcommunity.com/t/grant-application-zcash-seedsigner-a-diy-open-source-air-gapped-signer-for-shielded-zec/57381)です。後者は、エアギャップ越しにPCZTを受け渡すオープンソースのエアギャップ型署名者です。どちらも提案段階で、リリース済みの製品ではありません。

2026年6月に提案された、共通のPCZT相互運用性テストスイートの開発はZcash Community Grantsから助成を受けられませんでした。そのため、現時点で実装をまたいで使える共通テストスイートはありません（[フォーラムのスレッド](https://forum.zcashcommunity.com/t/pczt-interoperability-test-suite-feedback-before-at-grant-submission/55931)）。

## Ledger

Ledgerデバイスには、ホストから鍵の情報を隔離するセキュアエレメントがあります。Ledgerデバイスでは通貨ごとにアプリが必要で、Zcashにはこれまで2つのアプリがありました。

**旧アプリ：Zondax「Zcash Shielded」。** サードパーティのデベロッパーであるZondaxが開発し、Zkoolなどのコンパニオンウォレットと併用されていました。Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すようユーザーに案内しました。現在の状況については、Ledgerのサポートページを確認してください。

**ネイティブサポート：Ledger Wallet Desktop。** 2026年9月以降、Ledger Wallet DesktopはシールドされたZcashを直接サポートしており、すべての送金をLedgerデバイスで承認します。対象はZEC内に保管されたIronwoodのみです。OrchardやSaplingの資金は表示も管理もできません。元のページによると、Ledger Wallet Desktop 4.21以降と、Zcashデバイスアプリ3.9.4以降が必要です。また、プライベート間送金、シールド、シールド解除、メモに対応しています。シールドされたZECは、Ledgerのモバイルアプリではまだ利用できません。

**デバイスから出る情報。** Ledger Zcashアプリでは、UFVKまたはOrchard FVKのいずれかのビューイングキーをエクスポートできます。支出鍵を返す機能はありません。コンピューターは、同期と残高の追跡のためにUFVKを保存します。デバイスは支出を承認する署名を生成し、ホストが受け取るのはその署名だけです。プルーフ生成、バインディング署名、最終的な組み立てはホストが処理します。

**アカウントの互換性。** 旧アプリはシールド型アカウントに別の導出方式を使用していたため、そのSaplingアカウントを新しいアプリでそのまま再現することはできません。旧アプリの提供終了が、これを利用していた人にとって重要なのはそのためです。

**Zkool。** Zkoolは、更新が停止したYwalletの後継で、Ledgerデバイスとの通信にZondaxアプリを使用していました。参照できた情報源には、旧アプリの提供終了後にZkoolがLedgerデバイスへどのように接続するのかは記載されていません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hardware-wallet-implementations.webp" alt="Ledger、Keystone、Hito：コンパニオンが受け取る情報とデバイスに保管される情報" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Keystone

Keystoneはエアギャップ型ハードウェアウォレットです。署名中にコンパニオンとデータをやり取りする方法はQRコードだけで、ケーブルやワイヤレス接続は使いません。

KeystoneをZodl（旧Zashi）などのコンパニオンウォレットに接続すると、UFVKがKeystoneからアプリへ転送されます。アプリはこの鍵を使って、受信したシールド型トランザクションを探し、残高を計算し、シールドされたアクティビティを読み取ります。シードと支出鍵はKeystoneに保管され、デバイスから外部に出る情報だけで資金を動かすことはできません。そのため、この組み合わせはシールド型コールドストレージにあたります。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-zashi-viewing-flow.webp" alt="KeystoneはビューイングキーをQRコードとしてコンパニオンアプリに送信します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

支出するには、コンパニオンアプリがトランザクションを組み立て、未署名のQRコードを表示します。Keystoneがそれをスキャンして解析し、確認用に詳細を画面に表示して署名した後、署名済みの結果をQRコードとして返し、アプリがブロードキャストできるようにします。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/keystone-spend-flow.webp" alt="Keystoneでの支出の流れ：未署名のQRコードをデバイスに送り、署名済みのQRコードをアプリに返します" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Ironwoodについては、Keystoneの移行ガイドによると、CypherpunkファームウェアであるKeystone 3 Proには3.0.2以降のファームウェアが必要です。一度このファームウェアに移行すると、Multi-CoinまたはBitcoin-Onlyファームウェアに戻すことはできません。ファームウェア3.0.2では、Zcash向けのバッチPCZT署名が追加されます。ガイドには、コンパニオンとしてZodl 3.9.0以降、Vizor 0.0.39以降、Noirが記載されています。また、Orchardの資金に有効期限はなく、移行期限もないと説明されています。Keystoneの[Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)を参照してください。

## Hito

Hitoも同様の仕組みを採用していますが、独自のAndroidウォレットが付属しています。ハードウェアアカウントの初期設定時に、アプリはUFVK、ユニファイドアドレス、ZIP-32のシードフィンガープリント、ネットワークを受け取ります。シードフィンガープリントはアカウントを識別するためだけのもので、支出する能力はありません。アプリがシードや支出鍵を受け取ることはありません。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-onboarding.webp" alt="Hitoの初期設定：Androidアプリはビューイングキー、アドレス、シードフィンガープリント、ネットワークを受け取ります" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

Hitoが公開した開発マイルストーンによると、未署名のPCZTを作成してエクスポートし、オフラインで署名してから署名済みのPCZTをインポートするワークフローは動作しています。Bluetoothでデータを転送し、署名済みのPCZTをBBQr QRコードでエクスポートできます。このページの最終確認時点では、安定版ファームウェアとより広範なリリースに向けた作業が続いていました。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/hito-signing-flow.webp" alt="Hitoでの署名の流れ：アプリがPCZTを作成し、Hitoがオフラインで署名して、アプリが署名済みのPCZTをインポートします" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## Ironwoodが署名者にもたらした変更

Ironwood（NU6.3）は、2026年7月28日にブロック3,428,143で有効化されました。これはOrchardプロトコルを基に構築された新しいシールド型プールで、独自のコミットメントツリー、ヌリファイアセット、価値プールを備えています。Orchardは支出専用となったため、新たなシールド型資金はIronwoodに送られます。その理由については[Ironwood](/zcash-tech/ironwood)を参照してください。

ハードウェアウォレットにとって、これは次のことを意味します。

- **ビューイングキーは引き続き機能します。** [ZIP 326](https://zips.z.cash/zip-0326)では、受信先とその受信用ビューイングキーを1つのプールではなくOrchardプロトコルに関連付けます。そのため、同じ鍵でOrchardとIronwoodの両方のノートを復号できます。ただし、新しいプールを扱うには、ウォレットとデバイスのアップデートが必要でした。
- **新しいPCZTバージョン。** 元のページによると、Ironwoodでは、独立したIronwoodバンドル、バージョン6のトランザクション、新しい署名ハッシュを備えたPCZT v2が追加されました。この署名ハッシュでは、OrchardアンカーとIronwoodアンカーが除外されるため、コンパニオンが承認対象だと伝える内容を信用するのではなく、デバイスが自分で署名ハッシュを再計算する必要があります。隔離の仕組みは変わりません。デバイスが返すのは、引き続き支出を承認する署名だけです。
- **移行には多数の署名が必要です。** プール間を移動する金額は公開されるため、ウォレットは時間をかけて複数のトランザクションに分けて移行できます。そのため、ハードウェアウォレットではバッチPCZT署名が重要です。Keystoneのガイドでは、Zodlの「プライバシーを保って移行」オプションについて説明しています。このオプションは残高を標準的な金額に分割し、ブロードキャストのタイミングをずらします。また、残高全額を1回のトランザクションで移行すると、全額が明らかになるとも説明しています。

<div className="my-5 mx-auto max-w-[560px]"><img src="/content-images/orchard-to-ironwood-evolution.webp" alt="ハードウェアウォレットのサポートがSaplingからOrchardを経てIronwoodへと進化した経緯" className="h-auto w-full rounded-lg border border-slate-200 dark:border-slate-700" /></div>

## よくある質問

<FaqItem q="コンパニオンウォレットは自分の資金を使えますか？">

いいえ。コンパニオンウォレットが保持するのはビューイングキーです。アクティビティを確認できますが、支出を承認する署名は作成できません。署名できるのはハードウェアウォレットだけです。

</FaqItem>

<FaqItem q="コンパニオンウォレットは残高やトランザクションを確認できますか？">

はい。UFVKを使うと、対象のプールにおけるシールドされたアクティビティをすべて確認できます。送金も含まれます。コールド署名が保護するのは資金であり、コンパニオンアプリに対するプライバシーではありません。

</FaqItem>

<FaqItem q="コンピューターがマルウェアに感染した場合はどうなりますか？">

攻撃者はあなたの操作を監視したり、未署名のトランザクションを改ざんしたりできる可能性があります。保護の要となるのはデバイスの画面です。デバイスは独自に内容を検証して署名するため、金額と受取人を画面上で確認してください。

</FaqItem>

<FaqItem q="ハードウェアウォレットですべての処理をできないのはなぜですか？">

シールド型プルーフの生成には、署名デバイスが備えている以上のメモリと計算能力が必要です。プルーフ生成には秘密の権限が不要なためコンパニオンが行い、デバイスは署名だけを行います。

</FaqItem>

<FaqItem q="Ledgerアプリの変更にあたり、何か対応が必要ですか？">

旧Zondax「Zcash Shielded」アプリを使用していた場合、Ledgerは2026年11月5日に提供を終了すると発表し、それまでに資金を移すよう案内しました。Ledger Wallet DesktopがサポートするのはIronwoodのZECのみです。SaplingまたはOrchardの資金を移す前に、Ledgerのサポートページを確認してください。

</FaqItem>

## リソース

- [Keystone：Zcash Ironwood移行ガイド](https://keyst.one/zcash/updates/keystone-ironwood-migration-guide-2026-07)
- [Ledger：Ledger Wallet DesktopでプライベートなZEC残高を使用する方法](https://support.ledger.com/article/How-to-use-your-private-ZEC-balance-through-Ledger-Wallet-desktop)
- [LedgerとZcashの今後の道筋（フォーラム）](https://forum.zcashcommunity.com/t/a-path-forward-for-ledger-and-zcash/50951/177)
- [Ironwood：更新されたウォレットとライブラリ（フォーラム）](https://forum.zcashcommunity.com/t/ironwood-is-here-updated-wallets-libraries-aug-20/56557/40)
- [Hitoハードウェアウォレット助成金の申請（フォーラム）](https://forum.zcashcommunity.com/t/grant-application-hito-hardware-wallet-zcash-cold-signing-orchard/55539)

## 関連ページ

- [ビューイングキー](/zcash-tech/viewing-keys) - ビューイングキーでできること、できないこと
- [Ironwood](/zcash-tech/ironwood) - 採用によってハードウェアウォレットのサポートが変化したプール
- [Halo](/zcash-tech/halo) - OrchardとIronwoodを支えるプルーフシステム
- [Zcash Wallet Syncing](/zcash-tech/zcash-wallet-syncing) - コンパニオンウォレットがノートを見つける仕組み
