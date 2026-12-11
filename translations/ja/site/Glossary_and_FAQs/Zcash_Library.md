# Zcash ライブラリ

Zcashに関連する重要な用語、概念、リソースを網羅した用語集です。リリースノート、フォーラムのスレッド、ウォレットの変更履歴に出てくる用語を調べるためのライブラリです。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 用語 | 定義 |
|------|-----------|
| アクション | SpendとOutputごとに個別のプルーフを複数作成する代わりに、Orchardプロトコルはそれらを1つのアクションにまとめます。 |
| アドレス | Zcashにはシールドされたアドレス（zaddr）と公開型アドレス（taddr）があります。統合アドレス（UA）は複数の受信者タイプをまとめ、送信側のウォレットが双方でサポートされている最適なタイプを選べるようにします。仕様は[ZIP 316](https://zips.z.cash/zip-0316)で定められています。[統合アドレス](/zcash-tech/unified-addresses) |
| Arborist Call | Zcashプロトコルや研究開発の最新情報を扱う隔週のミーティングです。ZcashコミュニティフォーラムとDiscordで開催されます。[議事録](https://github.com/ZcashCommunityGrants/arboretum-notes) / [フォーラムのお知らせ](https://forum.zcashcommunity.com) |
| 自動シールド | ユーザー（より具体的にはそのウォレット）が、公開型アドレスから最新のシールドされたZECプールへ資金を自動的に移動できるようにします。 |

## B

| 用語 | 定義 |
|------|-----------|
| ベンチマーク | マイナーは、Zcashのマイニングに使用する各種ハードウェアの効率に関する指標を提出できます。[こちらをご覧ください](https://zcashbenchmarks.info) |
| ブロック | ブロックは、ネットワーク上で送信された一連のトランザクションを含む、Zcashブロックチェーン上の記録です。平均すると約25秒ごとに新しいブロックがブロックチェーンに追加されます（2026年11月にNU7が有効化される前は75秒でした）。 |
| ブロックエクスプローラー | ブロックチェーン上の過去および現在のすべてのトランザクションを閲覧するオンラインツールです。[Zcashブロックエクスプローラー](https://zcashexplorer.app/) |
| ブログ | [ZODLブログ（旧Electric Coin Co）](https://zodl.com/blog/) / [Zcash Foundationブログ](https://zfnd.org/blog/) / [ZecHubニュースレター](https://zechub.substack.com/) |
| Blossom | Zcashにおける3回目の大型ネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 用語 | 定義 |
|------|-----------|
| Canopy | Zcashにおける5回目の大型ネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| コミットメント方式 | コミッターが短い文字列で多項式にコミットし、検証者がコミットされた多項式の申告された評価値を確認できるようにする方式です。Zcashプロトコルで通信コストを削減するのに役立ちます。 |
| コミュニティ | [公式Zcashコミュニティフォーラム](https://forum.zcashcommunity.com) / [ZcashコミュニティDiscord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash研究開発Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Zcashの既存のプルーフ・オブ・ワークと並行してプルーフ・オブ・ステークを実行する、提案中のハイブリッド型コンセンサス設計です。Shielded Labsが作業を主導し、`crosslink_monolith`リポジトリからFeature Netというテストネットを運用しています。以前の`zebra-crosslink`プロトタイプリポジトリは2026年11月に廃止されました。現在、CrosslinkはZcashの一部ではありません。[Crosslinkプロトコル](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODLウォレットの機能です。シールドされたZECを使って支払い、受取人が希望する資産とチェーンで支払えるようにします。中央集権型の取引所ではなく、NEAR Intentsを経由します。 |
| Cypherpunk Zero | ECC、イラストレーターのStranger Wolf、Mighty Jaxx、および選ばれたエコシステムパートナーによる、創造的なユニバースと共同プロジェクトです。[CypherpunkZeroのソーシャルメディア](https://x.com/cypherpunkZero) / [OpenSeaコレクション](https://opensea.io/collection/cypherpunk-zero) |

## D

| 用語 | 定義 |
|------|-----------|
| DeFi | ZECとDeFiを統合するプロジェクト：[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| シールド解除 | zaddr（シールドされたアドレス）からtaddr（公開型アドレス）にトランザクションを送信することです。トランザクションの送信元は見えませんが、資金は公開型の価値プールに入ります。 |
| デベロッパー向けリソース | [デベロッパー向けリソース](https://www.zcashcommunity.com/developers/) |
| ドキュメント | [公式ドキュメント](https://zcash.readthedocs.io/en/latest/) |

## E

| 用語 | 定義 |
|------|-----------|
| ECC | Electric Coin CompanyはZcashプロトコルを立ち上げたチームで、以前はZcashCompanyとして知られていました。ガバナンスをめぐるBootstrap理事会との対立を受け、2026年1月にエンジニアリングチーム全員が辞任し、その後ZODLを設立しました。 |
| ECDSA | 楕円曲線デジタル署名アルゴリズムは、暗号学的に安全なデジタル署名方式です。ECDSAの署名・検証アルゴリズムは、楕円曲線上の点の乗算に基づいています。 |
| 教育 | Zcashについて学べる動画はこちらです[](https://www.zcashcommunity.com/zcash-education/) |
| 暗号化メモ | シールドされたアドレス宛てのトランザクションに付加されるフィールドで、支払いの受取人に表示されます。暗号化されたメモは送信者と受取人だけが閲覧できます。 |
| Equihash | Zcashで使用されている、メモリ使用量を重視したプルーフ・オブ・ワークのマイニングアルゴリズムです。 |
| イベント | Zcash関連イベントのカレンダーは、[Luma](https://luma.com/zcash)および[Zcash Foundation](https://zfnd.org/zf-events/)で確認できます。 |
| 取引所 | [Zcashに対応している取引所の一覧](https://z.cash/exchanges/) |

## F

| 用語 | 定義 |
|------|-----------|
| Fiat-Shamir | 対話型の知識プルーフをもとにデジタル署名を作成する手法です。これにより、たとえば秘密を知っていることなど、ある事実を基礎情報を明かさずに公開証明できます。 |
| 形式検証 | テストだけに頼らず、システムが仕様どおりに動作することを数学的に証明することです。Ironwoodアクション回路はこの方法で検証されました。zkSecurityとZODLの貢献者がLean定理証明支援系を使い、健全性に関するバグがないことを示しました。 |
| 創設者報酬 | 各ブロック報酬の当初20パーセントを創設者、ECC、およびZcash Foundationに配分していた報酬です。2020年11月の最初の半減期に終了し、開発者基金に置き換えられました。現在の開発者基金はZcash Community Grantsの配分と、繰延開発者基金ロックボックスで構成されています（NU6を参照）。 |
| Free2Z | Zcashを利用した、匿名コンテンツとプライベートな寄付のためのツールです。[Free2Z](https://free2z.com) |
| FROST | ラウンド数を最適化したSchnorrしきい値署名方式です。[研究論文](https://eprint.iacr.org/2020/852) |

## G

| 用語 | 定義 |
|------|-----------|
| ガバナンス | ZIPのプロセスで決定された内容は、Zcashの仕様とネットワークを動かすソフトウェアに反映されます。ネットワークの大多数がアップグレードを採用し、コンセンサスが損なわれない場合、変更はオンチェーンで承認されます。[プロトコルの全履歴](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 用語 | 定義 |
|------|-----------|
| Halo | トラステッドセットアップを必要とせずに回路をアップグレードできるため、Zcashのシールドされたプロトコルを、今後の改善や拡張に向けて柔軟に進化させられます。[技術解説](https://z.cash/learn/what-is-halo-for-zcash/) |
| HDウォレット | 階層的決定性ウォレットは、1つのシードから一連の鍵ペアを生成し、利便性と管理のしやすさに加えて、高いセキュリティを提供します。 |
| Heartwood | Zcashの4回目の大型ネットワークアップグレードです。[詳細はこちら](https://z.cash/upgrade/heartwood/) |

## I

| 用語 | 定義 |
|------|-----------|
| インデックス | CoinDeskのZCXインデックスは、Zcashの米ドル換算リアルタイム現物レートを示します。[価格インデックス](https://www.coindesk.com/indices/zcx/) |
| 統合 | 複数のサードパーティプロバイダーを通じてZcash paymentsを受け付けられます。[決済プロセッサー](/using-zcash/payment-processors) |
| 対話型プルーフシステム | 計算を2者間のメッセージ交換としてモデル化する抽象機械です。2者は証明者と検証者です。 |
| 投資 | Zcashへの投資機会を求める機関投資家やファミリーオフィス向けに、複数の金融商品が用意されています。[一覧はこちら](https://z.cash/investors/) |
| Ironwood | メインネットで2026年7月28日のブロック3,428,143から有効になったネットワークアップグレードNU6.3です。Ironwoodでは、修正済みのOrchard回路に基づく新しいシールドされたプールが追加され、元のOrchardプールが封鎖されます。これにより、誰でも流通供給量が正しいことを確認できます。コンセンサスルールは[ZIP258](https://zips.z.cash/zip-0258)に規定されています。[Ironwood](/zcash-tech/ironwood) |

## J

| 用語 | 定義 |
|------|-----------|
| JubJub | zk-SNARK回路で効率的に実装できるよう設計された楕円曲線です。 |

## K

| 用語 | 定義 |
|------|-----------|
| Keystoneウォレット | ネットワークから切り離して使用するハードウェアウォレットです。ネイティブのZcash（Orchardシールド）に対応し、コールド署名用にZODLと互換性があります。[Keystone](https://keyst.one) |

## L

| 用語 | 定義 |
|------|-----------|
| レイヤー1 | 基盤となるネットワークとその基盤インフラを指します。レイヤー1ブロックチェーンは、別のネットワークを必要とせずにトランザクションを検証し、確定できます。ZcashはL1ブロックチェーンです。 |
| librustzcash | Zcashを扱うためのすべてのクレートと依存関係を含むRustワークスペースです。[リポジトリ](https://github.com/zcash/librustzcash) |
| lightwalletd | ライトクライアントにブロックチェーン情報を提供するステートレスサーバーです。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 用語 | 定義 |
|------|-----------|
| 指標 | ネットワーク指標はこちらで確認できます[](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| メタデータ | ユーザーのZcashトランザクションに伴って生成されるデータです。ブロック高、トランザクションのバージョン、有効期限のブロック高などが含まれます。 |
| モバイルSDK | AndroidをZcashに接続する軽量SDKです。サードパーティのAndroidアプリで、シールドされたトランザクションを送受信できるようにします。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| マイニング | 各ブロックについて、Zcashネットワークのノードが自動調整される難易度に基づく解を見つけるため、複雑な数学的計算を行って競い合うプロセスです。[ガイド](https://z.cash/mining-zcash/) |
| マルチシグ | 資金を使う際に複数の秘密鍵による署名を必要とするアドレスです。ネイティブのマルチシグスクリプトは公開型アドレスでのみ機能します。シールドされたしきい値署名はFROSTを使って開発中です。 |

## N

| 用語 | 定義 |
|------|-----------|
| ネットワーク持続可能性メカニズム（NSM） | 発行だけにプロトコルの長期的なセキュリティ予算を全面的に依存しないよう、トランザクション手数料の一部をバーンするというShielded Labsからの提案です。ZIP234に規定されており、2026年に審査中です。 |
| Nighthawk | Nighthawk Appsが提供していた旧Zcashモバイルウォレットです。Zcashウォレットは現在メンテナンスされておらず、Nighthawk Wallet 3.0は代わりにDarkFi向けに開発されています。古いNighthawkシードから資金を移動する方法は、[資金の復元](/using-zcash/recovering-funds)をご覧ください。 |
| Noirウォレット | Zcash Community GrantsがサポートするZcashブラウザー拡張ウォレットです。シールドされたZECをQRコードや手動送金に頼らずブラウザーアプリケーションに直接接続できるようにします。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcashにおける6回目の大型ネットワークアップグレードです。Orchardシールドされたプールと統合アドレスが導入されます。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcashにおける7回目の大型ネットワークアップグレードです。ブロック補助金を調整し、Zcash Community Grantsプログラムと繰延開発者基金ロックボックスに資金を配分します。2024年後半に有効化されました。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwoodの次に行われたネットワークアップグレードです。2026年11月6日（UTC）、メインネットのブロック高3,543,405で有効化されました。[ZIP259](https://zips.z.cash/zip-0259)に従い、25秒ブロック（ZIP218）、手数料の再循環を伴うネットワーク持続可能性メカニズム（ZIP 235と237）、およびバージョン4トランザクションの終了が導入されます。その結果、Sproutの資金が使用不能になります（ZIP2003）。新しいトランザクション形式は追加されません。TachyonとZcashシールドされたアセットは含まれません。 |

## O

| 用語 | 定義 |
|------|-----------|
| 非意識型同期 | Project Tachyonで開発中の方式です。ウォレットが、どのノートを要求しているかを明かさずに、信頼されていないサーバーから必要なデータを取得できます。プロトコルによってヌリファイアが関連付け不能な形で変化するため、サーバーがヌリファイアを知ることはありません。[解説記事](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | NU5で導入されたシールドされたプールです。健全性に関するバグが見つかったため、Ironwoodが封鎖しました。そのため、Orchard内で送受信することはできません。資金はターンスタイルを通じてのみ外に出せます。[シールドされたプール](/using-zcash/shielded-pools) |
| Overwinter | Zcashにおける1回目のネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 用語 | 定義 |
|------|-----------|
| 支払い | 複数の決済プロバイダーを通じて、Zcashを日常の買い物に利用できます。[決済アプリ](https://z.cash/pay-with-zcash/) |
| PCD（プルーフ付きデータ） | データ自体の正しさを示すプルーフをデータと一緒に伝送する基本要素です。そのため、データを組み合わせるとプルーフも組み合わされます。Project Tachyonは、PCDを中心にシールドされたプロトコルを再構築します。各ウォレットがチェーンを再スキャンする代わりに、自身の残高が正しいことを示す再帰的プルーフを保持できるようにします。Zcashの実装は[Ragu](https://github.com/tachyon-zcash/ragu)で、Haloに従い、トラステッドセットアップを必要としません。 |
| ピアツーピアネットワーク | P2Pネットワークは分散型の考え方に基づいています。ブロックチェーン技術の基盤となるアーキテクチャです。 |
| PIR（プライベート情報検索） | サーバーにどのレコードを要求したかを知らせずに、サーバーからレコードを取得する技術です。ライトウォレットが、探している情報を漏らさずに必要なデータを取得する方法として、Zcashで活発に研究されています。 |
| ポッドキャスト | [Radiolab（ZcashCeremony）](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast（スペイン語）](https://www.youtube.com/@ZcastEsp) |

## Q

| 用語 | 定義 |
|------|-----------|
| QRコード | Zcashアドレスをエンコードして、簡単にスキャンできるようにする機械可読コードです。統一アドレス（Unified Addresses、UA）は、現在のZcashウォレットで通常QRコードを使って共有されます。 |
| 量子復元可能性（Quantum Recoverability） | [ZIP 2005](https://zips.z.cash/zip-2005)で規定されたIronwoodノートの特性で、将来、量子コンピューターが現在そのコインを保護している暗号技術を破った場合でも、オンチェーン上の記録を復元可能な状態に保ちます。これは量子耐性ではなく復元手段であり、Ironwoodノートに適用されます。既存のSprout、Sapling、Orchardの資金には適用されません。 |

## R

| 用語 | 定義 |
|------|-----------|
| リカバリーフレーズ（Recovery Phrase） | ウォレットのバックアップと復元に使う12語または24語の並びです。Zcashでは、このフレーズから支出鍵とビューイングキーが再生成されるため、資金の復元とセキュリティに欠かせません。 |

## S

| 用語 | 定義 |
|------|-----------|
| Sapling | シールドされたトランザクションの効率を大幅に改善し、モバイルでの利用への道を開いた主要なネットワークアップグレードです。ブロック419200で有効化されました。 |
| 選択的開示（Selective Disclosure） | シールドされたアドレスの所有者が、他のすべての人にはデータを非公開にしたまま、ビューイングキーや支払いの開示情報を第三者と選択的に共有できます。 |
| シールドされたアドレス（Shielded Address） | zaddrとも呼ばれます。zで始まります。zk-SNARKsを使って送信者、受信者、金額、メモを隠します。 |
| Shielded Labs | Zcashプロトコルの経済性とコンセンサスに取り組む独立組織です。現在、Crosslinkとネットワーク持続可能性メカニズムを主導しています。[GitHub](https://github.com/ShieldedLabs) |
| シールドされたトランザクション（Shielded Transaction） | シールドされたアドレス間だけで行われるトランザクションです。ブロックチェーン上で完全にプライベートです。 |
| Sol/s | 1秒あたりのソリューション数で、Equihashのマイニング性能を測定します。 |
| 支出鍵（Spending Key） | シールドされたアドレスから資金を使うための秘密鍵です（残高と履歴の閲覧もできます）。 |
| Sprout | Zcashの最初のシールドされたプロトコルバージョンです（2016年にローンチ）。 |

## T

| 用語 | 定義 |
|------|-----------|
| Tachyon | Zcashのスケーリングプログラムです。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日もありません。すべてのブロックをスキャンする方式から、証明を伴うウォレット状態、オブリビアス同期、刈り込み可能なノード状態へとウォレットを移行させ、毎秒数千件のシールドされたトランザクション処理を目指します。[プロジェクトサイト](https://tachyon.z.cash/overview/) |
| TAZ | テストネットZcash（価値のないテスト用通貨）です。 |
| テストネット（Testnet） | メインネットに先立ってアップグレードや機能をテストするための、独立したブロックチェーンです。 |
| トレーリングファイナリティレイヤー（Trailing Finality Layer、TFL） | Zcashのプルーフ・オブ・ワークチェーンの後段にファイナリティレイヤーを追加し、マイニングを置き換えずに直近のブロックをファイナライズする研究です。Crosslinkはこの研究から生まれた設計です。 |
| トランザクション（Transaction） | ユーザー間の支払いで、ネットワークに送信され、最終的にブロック内で承認されます。 |
| トランザクションの有効期限（Transaction Expiry） | 未マイニングの支払いを取り込めるブロック高の上限です。有効期限の高さNが0以外の通常の支払いは、ブロックNまたはそれ以前でマイニングできますが、N+1ではできません。高さを0にすると有効期限は無効になります。これは自動返金タイマーではありません。[ZIP 203](https://zips.z.cash/zip-0203) |
| トランザクション手数料（Transaction Fee） | デフォルトの手数料は0.0001 ZECです。手数料が高いほど優先されます。非常に低い手数料では、遅延や有効期限切れが起きることがあります。 |
| 公開型アドレス（Transparent Address） | taddrとも呼ばれます。tで始まります。すべて公開されています（Bitcoinと同様です）。 |
| 公開型トランザクション（Transparent Transaction） | 公開型アドレス間だけで行われるトランザクションで、すべての情報が公開されます。 |
| ターンスタイル（Turnstile） | 各シールドされたプールに入る価値と出る価値を追跡し、プールから入った以上の価値を出せないようにする会計ルールです。Zcashの歴史におけるすべてのプール移行で使われており、現在はOrchardからIronwoodへの移行を保護しています。[詳細はこちら](/zcash-tech/the-turnstile) |

## U

| 用語 | 定義 |
|------|-----------|
| 統一アドレス（Unified Address） | 現代的なアドレス形式（NU5で導入）で、1つの文字列で公開型とシールドされた支払いの両方に使えます。 |
| アップグレードの有効化（Upgrade Activation） | ネットワークアップグレード（例：NU5、NU6）が自動的に有効化される特定のブロック高です。 |

## V

| 用語 | 定義 |
|------|-----------|
| Viewing Key | 資金を使うことなく、シールドされたアドレスの残高とトランザクション履歴を閲覧できる秘密鍵です。 |

## W

| 用語 | 定義 |
|------|-----------|
| ウォレット（Wallet） | 秘密鍵を保管し、ZECの送受信を可能にするソフトウェアまたはハードウェアです。現在利用できるウォレットには、ZODL（iOS/Android）、Zingo!（モバイル/デスクトップ）、Zkool（モバイル/デスクトップ）、Zallet（フルノードウォレット、ベータ版）、Keystone（ハードウェア）があります。一覧は[Zcashエコシステムのウォレット](https://z.cash/ecosystem/?wallets=#tag-wallets)をご覧ください。 |
| WebZjs | ブラウザー環境向けにChainSafeが開発した、Zcash用の初のJavaScript SDKです。シールドされたZECをMetaMaskにもたらしたZcash Shielded Wallet snapの基盤となっています。 |

## X

| 用語 | 定義 |
|------|-----------|

## Y

| 用語 | 定義 |
|------|-----------|
| YWallet | Zcashに対応したプライバシー重視のウォレットで、Orchard、Sapling、公開型アドレスをサポートし、高速な同期で知られています。現在はメンテナンスされていません。開発者はIronwood向けに更新しないことを確認しており、ネットワークを追跡できなくなっています。同じ開発者によるZkoolが、メンテナンスされている後継です。 |

## Z

| 用語 | 定義 |
|------|-----------|
| Zcash | zk-SNARKsを使用するプライバシー重視の暗号資産です。公開型（Bitcoin方式）と完全にシールドされた支払いの両方に対応しています。 |
| Zcash Foundation | Zcashエコシステムを支援し、開発に資金を提供し、プライバシーを推進する独立非営利団体です。 |
| Zcashネットワーク | トランザクションを検証し、ブロックチェーンを維持するノードのピアツーピアネットワークです。 |
| ZEC | Zcashの公式通貨コードです。 |
| Z3スタック | 3つのプログラムで構成され、zcashdを置き換えます。ノード用のZebra、インデックス作成用のZaino、ウォレット用のZalletです。[Z3スタック](/zcash-tech/z3-stack) |
| Zerocash | Zcashの基礎となった学術プロトコル（2014年）です。 |
| Zaino | Zebraノードからウォレットデータを提供するインデクサーです。Zingo LabsがRustで開発しました。ライトウォレット向けにzcashdが担っていたインデックス作成を引き継ぎます。[Zaino](/zcash-tech/zaino) |
| Zakura | スケールを重視して構築された独立したZcashフルノードで、Sean BoweとDev Ojhaが主導しています。同期が高速で、ブロックをネイティブに刈り込みます。これに依存するソフトウェア向けに、その上でzcashdを実行できます。[Zakuraノード](/zcash-tech/zakura-node) |
| Zallet | zcashdウォレットに代わるウォレットです。最初からやり直すのではなく、既存の`wallet.dat`を移行してください。[Zallet](/zcash-tech/zallet)と[Zalletクイックリファレンス](/using-zcash/zallet-quick-reference-guide) |
| Zebra | zcashdに代わるフルノードで、Zcash Foundationがメンテナンスしています。検証ノードが必要な場合に実行してください。[Zebraフルノード](/zcash-tech/zebra-full-node) |
| zcashd | 最初のZcashフルノード兼ウォレットで、現在は廃止されています。バージョン6.20.0は2026年7月18日、ブロック3417100で自動停止し、NU6.3をサポートしたことはありません。代わりにZ3スタックまたはZakuraを実行してください。[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash改善提案です。プロトコル変更の提案と批准に使われる、コミュニティのガバナンスプロセスです。[ZIPリポジトリ](https://github.com/zcash/zips) |
| ZODL | Zcashオープン開発ラボです。Bootstrapとのガバナンス上の対立を受け、Josh Swihartと元Electric Coin Companyエンジニアリングチームが辞任した後、2026年初頭に設立した独立組織です。2026年3月にシード資金として2,500万ドル超を調達し、2026年2月にZashiから名称変更したZODLウォレットをメンテナンスしています。[zodl.com](https://zodl.com) |
| zk-SNARKs | ゼロ知識簡潔非対話型知識論証（Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge）です。Zcashのシールドされたトランザクションを支える暗号技術です。秘密情報を明かさずに、ある命題（例：有効な支出であること）を証明できます。 |
| ZSA（Zcashシールドされた資産） | Zcashのシールドされたプライバシーを受け継ぐ、ユーザー発行のトークンです。ZEC以外の資産もネットワーク上でプライベートに移動できます。[ZIP 226](https://zips.z.cash/zip-0226)で規定されています。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日もありません。 |

---

**最終更新日：** 2026年10月
**貢献をご希望ですか？** [GitHubでこのページを編集](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
