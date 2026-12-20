<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# FROST 2-of-3 エスクロー

エスクローを使うと、互いを信頼していない2人でも取引できます。取引が完了するまで買い手の資金はロックされ、紛争が起きた場合は中立な第三者が解決します。[FROST](FROST.md)を使えば、Zcash上で通常のシールドされたトランザクションとして実現できます。

## セットアップ

買い手、売り手、仲裁人が、しきい値を3人中2人とするFROSTグループを作成します。それぞれが支出承認キーのシェアを1つずつ持ち、誰もキー全体は持ちません。グループのアドレスは通常のシールドされたアドレスで、そこに送られた新しい資金は、NU6.3から稼働している[Ironwood](Ironwood.md)プールに入ります。Orchardプールは新しい価値を受け付けなくなっています（[ZIP 258](https://zips.z.cash/zip-0258)）。買い手はIronwoodに対応するウォレットから、そのアドレスに支払います。

FROSTが分割するのは支出承認キーだけです（[ZIP 312](https://zips.z.cash/zip-0312)）。アドレスに関わる他のキー要素である`nk`と`rivk`は分割されません。[ZIP 2005](https://zips.z.cash/zip-2005)では、グループが秘密の`sk`に非公開で合意し、それをもとにこれらを導出します。これにより、Ironwoodの量子復旧経路も維持されます。そのため、仲裁人を含む全メンバーが、エスクローの完全ビューイングキーを保持します。

取引ごとに新しいグループとアドレスを使い、シェアとそのビューイングキーから明らかになるのは、常にその取引1件だけにしてください。

## 支払いの3つの方法

| ケース | 署名者 | 結果 |
|---|---|---|
| 取引が問題なく完了 | 買い手 + 売り手 | 売り手に支払われます。仲裁人の署名は不要です |
| 紛争が発生し、売り手が納品していない | 買い手 + 仲裁人 | 買い手に返金されます |
| 紛争が発生し、納品が証明された | 売り手 + 仲裁人 | 売り手に支払われます |

仲裁人を含め、単独で資金を移動できる当事者はいません。

## 各当事者が確認できる内容

- **買い手と売り手：** エスクローの完全ビューイングキーを使うと、入金、そのメモ、残高、支払いを確認できます。さらに、署名を求められているトランザクション（PCZT）も確認できます。
- **仲裁人：** 同じ内容を確認できます。仲裁人のビューイングキーでは、紛争がない場合も入金、メモ、残高、支払いを確認できます。紛争が起きた場合は、当事者が送ることを選んだ証拠も確認できます。エスクローアドレスは新しく作成され、1件の取引だけに使われるため、当事者の他の資金については何も見えません。
- **チェーン：** シールドされた入金が1件、シールドされた支払いが1件記録されます。FROST署名は通常の単一署名者による支出承認署名として検証されるため、チェーン上ではエスクローだったことも紛争があったことも分かりません。買い手がOrchard資金から支払う場合、Ironwoodへ移る金額は公開されます（[ZIP 318](https://zips.z.cash/zip-0318)、草案；[ZecHub：Ironwood](Ironwood.md)）。

## 仲裁人が署名する場合

仲裁人が署名するのは、紛争が起きた後、仲裁人が決定した支払いに限られます。シェアを渡す前に、慎重な署名者は署名を求められたハッシュだけでなく、トランザクション自体を確認します。

1. PCZTから署名ハッシュを再計算し、そのハッシュだけに署名します。ZIP 312では、署名者がハッシュとトランザクションの一致を確認するよう求めています。
2. 合意したアドレスに、合意した金額が正確に送られます。
3. 手数料は、このトランザクションに対する[ZIP 317](https://zips.z.cash/zip-0317)の標準手数料です。
4. 使用されるすべてのノートがエスクローアドレスに属しています。
5. エスクローアドレスに戻るお釣りを除き、他の出力がありません。
6. トランザクションに有効期限のブロック高が設定されているため、署名済みでもマイニングされなかったトランザクションは無効になります。

これ以外はすべて拒否します。Zcash Foundationの`frost-client`が署名者に表示するのは、承認対象の16進数エンコードされたメッセージだけなので（[source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)）、これらの確認にはPCZTを読み取れるツールが必要です。

任意で、仲裁人は決定（誰にいくら支払うか、その理由）に署名し、それを買い手と売り手だけに送ることができます。支払いのメモに決定のハッシュを含めれば、勝者は後でその決定とトランザクションを結び付けられます。決定を公開するのは標準の方法ではありません。公開すると、紛争があったことが分かってしまうためです。

## 知っておくべき制限

- **共謀：** 署名者2人がいれば、資金をどこへでも送れます。仲裁人がいずれかの当事者と組めば、もう一方を欺けます。失うものがある仲裁人を選び、その信頼に見合う小規模な取引にしてください。
- **キー生成：** 可能な場合は分散型キー生成（DKG）を使ってください。信頼できるディーラーを使う場合、ディーラーはすべてのシェアを確認できます。
- **稼働性：** 2人の当事者が応答しなくなると、資金は動かせなくなります。シールドされたノートにはスクリプトがないため、「ブロックNの後に買い手だけで支出できる」といったタイムロック付き返金はできません。トランザクションの有効期限のブロック高（[ZIP 203](https://zips.z.cash/zip-0203)）は、そのブロック高を過ぎたときに未マイニングのトランザクションを無効にするだけで、資金を返すことはありません。ロックタイムも役に立ちません。ロックタイムは公開型入力のシーケンス番号を通じてのみ適用されるため、公開型入力のないトランザクションは、ロックタイムに関係なく確定済みです（[zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780)の`IsFinalTx`と、[Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)の`Transaction::lock_time`を参照）。
- **バックアップ：** 各当事者は、自分のキーシェア、グループの公開キー一式、ビューイングキーの情報をバックアップしてください。具体的には、ZIP 2005の`sk`、または少なくとも完全ビューイングキー（`ak`、`nk`、`rivk`）です。公開キー一式に含まれるのは、グループキーと署名者の検証用シェアだけです。`nk`と`rivk`はそこから再構築できず、これらがなければ誰もエスクローのノートを見つけたり支出したりできません。現在は完全ビューイングキーだけでもノートを見つけて支出できますが、ZIP 2005の量子復旧経路は維持されません。この経路には`sk`（または`qsk`）が必要です。ビューイングキーを`zcash-sign`から取得する場合（以下のpredgeAIデモなど）、グループキーから再計算できないため、バックアップしてください。シェア修復はZcash FoundationのFROSTライブラリの機能であり、コマンドラインツールの機能ではありません。`frost-core`には[repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html)があり、2人の署名者が協力して3人目の失われたシェアを再構築できます。また、ツールが使用する`reddsa`のRedPallas暗号スイートではこの機能が公開されています（[`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)）。`frost-client`と`zcash-sign`にはこの機能のコマンドがありません。シェアを2つ失うと、資金を失います。

## 実装

- **[Zcash Foundation FROSTツール](https://github.com/ZcashFoundation/frost-tools)**（MITまたはApache-2.0）：デモ用コマンドラインツールです。キー生成と署名には`frost-client`、参加者間のメッセージ中継には`frostd`、OrchardまたはIronwoodPCZTにFROST署名を追加するには`zcash-sign`を使います。[frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593)でIronwood（v6）の署名が追加されました。今日のテストネットのようにNU7が有効なネットワークでは、`main`の`zcash-sign`（[53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)）は署名できません。固定された依存関係がNU7コンセンサス分岐IDを認識していないためです（[frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)）。以下のpredgeAIデモでは、このコミットにlibrustzcashが使う`zcash-devtool`リビジョンへ移行する[ローカルパッチ](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch)を適用し、テストネットで署名します（`eb38d7a`）。このビルドで使えるのは`sign`だけなので、キーは未パッチの`zcash-sign`から引き続き取得します。注：`zcash-sign`の現在のキー生成ではZIP 2005（`use_qsk`）キーが生成されません。そのため、これらのキーで受け取ったノートは量子復旧経路を失います。ビューイングキーの構築にOrchardの[`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22)コンストラクターを使うためです（[frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)を参照）。
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)**（MIT）：Ironwood向けのプロトタイプFROST 2-of-3署名者です。ZIP 2005キーと、PCZT自体を検証する共同署名者を備えています。[58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)で開始された[草案のQRプロトコル仕様](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md)と、[8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)で追加された[改ざんケース](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper)が含まれています。これは、他の共同署名者が改ざんされたPCZTを拒否するかをテストできる草案形式です。これまでにマージされたのはfrost-zec独自のケースだけです。プロトタイプではキーシェアと`sk`が暗号化されずに保存されるため、少額の利用に限ってください。開示事項：frost-zecはKhadim（OpenPGP-ウォレット）が作成し、保守しています。以下のpredgeAIデモを実行するPredgeは作成者ではありません。作成者は改ざんケースの保守担当者としてPredgeを記載し（[frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)）、Predgeがそのためのケースを1つ準備しています。
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)**（MIT）：署名付き仲裁人決定とスタブメッセージ転送を使う、この2-of-3エスクローの信頼できるディーラー方式のテストネットデモです。デモの仲裁人はPredgeが運用しています。実際の資金には使わないでください。

## さらに読む

- [ZecHub：FROST](FROST.md)
- [ZecHub：FROSTとしきい値カストディ](FROST_Threshold_Custody.md)
- [ZecHub：Ironwood](Ironwood.md)
- [ZIP 312：支出承認マルチシグのためのFROST](https://zips.z.cash/zip-0312)
- [ZIP 2005：Ironwood量子復旧可能性](https://zips.z.cash/zip-2005)（「FROSTでの使用」セクション）
- [Zcash FoundationFROSTの書籍：Zcash技術的な詳細](https://frost.zfnd.org/zcash/technical-details.html)（キー導出とバックアップ）
