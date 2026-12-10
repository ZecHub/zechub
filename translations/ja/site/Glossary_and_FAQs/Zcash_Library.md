# Zcashライブラリ

Zcashに関連する主要な用語、概念、リソースを網羅した用語集です。リリースノート、フォーラムのスレッド、ウォレットの変更履歴に登場する用語を調べるための総合ライブラリです。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 用語 | 定義 |
|------|-----------|
| アクション | 個々の支出と出力に対して複数の証明を作成する代わりに、Orchardプロトコルはそれらを1つのアクションに統合します。 |
| アドレス | Zcashにはシールドされた（zaddr）アドレスと公開型（taddr）アドレスがあります。統合アドレス（UA）は複数の受信者タイプをまとめたもので、送信側のウォレットが双方で対応している最適なタイプを選べます。[ZIP 316](https://zips.z.cash/zip-0316)で規定されています。[統合アドレス](/zcash-tech/unified-addresses) |
| Arborist Call | Zcashプロトコルと研究開発の進捗を扱う隔週のミーティングです。ZcashコミュニティフォーラムとDiscordで開催されます。[ミーティングの議事録](https://github.com/ZcashCommunityGrants/arboretum-notes) / [フォーラムのお知らせ](https://forum.zcashcommunity.com) |
| 自動シールド | ユーザー（より具体的にはウォレット）が、公開型アドレスから最新のシールドされたZECプールへ資金を自動的に移動できる機能です。 |

## B

| 用語 | 定義 |
|------|-----------|
| ベンチマーク | マイナーは、Zcashのマイニングに使用される各種ハードウェアの効率に関する測定値を提出できます。[こちらをご覧ください](https://zcashbenchmarks.info) |
| ブロック | ブロックとは、ネットワーク上で送信された一連のトランザクションを含む、Zcashブロックチェーン上の記録です。平均すると約25秒ごとに新しいブロックがブロックチェーンに追加されます（2026年11月にNU7が有効化される前は75秒ごとでした）。 |
| ブロックエクスプローラー | ブロックチェーン上の過去および現在のすべてのトランザクションを確認するためのオンラインツールです。[Zcashブロックエクスプローラー](https://zcashexplorer.app/) |
| ブログ | [ZODLブログ（旧Electric Coin Co）](https://zodl.com/blog/) / [Zcash Foundationブログ](https://zfnd.org/blog/) / [ZecHubニュースレター](https://zechub.substack.com/) |
| Blossom | Zcashにおける3回目の主要なネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 用語 | 定義 |
|------|-----------|
| Canopy | Zcashにおける5回目の主要なネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| コミットメント方式 | コミッターが短い文字列を使って多項式へのコミットメントを行い、検証者がその文字列を使って、コミットされた多項式の主張された評価値を確認できるようにする方式です。Zcashプロトコルにおける通信コストの削減に役立ちます。 |
| コミュニティ | [公式Zcashコミュニティフォーラム](https://forum.zcashcommunity.com) / [ZcashコミュニティDiscord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash研究開発Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Zcashの既存のプルーフ・オブ・ワークと並行してプルーフ・オブ・ステークを稼働させる、ハイブリッド型のコンセンサス設計案です。Shielded Labsが作業を主導し、`crosslink_monolith`リポジトリからテストネットのFeature Netを運用しています。以前の`zebra-crosslink`プロトタイプのリポジトリは、2026年11月に廃止されました。現在、CrosslinkはZcashの一部ではありません。[Crosslinkプロトコル](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODLウォレットの機能です。シールドされたZECを使用して支出しながら、受取人が希望する資産とチェーンで支払いを受けられます。中央集権型取引所ではなく、NEAR Intentsを経由して送金します。 |
| Cypherpunkゼロ | ECC、イラストレーターのStranger Wolf、Mighty Jaxx、および選ばれたエコシステムパートナーによる、クリエイティブな世界観の構築と共同プロジェクトです。[Cypherpunkゼロのソーシャルページ](https://x.com/cypherpunkZero) / [OpenSeaコレクション](https://opensea.io/collection/cypherpunk-zero) |

## D

| 用語 | 定義 |
|------|-----------|
| DeFi | ZECとDeFiを統合するプロジェクト：[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| シールド解除 | zaddr（シールドされたアドレス）からtaddr（公開型アドレス）へトランザクションが送信されることを指します。トランザクションの送信元は確認できませんが、資金は誰でも見られる公開プールに入ります。 |
| デベロッパー向けリソース | [デベロッパー向けリソース](https://www.zcashcommunity.com/developers/) |
| ドキュメント | [公式ドキュメント](https://zcash.readthedocs.io/en/latest/) |

## E

| 用語 | 定義 |
|------|-----------|
| ECC | Zcashプロトコルを立ち上げたチームであるElectric Coin Companyは、以前はZcash社として知られていました。2026年1月、ガバナンスをめぐるBootstrap理事会との対立を受け、エンジニアリングチーム全員が辞任し、その後ZODLを設立しました。 |
| ECDSA | 楕円曲線デジタル署名アルゴリズムは、暗号学的に安全なデジタル署名方式です。ECDSAの署名・検証アルゴリズムは、楕円曲線上の点の乗算に基づいています。 |
| 教育 | Zcashについて解説する、学習を目的とした動画です。[こちら](https://www.zcashcommunity.com/zcash-education/) |
| 暗号化メモ | シールドされたアドレス宛てのトランザクションに追加できるフィールドで、支払いの受取人が確認できます。暗号化されたメモは送信者と受取人だけが確認できます。 |
| Equihash | Zcashで使用される、メモリ指向のプルーフ・オブ・ワーク・マイニングアルゴリズムです。 |
| イベント | Zcash関連イベントのカレンダーは、[Luma](https://luma.com/zcash)および[Zcash Foundation](https://zfnd.org/zf-events/)で確認できます。 |
| 取引所 | [Zcashに対応している取引所の一覧](https://z.cash/exchanges/) |

## F

| 用語 | 定義 |
|------|-----------|
| Fiat-Shamir | 対話型の知識証明をもとにデジタル署名を作成する手法です。これにより、基礎となる情報を明かさずに、ある事実（たとえば秘密を知っていること）を公開に証明できます。 |
| 形式検証 | テストだけに頼るのではなく、システムが仕様どおりに動作することを数学的に証明することです。Ironwoodアクション回路は、健全性のバグがないことを示すため、zkSecurityおよびZODLの貢献者によって定理証明器Leanを用いてこの方法で検証されました。 |
| 創設者報酬 | 各ブロック報酬の当初20%を創設者、ECC、およびZcash Foundationに割り当てる仕組みでした。2020年11月の最初の半減期で終了し、開発者基金に置き換えられました。現在は、Zcash Community Grantsの割り当てと、繰延開発者基金ロックボックスで構成されています（NU6を参照）。 |
| Free2Z | Zcashを活用した、匿名のコンテンツ公開とプライベートな寄付のためのツールです。[Free2Z](https://free2z.com) |
| FROST | ラウンド数を最適化した柔軟なSchnorrしきい値署名方式です。[研究論文](https://eprint.iacr.org/2020/852) |

## G

| 用語 | 定義 |
|------|-----------|
| ガバナンス | ZIPプロセスで決定された内容は、Zcash仕様とネットワークを稼働させるソフトウェアに反映されます。ネットワークの過半数がアップグレードを採用し、コンセンサスを損なわない場合、変更はオンチェーンで承認されます。[プロトコルの全履歴](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 用語 | 定義 |
|------|-----------|
| Halo | トラステッドセットアップなしで回路をアップグレードできるため、Zcashのシールドされたプロトコルを将来の改善や拡張により柔軟に対応させられます。[技術解説](https://z.cash/learn/what-is-halo-for-zcash/) |
| HDウォレット | 階層的決定性ウォレットは、1つのシードから一連の鍵ペアを生成します。利便性と管理のしやすさに加えて、高度なセキュリティも提供します。 |
| Heartwood | Zcashにおける4回目の主要なネットワークアップグレードです。[詳細はこちら](https://z.cash/upgrade/heartwood/) |

## I

| 用語 | 定義 |
|------|-----------|
| インデックス | CoinDeskのZCXインデックスは、Zcashの米ドル換算リアルタイム現物レートを示します。[価格インデックス](https://www.coindesk.com/indices/zcx/) |
| 統合 | 複数のサードパーティプロバイダーを通じてZcash paymentsを受け付けられます。[決済プロセッサ](/using-zcash/payment-processors) |
| 対話型証明システム | 計算を、証明者と検証者という2者間のメッセージ交換としてモデル化する抽象機械です。 |
| 投資 | Zcashへの投資機会を求める機関投資家やファミリーオフィス向けに、さまざまな金融商品が用意されています。[一覧はこちら](https://z.cash/investors/) |
| Ironwood | ネットワークアップグレードNU6.3は、2026年7月28日にブロック3,428,143でメインネットに導入されました。Ironwoodは、修正されたOrchard回路を基盤とする新しいシールドプールを追加し、元のOrchardプールを封鎖します。これにより、流通供給量が正しいことを誰でも確認できるようになります。コンセンサスルールは[ZIP 258](https://zips.z.cash/zip-0258)で規定されています。[Ironwood](/zcash-tech/ironwood) |

## J

| 用語 | 定義 |
|------|-----------|
| JubJub | zk-SNARK回路で効率的に実装できるよう設計された楕円曲線です。 |

## K

| 用語 | 定義 |
|------|-----------|
| Keystoneウォレット | ZODLと互換性があり、オフライン環境で使用するハードウェアウォレットです。Zcash（Orchardシールドされた）にネイティブ対応しています。コールド署名に使用できます。[Keystone](https://keyst.one) |

## L

| 用語 | 定義 |
|------|-----------|
| レイヤー1 | ベースとなるネットワークとその基盤インフラを指します。レイヤー1ブロックチェーンは、別のネットワークを必要とせずにトランザクションを検証し、確定できます。ZcashはL1ブロックチェーンです。 |
| librustzcash | Zcashを扱うための、すべてのクレートと依存関係を含むRustワークスペースです。[リポジトリ](https://github.com/zcash/librustzcash) |
| lightwalletd | ライトクライアントにブロックチェーン情報を提供する、ステートレスなサーバーです。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 用語 | 定義 |
|------|-----------|
| 指標 | ネットワーク指標は[こちら](https://tokenterminal.com/explorer/projects/zcash/metrics/all)で確認できます。 |
| メタデータ | ユーザーのZcashトランザクションに付随して生成されるデータです。ブロック高、トランザクションのバージョン、有効期限のブロック高などが含まれる場合があります。 |
| モバイルSDK | AndroidをZcashに接続する軽量SDKです。サードパーティのAndroidアプリでシールドされたトランザクションを送受信できるようにします。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| マイニング | 各ブロックについて、Zcashネットワーク内のノードが、自己調整型の難易度に基づいて複雑な数学的計算を行い、解を見つけるために競い合うプロセスです。[ガイド](https://z.cash/mining-zcash/) |
| マルチシグ | 資金を支出する際に複数の秘密鍵による署名を必要とするアドレスです。ネイティブのマルチシグスクリプトは公開型アドレスでのみ機能します。シールドされたしきい値署名はFROSTとともに開発されています。 |

## N

| 用語 | 定義 |
|------|-----------|
| ネットワーク持続可能性メカニズム（NSM） | プロトコルの長期的なセキュリティ予算を新規発行だけに依存させないため、トランザクション手数料の一部をバーンするというShielded Labsからの提案です。ZIP 234で規定されており、2026年に審査中です。 |
| Nighthawk | Nighthawk Appsが提供していた、以前のZcashモバイルウォレットです。同社のZcashウォレットはすでに保守されておらず、Nighthawk Wallet 3.0は代わりにDarkFi向けに開発されています。古いNighthawkシードから資金を移動する方法は、[資金の復元](/using-zcash/recovering-funds)をご覧ください。 |
| Noirウォレット | Zcash Community GrantsがサポートするZcashブラウザー拡張ウォレットです。QRコードや手動送金に頼らず、シールドされたZECをブラウザーアプリケーションに直接接続できます。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcashにおける6回目の主要なネットワークアップグレードです。Orchardシールドプールと統合アドレスが導入されます。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcashにおける7回目の主要なネットワークアップグレードです。ブロック報酬を調整し、Zcash Community Grantsプログラムと繰延開発者基金ロックボックスに資金を割り当てます。2024年後半に有効化されました。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwoodの次のネットワークアップグレードです。2026年11月6日（UTC）、ブロック高3,543,405でメインネットに有効化されました。[ZIP 259](https://zips.z.cash/zip-0259)に基づき、25秒ブロック（ZIP 218）、手数料の再利用を伴うネットワーク持続可能性メカニズム（ZIP 235および237）、およびバージョン4トランザクションの終了が導入されます。その結果、Sproutの資金は支出できなくなります（ZIP 2003）。新たなトランザクション形式は追加されません。TachyonとZcashシールドアセットは対象外です。 |

## O

| 用語 | 定義 |
|------|-----------|
| オブリビアス同期 | Project Tachyonで開発中の手法です。ウォレットが、どのノートについて問い合わせているかを明かさずに、信頼できないサーバーから必要なデータを要求できます。プロトコルによってヌリファイアが関連付け不能な形で変化するため、サーバーがユーザーのヌリファイアを知ることはありません。[解説記事](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | NU5で導入されたシールドプールです。健全性のバグが見つかった後、Ironwoodによって封鎖されたため、現在はOrchard内で送受信できません。資金はターンスタイルを通じてのみ外部に移動できます。[シールドプール](/using-zcash/shielded-pools) |
| Overwinter | Zcashにおける最初のネットワークアップグレードです。[詳細はこちら](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 用語 | 定義 |
|------|-----------|
| 支払い | 複数の決済プロバイダーを通じて、Zcashを日常の買い物に利用できます。[決済アプリ](https://z.cash/pay-with-zcash/) |
| PCD（証明付きデータ） | データがその正しさを示す証明とともに送られる基本要素です。そのため、データを組み合わせると証明も組み合わされます。Project Tachyonは、PCDを中心にシールドされたプロトコルを再構築します。ウォレットがチェーンを再スキャンする代わりに、自身の残高が正しいことを示す再帰的な証明を各自で保持できるようにします。Zcashの実装は[Ragu](https://github.com/tachyon-zcash/ragu)で、Haloに従い、トラステッドセットアップを必要としません。 |
| ピアツーピアネットワーク | P2Pネットワークは、分散化の概念に基づいています。ブロックチェーン技術の基盤となるアーキテクチャです。 |
| PIR（プライベート情報検索） | どの記録を要求したかをサーバーに知られずに、サーバーから記録を取得するための技術です。ライトウォレットが検索内容を漏らさず必要な情報を取得する方法として、Zcash向けに活発な研究が進められています。 |
| ポッドキャスト | [Radiolab（Zcashセレモニー）](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast en Español](https://www.youtube.com/@ZcastEsp) |

## Q

| 用語 | 定義 |
|------|-----------|
| QRコード（QR Code） | Zcashアドレス（address）をエンコードして、簡単にスキャンできるようにする機械可読コードです。統合アドレス（UA）は、通常、最新のZcashウォレット（Wallet）でQRコードを使って共有されます。 |
| 量子回復可能性（Quantum Recoverability） | Ironwoodノート（note）の特性で、[ZIP 2005](https://zips.z.cash/zip-2005)で規定されています。将来、量子コンピューターが現在それを保護している暗号を破った場合でも、コインのオンチェーン記録を回復可能な状態に保ちます。これは量子耐性ではなく回復手段であり、Ironwoodノートに適用されるもので、既存のSprout、Sapling、Orchardの資金には適用されません。 |

## R

| 用語 | 定義 |
|------|-----------|
| リカバリーフレーズ（Recovery Phrase） | ウォレットのバックアップと復元に使う12語または24語のフレーズです。Zcashでは、このフレーズから支出鍵とビューイングキーを再生成するため、資金の復旧とセキュリティにとって非常に重要です。 |

## S

| 用語 | 定義 |
|------|-----------|
| Sapling | シールドされたトランザクション（transaction）の効率を大幅に向上させ、モバイルでの利用への道を開いた、大規模なネットワークアップグレード（network upgrade）です。ブロック高419200で有効化されました。 |
| 選択的開示（Selective Disclosure） | シールドされたアドレスの所有者が、他のすべての人にはデータを非公開にしたまま、ビューイングキーや支払いの開示情報を第三者と選択的に共有できる仕組みです。 |
| シールドされたアドレス（Shielded Address） | zaddrとも呼ばれます。zで始まります。zk-SNARKsを使って、送信者、受信者、金額、メモ（memo）を隠します。 |
| Shielded Labs | Zcashプロトコルの経済設計とコンセンサス（consensus）に取り組む独立組織です。現在、Crosslinkとネットワーク持続可能性メカニズムを主導しています。[GitHub](https://github.com/ShieldedLabs) |
| シールドされたトランザクション（Shielded Transaction） | シールドされたアドレス間でのみ行われるトランザクションです。ブロックチェーン（blockchain）上で完全にプライベートです。 |
| Sol/s | 1秒あたりのソリューション数です。Equihashのマイニング（mining）性能を測定します。 |
| 支出鍵（Spending Key） | シールドされたアドレスから資金を使うことを可能にする秘密鍵です（残高と履歴の閲覧も可能です）。 |
| Sprout | Zcashの初期のシールドされたプロトコルバージョンです（2016年に公開）。 |

## T

| 用語 | 定義 |
|------|-----------|
| Tachyon | Zcashのスケーリング（scaling）プログラムです。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日もありません。すべてのブロックをスキャンする方式から、プルーフを伴うウォレットの状態、オブリビアス同期、プルーニング可能なノードの状態へと移行し、シールドされたトランザクションの処理能力を毎秒数千件にすることを目指しています。[プロジェクトサイト](https://tachyon.z.cash/overview/) |
| TAZ | テストネットZcash（価値のないテスト用通貨）です。 |
| テストネット（Testnet） | メインネットの前にアップグレードや機能をテストするための、独立したブロックチェーンです。 |
| トレーリングファイナリティレイヤー（Trailing Finality Layer、TFL） | Zcashのプルーフ・オブ・ワークチェーンの後方にファイナリティレイヤーを追加し、マイニングを置き換えずに直近のブロックを確定できるようにする研究です。Crosslinkは、この研究から生まれた設計です。 |
| トランザクション（Transaction） | ユーザー間の支払いで、ネットワークに送信され、最終的にブロック内で承認されます。 |
| トランザクションの有効期限（Transaction Expiry） | マイニングされていない支払いを取り込めるブロック高の上限です。有効期限のブロック高Nが0以外の通常の支払いは、ブロックN以前にマイニングできますが、N+1ではマイニングできません。ブロック高を0にすると有効期限は無効になります。これは自動返金タイマーではありません。[ZIP 203](https://zips.z.cash/zip-0203) |
| トランザクション手数料（Transaction Fee） | デフォルトの手数料は0.0001 ZECです。手数料を高くすると優先されます。手数料が非常に低いと、遅延や有効期限切れが起こる場合があります。 |
| 公開型アドレス（Transparent Address） | taddrとも呼ばれます。tで始まります。完全に公開されています（Bitcoinと同様です）。 |
| 公開型トランザクション（Transparent Transaction） | 公開型アドレス間でのみ行われるトランザクションで、すべての情報が公開されます。 |
| ターンスタイル（Turnstile） | 各シールドされたプールに出入りする価値を追跡し、プールが流入した額を超えて価値を払い出せないようにする会計ルールです。Zcashの歴史における各プールの移行で使われており、現在はOrchardからIronwoodへの移行を保護しています。[詳細](/zcash-tech/the-turnstile) |

## U

| 用語 | 定義 |
|------|-----------|
| 統合アドレス（Unified Address） | 1つの文字列で公開型とシールドされた支払いの両方に対応する最新のアドレス形式です（NU5で導入）。 |
| アップグレードの有効化（Upgrade Activation） | ネットワークアップグレード（例：NU5、NU6）が自動的に有効化される特定のブロック高です。 |

## V

| 用語 | 定義 |
|------|-----------|
| Viewing Key | 資金を使うことなく、シールドされたアドレスの残高とトランザクション履歴を閲覧できる秘密鍵です。 |

## W

| 用語 | 定義 |
|------|-----------|
| ウォレット（Wallet） | 秘密鍵を保管し、ZECの送受信を可能にするソフトウェアまたはハードウェアです。現在利用できるウォレットには、ZODL（iOS/Android）、Zingo!（モバイル/デスクトップ）、Zkool（モバイル/デスクトップ）、Zallet（フルノードウォレット、ベータ版）、Keystone（ハードウェア）があります。全リストは[Zcashエコシステムのウォレット](https://z.cash/ecosystem/?wallets=#tag-wallets)をご覧ください。 |
| WebZjs | ブラウザー環境向けにChainSafeが開発した、Zcash用の初のJavaScript SDKです。MetaMaskにシールドされたZECをもたらしたZcash Shielded Wallet snapの基盤となっています。 |

## X

| 用語 | 定義 |
|------|-----------|

## Y

| 用語 | 定義 |
|------|-----------|
| YWallet | Orchard、Sapling、公開型アドレスに対応し、高速な同期で知られる、プライバシー重視のZcashウォレットです。現在はメンテナンスされていません。デベロッパーはIronwood向けに更新しないことを確認しており、そのためネットワークを追跡できなくなっています。同じデベロッパーによるZkoolが、メンテナンス中の後継ウォレットです。 |

## Z

| 用語 | 定義 |
|------|-----------|
| Zcash | zk-SNARKsを使用する、プライバシー重視の暗号資産です。公開型（Bitcoin形式）と完全にシールドされた支払いの両方に対応します。 |
| Zcash Foundation | Zcashエコシステムを支援し、開発に資金を提供し、プライバシーを推進する独立非営利団体です。 |
| Zcashネットワーク | トランザクションを検証し、ブロックチェーンを維持するノード（node）のピアツーピアネットワークです。 |
| ZEC | Zcashの公式通貨コードです。 |
| Z3スタック（Z3 stack） | 連携してzcashdを置き換える3つのプログラムです。ノード用のZebra、インデックス作成用のZaino、ウォレット用のZalletです。[Z3スタック](/zcash-tech/z3-stack) |
| Zerocash | Zcashの基礎となった学術プロトコル（2014年）です。 |
| Zaino | Zebraノードからウォレットデータを提供するインデクサーで、Zingo LabsがRustで開発しました。ライトウォレット向けにzcashdが担っていたインデックス作成を引き継ぎます。[Zaino](/zcash-tech/zaino) |
| Zakura | スケールを重視して開発された、独立したZcashフルノードです。Sean BoweとDev Ojhaが主導しています。同期が速く、ブロックをネイティブにプルーニングします。また、依存するソフトウェア向けにzcashdをその上で実行できます。[Zakuraノード](/zcash-tech/zakura-node) |
| Zallet | zcashdウォレットに代わるウォレットです。最初からやり直すのではなく、既存の`wallet.dat`を移行してください。[Zallet](/zcash-tech/zallet)と[Zalletクイックリファレンス](/using-zcash/zallet-quick-reference-guide) |
| Zebra | zcashdに代わるフルノードで、Zcash Foundationがメンテナンスしています。検証を行うノードが必要な場合は、これを実行してください。[Zebraフルノード](/zcash-tech/zebra-full-node) |
| zcashd | 初期のZcashフルノード兼ウォレットで、現在は廃止されています。バージョン6.20.0は2026年7月18日、ブロック3417100で自動停止し、NU6.3には一度も対応しませんでした。代わりにZ3スタックまたはZakuraを実行してください。[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash改善提案です。プロトコル変更を提案し、承認するために使われるコミュニティのガバナンスプロセスです。[ZIPリポジトリ](https://github.com/zcash/zips) |
| ZODL | Zcash Open Development Labです。Bootstrapとのガバナンス上の対立をめぐり、Electric Coin Companyのエンジニアリングチームが辞任した後、Josh Swihartと元チームによって2026年初頭に設立された独立組織です。2026年3月にシード資金として2,500万ドル超を調達し、2026年2月にZashiから改称されたZODLウォレットをメンテナンスしています。[zodl.com](https://zodl.com) |
| zk-SNARKs | ゼロ知識簡潔非対話型知識論証（Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge）です。Zcashのシールドされたトランザクションを支える暗号技術です。秘密情報を明かさずに、ある命題（例：支出が有効であること）を証明できます。 |
| ZSA（Zcashシールドされたアセット） | ユーザーが発行するトークンで、Zcashのシールドされたプライバシーを受け継ぎ、ZEC以外のアセットもネットワーク上でプライベートに移動できます。[ZIP 226](https://zips.z.cash/zip-0226)で規定されています。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日もありません。 |

---

**最終更新日：** 2026年10月
**貢献をご希望ですか？** [GitHubでこのページを編集](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)
