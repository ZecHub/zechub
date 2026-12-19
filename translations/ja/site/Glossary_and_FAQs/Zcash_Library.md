# Zcash ライブラリ

Zcashに関連する重要な用語、概念、リソースを網羅した用語集です。リリースノート、フォーラムのスレッド、ウォレットの変更履歴に登場する用語を調べるための総合ライブラリです。

<LibraryTools letters="A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z" />


## A

| 用語 | 定義 |
|------|-----------|
| アクション | SpendとOutputごとに個別のプルーフを複数作成する代わりに、Orchardプロトコルではそれらを1つのアクションにまとめます。 |
| アドレス | Zcashにはシールドされたアドレス（zaddr）と公開型アドレス（taddr）があります。統合アドレス（UA）は複数の受信者タイプをまとめ、送信側のウォレットが双方でサポートされる最適なタイプを選べるようにします。[ZIP 316](https://zips.z.cash/zip-0316)で規定されています。[統合アドレス](/zcash-tech/unified-addresses) |
| Arborist Call | Zcashプロトコルと研究開発の最新情報を扱う隔週のミーティングです。ZcashコミュニティフォーラムとDiscordで開催されます。[議事録](https://github.com/ZcashCommunityGrants/arboretum-notes) / [フォーラムでのお知らせ](https://forum.zcashcommunity.com) |
| 自動シールド | ユーザー（より具体的にはウォレット）が、公開型アドレスから最新のシールドされたZECプールへ資金を自動的に移動できるようにします。 |

## B

| 用語 | 定義 |
|------|-----------|
| ベンチマーク | マイナーは、Zcashのマイニングに使用される各種ハードウェアの効率に関する指標を提出できます。[こちらで確認](https://zcashbenchmarks.info) |
| ブロック | ブロックはZcashブロックチェーン上の記録で、ネットワーク上で送信された一連のトランザクションを含みます。平均すると約25秒ごとに新しいブロックがブロックチェーンに追加されます（2026年11月にNU7が有効化される前は75秒でした）。 |
| ブロックエクスプローラー | ブロックチェーン上の過去および現在のすべてのトランザクションを閲覧するオンラインツールです。[Zcashブロックエクスプローラー](https://zcashexplorer.app/) |
| ブログ | [ZODLブログ（旧Electric Coin Co）](https://zodl.com/blog/) / [Zcash Foundationブログ](https://zfnd.org/blog/) / [ZecHubニュースレター](https://zechub.substack.com/) |
| Blossom | Zcashの3番目のメジャーネットワークアップグレードです。[詳細](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#blossom) |

## C

| 用語 | 定義 |
|------|-----------|
| Canopy | Zcashの5番目のメジャーネットワークアップグレードです。[詳細](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html?highlight=orchard#canopy) |
| コミットメント方式 | コミッターが多項式に対するコミットメントを短い文字列で作成し、検証者がその文字列を使って、コミットされた多項式の申告された評価値を確認できるようにします。Zcashプロトコルの通信コスト削減に役立ちます。 |
| コミュニティ | [公式Zcashコミュニティフォーラム](https://forum.zcashcommunity.com) / [ZcashコミュニティDiscord](https://discord.com/channels/669694001464737815/669694001921654794) / [Zcash研究開発Discord](https://discord.com/invite/6AK7keWFaK) / [Reddit](https://www.reddit.com/r/zec/) / [Telegram](https://t.me/Zcash_Community) / [X](https://x.com/zcash) |
| Crosslink | Zcashの既存のプルーフ・オブ・ワークと並行してプルーフ・オブ・ステークを稼働させる、提案中のハイブリッド型コンセンサス設計です。Shielded Labsが作業を主導し、`crosslink_monolith`リポジトリからFeature Netテストネットを運用しています。以前の`zebra-crosslink`プロトタイプリポジトリは2026年11月に廃止されました。現在、CrosslinkはZcashの一部ではありません。[Crosslinkプロトコル](/zcash-tech/crosslink-protocol) |
| CrossPay | ZODLウォレットの機能です。シールドされたZECを使って支払いを行い、受取人が希望する資産とチェーンで受け取れるようにします。中央集権型の取引所ではなく、NEAR Intentsを経由します。 |
| Cypherpunk Zero | ECC、イラストレーターのStranger Wolf、Mighty Jaxx、および選ばれたエコシステムパートナーによる、クリエイティブなユニバースと共同プロジェクトです。[CypherpunkZeroのソーシャルメディア](https://x.com/cypherpunkZero) / [OpenSeaコレクション](https://opensea.io/collection/cypherpunk-zero) |

## D

| 用語 | 定義 |
|------|-----------|
| DeFi | ZECをDeFiに統合するプロジェクト：[Maya Protocol](https://www.mayaprotocol.com/ecosystem#user-interfaces/) / [NEAR Intents](https://near-intents.org/) / [ZenRock](https://app.zenrocklabs.io/) / [ShapeShift](https://app.shapeshift.com/) / [LeoDex](https://leodex.io/) / [THORSwap](https://app.thorswap.finance/) |
| シールド解除 | zaddr（シールドされたアドレス）からtaddr（公開型アドレス）へトランザクションが送信されることを指します。トランザクションの送信元は見えませんが、資金は公開された価値プールに入ります。 |
| 開発者向けリソース | [開発者向けリソース](https://www.zcashcommunity.com/developers/) |
| ドキュメント | [公式ドキュメント](https://zcash.readthedocs.io/en/latest/) |

## E

| 用語 | 定義 |
|------|-----------|
| ECC | Zcashプロトコルを立ち上げたチームであるElectric Coin Companyです。以前はZcashCompanyとして知られていました。ガバナンスをめぐるBootstrapの理事会との対立を受け、エンジニアリングチーム全員が2026年1月に辞職し、その後ZODLを設立しました。 |
| ECDSA | 楕円曲線デジタル署名アルゴリズムは、暗号学的に安全なデジタル署名方式です。ECDSAの署名・検証アルゴリズムは、楕円曲線上の点の乗算に基づいています。 |
| 教育 | Zcashを解説する学習向け動画です。[こちら](https://www.zcashcommunity.com/zcash-education/) |
| 暗号化メモ | シールドされたアドレス宛てのトランザクションに追加できるフィールドで、支払いの受取人に表示されます。暗号化されたメモは送信者と受取人だけが確認できます。 |
| Equihash | Zcashで使われる、メモリを重視したプルーフ・オブ・ワークのマイニングアルゴリズムです。 |
| イベント | Zcash関連イベントのカレンダーは、[Luma](https://luma.com/zcash)および[Zcash Foundation](https://zfnd.org/zf-events/)で確認できます。 |
| 取引所 | [Zcashに対応する取引所の一覧](https://z.cash/exchanges/) |

## F

| 用語 | 定義 |
|------|-----------|
| Fiat-Shamir | 対話型の知識プルーフをもとにデジタル署名を作成する手法です。これにより、ある事実（たとえば秘密を知っていること）を、根拠となる情報を明かさずに公開で証明できます。 |
| 形式検証 | テストだけに頼らず、システムが仕様どおりに動作することを数学的に証明します。IronwoodAction回路は、健全性に関するバグがないことを示すため、zkSecurityとZODLの貢献者がLean定理証明支援系を使ってこの方法で検証しました。 |
| 創設者報酬 | 各ブロック報酬の当初20％を創設者、ECC、Zcash Foundationに分配する仕組みでした。2020年11月の最初の半減期に終了し、開発者基金に置き換えられました。現在の開発者基金はZcash Community Grantsの取り分と、繰延開発者基金ロックボックスで構成されています（NU6参照）。 |
| Free2Z | Zcashを利用した、匿名コンテンツとプライベートな寄付のためのツールです。[Free2Z](https://free2z.com) |
| FROST | ラウンド数を最適化した柔軟なSchnorr閾値署名方式です。[研究論文](https://eprint.iacr.org/2020/852) |

## G

| 用語 | 定義 |
|------|-----------|
| ガバナンス | ZIPプロセスでの決定は、Zcash仕様とネットワークを稼働させるソフトウェアに反映されます。ネットワークの過半数がアップグレードを採用し、コンセンサスを損なわない場合、変更はオンチェーンで承認されます。[プロトコルの全履歴](https://zfnd.org/protocol-agreements-and-major-decisions/) |

## H

| 用語 | 定義 |
|------|-----------|
| Halo | トラステッドセットアップなしで回路をアップグレードできるようにし、Zcashのシールドされたプロトコルを将来の改良や拡張に向けて、より柔軟にします。[技術解説](https://z.cash/learn/what-is-halo-for-zcash/) |
| HDウォレット | 階層的決定性ウォレットは、1つのシードから一連の鍵ペアを生成し、利便性と管理のしやすさに加えて高いセキュリティを提供します。 |
| Heartwood | Zcashの4番目のメジャーネットワークアップグレードです。[詳細](https://z.cash/upgrade/heartwood/) |

## I

| 用語 | 定義 |
|------|-----------|
| インデックス | CoinDeskのZCXインデックスは、Zcashの米ドル換算リアルタイム現物レートを示します。[価格インデックス](https://www.coindesk.com/indices/zcx/) |
| 統合 | 複数のサードパーティプロバイダーを通じてZcash paymentsを受け付けられます。[決済プロセッサー](/using-zcash/payment-processors) |
| 対話型プルーフシステム | 計算を2者間のメッセージ交換としてモデル化する抽象機械です。2者は証明者と検証者です。 |
| 投資 | Zcashへの投資機会を求める機関投資家やファミリーオフィス向けに、さまざまな金融商品があります。[一覧](https://z.cash/investors/) |
| Ironwood | ネットワークアップグレードNU6.3です。2026年7月28日、ブロック3,428,143からメインネットで稼働しています。Ironwoodでは、修正済みのOrchard回路を基盤とする新しいシールドされたプールを追加し、元のOrchardプールを封鎖します。これにより、流通供給量に問題がないことを誰でも確認できます。コンセンサスルールは[ZIP258](https://zips.z.cash/zip-0258)で規定されています。[Ironwood](/zcash-tech/ironwood) |

## J

| 用語 | 定義 |
|------|-----------|
| JubJub | zk-SNARK回路で効率的に実装できるよう設計された楕円曲線です。 |

## K

| 用語 | 定義 |
|------|-----------|
| Keystoneウォレット | ネイティブのZcash（Orchardシールドされた）サポートを備えたエアギャップ型ハードウェアウォレットで、コールド署名のためにZODLと互換性があります。[Keystone](https://keyst.one) |

## L

| 用語 | 定義 |
|------|-----------|
| レイヤー1 | 基盤となるネットワークとそのインフラを指します。レイヤー1ブロックチェーンは、別のネットワークを必要とせずにトランザクションを検証し、確定できます。ZcashはL1ブロックチェーンです。 |
| librustzcash | Zcashの作業に必要なすべてのクレートと依存関係を含むRustワークスペースです。[リポジトリ](https://github.com/zcash/librustzcash) |
| lightwalletd | ライトクライアントにブロックチェーン情報を提供する、ステートレスサーバーです。[lightwalletd](https://zcash.readthedocs.io/en/latest/rtd_pages/lightclient_support.html) |

## M

| 用語 | 定義 |
|------|-----------|
| 指標 | ネットワーク指標は[こちらで確認できます](https://tokenterminal.com/explorer/projects/zcash/metrics/all) |
| メタデータ | ユーザーのZcashトランザクションとともに生成されるデータです。ブロック高、トランザクションのバージョン、有効期限のブロック高などが含まれる場合があります。 |
| モバイルSDK | AndroidをZcashに接続する軽量SDKで、サードパーティのAndroidアプリがシールドされたトランザクションを送受信できるようにします。[GitHub](https://github.com/zcash/zcash-android-wallet-sdk) |
| マイニング | ブロックごとにZcashネットワークのノードが、自己調整型の難易度に基づく解を見つけるため、複雑な数学計算を行って競い合うプロセスです。[ガイド](https://z.cash/mining-zcash/) |
| マルチシグ | 資金を使用する際に、複数の秘密鍵による署名を必要とするアドレスです。ネイティブのマルチシグスクリプトは公開型アドレスでのみ動作します。シールドされた閾値署名はFROSTとともに開発が進められています。 |

## N

| 用語 | 定義 |
|------|-----------|
| ネットワーク持続可能性メカニズム（NSM） | プロトコルの長期的なセキュリティ予算が発行だけに依存しないよう、トランザクション手数料の一部をバーンするというShielded Labsからの提案です。ZIP234で規定され、2026年に審査中です。 |
| Nighthawk | Nighthawk Appsが提供していた、以前のZcashモバイルウォレットです。Zcashウォレットは保守されておらず、Nighthawk Wallet 3.0はDarkFi向けに開発されています。古いNighthawkシードから資金を移動する方法は、[資金の復元](/using-zcash/recovering-funds)を参照してください。 |
| Noirウォレット | Zcash Community GrantsがサポートするZcashブラウザー拡張ウォレットです。シールドされたZECをブラウザーアプリケーションに直接接続し、QRコードや手動送金に頼らずに利用できます。[zknoir.com](https://www.zknoir.com/) |
| NU5 | Zcashの6番目のメジャーネットワークアップグレードです。Orchardシールドされたプールと統合アドレスを導入しました。[詳細](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu5) |
| NU6 | Zcashの7番目のメジャーネットワークアップグレードです。ブロック補助金を調整し、Zcash Community Grantsプログラムと繰延開発者基金ロックボックスに資金を割り当てます。2024年後半に有効化されました。[詳細](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#nu6) |
| NU7 | Ironwoodの次のネットワークアップグレードです。2026年11月6日（UTC）、ブロック高3,543,405でメインネットに有効化されました。[ZIP259](https://zips.z.cash/zip-0259)に基づき、25秒ブロック（ZIP218）、手数料の再利用を伴うネットワーク持続可能性メカニズム（ZIP 235と237）、およびバージョン4トランザクションの終了が導入されます。その結果、Sproutの資金は使用できなくなります（ZIP2003）。新しいトランザクション形式は追加されません。TachyonとZcashシールドされたアセットは含まれません。 |

## O

| 用語 | 定義 |
|------|-----------|
| 覗き見されない同期 | Project Tachyonで開発中の手法です。ウォレットが、どのノートについて問い合わせているかを明かさずに、信頼できないサーバーから必要なデータを取得できます。プロトコルがヌリファイアを関連付け不能な方法で変化させるため、サーバーがヌリファイアを知ることはありません。[解説記事](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| Orchard | NU5で導入されたシールドされたプールです。健全性に関するバグが見つかったため、Ironwoodが封鎖しました。そのため、Orchard内で送受信することはできなくなりました。資金を外に出すにはターンスタイルだけを使えます。[シールドされたプール](/using-zcash/shielded-pools) |
| Overwinter | Zcashの1番目のネットワークアップグレードです。[詳細](https://zcash.readthedocs.io/en/latest/rtd_pages/nu_dev_guide.html#overwinter) |

## P

| 用語 | 定義 |
|------|-----------|
| 支払い | 複数の決済プロバイダーを通じて、Zcashを日常の買い物に利用できます。[決済アプリ](https://z.cash/pay-with-zcash/) |
| PCD（プルーフ付きデータ） | データ自体の正しさを示すプルーフとともにデータを伝達する基本要素です。そのため、データを組み合わせるとプルーフも組み合わされます。Project Tachyonは、PCDを中心にシールドされたプロトコルを再構築します。これにより、チェーンを再スキャンする代わりに、各ウォレットが自分の残高が正しいことを示す再帰的なプルーフを持ち運べます。Zcash実装は[Ragu](https://github.com/tachyon-zcash/ragu)で、Haloに準拠し、トラステッドセットアップを必要としません。 |
| ピアツーピアネットワーク | P2Pネットワークは分散化の考え方に基づいています。ブロックチェーン技術の基盤となるアーキテクチャです。 |
| PIR（プライベート情報検索） | サーバーにどのレコードを要求したかを知られずに、サーバーからレコードを取得する技術です。Zcashで研究が進められており、ライトウォレットが何を探しているかを漏らさずに必要なデータを取得する方法として検討されています。 |
| ポッドキャスト | [Radiolab（ZcashCeremony）](https://archive.org/details/radiolab_podcast17crypto_zcash_ceremony) / [RealVisionFinance](https://www.youtube.com/watch?v=ibA_4kwd_YI) / [EthDenver](https://www.youtube.com/watch?v=t62isi58XcQ) / [UpOnlyPodcast](https://www.youtube.com/watch?v=AjC9T938o3Q) / [Zcast en Español](https://www.youtube.com/@ZcastEsp) |

## Q

| 用語 | 定義 |
|------|-----------|
| QRコード | Zcashアドレスをエンコードし、簡単にスキャンできるようにする機械可読コードです。統合アドレス（Unified Addresses、UA）は、通常、最新のZcashウォレットでQRコードを使って共有されます。 |
| 量子回復可能性（Quantum Recoverability） | [ZIP 2005](https://zips.z.cash/zip-2005)で規定されたIronwoodノートの特性で、将来、量子コンピューターが現在それを保護している暗号を破った場合でも、コインのオンチェーン記録を回復できるようにします。これは量子耐性ではなく、回復手段です。また、対象はIronwoodノートであり、既存のSprout、Sapling、Orchardの資金には適用されません。 |

## R

| 用語 | 定義 |
|------|-----------|
| リカバリーフレーズ（Recovery Phrase） | ウォレットのバックアップと復元に使う12語または24語の並びです。Zcashでは、このフレーズから支出鍵とビューイングキーが再生成されるため、資金の復元とセキュリティに欠かせません。 |

## S

| 用語 | 定義 |
|------|-----------|
| Sapling | シールドされたトランザクションの効率を大幅に向上させ、モバイルでの普及への道を開いた大規模なネットワークアップグレードです。ブロック高419200で有効化されました。 |
| 選択的開示（Selective Disclosure） | シールドされたアドレスの所有者が、他のすべての人にデータを非公開に保ちながら、ビューイングキーや支払いの開示情報を第三者と選択的に共有できます。 |
| シールドされたアドレス（Shielded Address） | zaddrとも呼ばれます。zで始まります。zk-SNARKsを使って送信者、受信者、金額、メモを隠します。 |
| Shielded Labs | Zcashプロトコルの経済設計とコンセンサスに取り組む独立組織です。現在、Crosslinkとネットワーク持続可能性メカニズムを主導しています。[GitHub](https://github.com/ShieldedLabs) |
| シールドされたトランザクション（Shielded Transaction） | シールドされたアドレス間のみで行われるトランザクションです。ブロックチェーン上で完全にプライベートです。 |
| Sol/s | 1秒あたりの解の数で、Equihashのマイニング性能を測定します。 |
| 支出鍵（Spending Key） | シールドされたアドレスから資金を使うための秘密鍵です（残高や履歴の閲覧にも使えます）。 |
| Sprout | Zcashの最初のシールドプロトコルバージョンです（2016年にローンチ）。 |

## T

| 用語 | 定義 |
|------|-----------|
| Tachyon | Zcashのスケーリングプログラムです。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日はありません。すべてのブロックをスキャンする方式から、証明を伴うウォレット状態、オブリビアス同期、刈り込み可能なノード状態へとウォレットを移行させ、シールドされた処理能力を毎秒数千件のトランザクションに引き上げることを目指しています。[プロジェクトサイト](https://tachyon.z.cash/overview/) |
| TAZ | テストネットZcash（価値のないテスト用通貨）です。 |
| テストネット（Testnet） | メインネットの前に、ネットワークアップグレードや機能をテストするための独立したブロックチェーンです。 |
| 末尾ファイナリティレイヤー（Trailing Finality Layer、TFL） | Zcashのプルーフ・オブ・ワークチェーンの後ろにファイナリティレイヤーを追加し、マイニングを置き換えずに直近のブロックを確定させる研究です。そこから生まれた設計がCrosslinkです。 |
| トランザクション（Transaction） | ユーザー間の支払いで、ネットワークに送信され、最終的にブロック内で承認されます。 |
| トランザクション有効期限（Transaction Expiry） | 未マイニングの支払いを取り込めるブロック高の上限です。有効期限のブロック高Nが0以外の通常の支払いは、ブロックN以前ならマイニングできますが、N+1ではできません。高さを0にすると有効期限は無効になります。これは自動返金のタイマーではありません。[ZIP 203](https://zips.z.cash/zip-0203) |
| トランザクション手数料（Transaction Fee） | ウォレットがトランザクションの論理的なアクション（[ZIP 317](https://zips.z.cash/zip-0317)）から計算します。メインネットのブロック3,590,000（2026年11月19日）以降は、アクションあたり1,000ザトシで、最低額は0.00002 ZEC（[ZIP 2009](https://zips.z.cash/zip-2009)）です。それ以前はアクションあたり5,000で、最低額は0.0001 ZECでした。ノードは、手数料が不足しているトランザクションの中継を拒否する場合があります。[詳細](/using-zcash/transactions#zcash-fees) |
| 公開型アドレス（Transparent Address） | taddrとも呼ばれます。tで始まります。完全に公開されています（ビットコインと同様です）。 |
| 公開型トランザクション（Transparent Transaction） | 公開型アドレス間のみで行われるトランザクションで、すべてが公開されます。 |
| ターンスタイル（Turnstile） | 各シールドプールに入る価値と出る価値を追跡し、プールから放出される価値が流入した価値を超えないようにする会計ルールです。Zcashの歴史におけるすべてのプール間移行に適用され、現在はOrchardからIronwoodへの移行を保護しています。[詳細](/zcash-tech/the-turnstile) |

## U

| 用語 | 定義 |
|------|-----------|
| 統合アドレス（Unified Address） | 最新のアドレス形式（NU5で導入）で、公開型とシールドされた支払いの両方に1つの文字列で対応します。 |
| アップグレード有効化（Upgrade Activation） | ネットワークアップグレード（例：NU5、NU6）が自動的に有効化される特定のブロック高です。 |

## V

| 用語 | 定義 |
|------|-----------|
| Viewing Key | 資金を使うことなく、シールドされたアドレスの残高やトランザクション履歴を閲覧できる秘密鍵です。 |

## W

| 用語 | 定義 |
|------|-----------|
| ウォレット（Wallet） | 秘密鍵を保管し、ZECを送受信できるソフトウェアまたはハードウェアです。現在利用できるウォレットには、ZODL（iOS/Android）、Zingo!（モバイル/デスクトップ）、Zkool（モバイル/デスクトップ）、Zallet（フルノードウォレット、ベータ版）、Keystone（ハードウェア）があります。一覧は[Zcashエコシステムのウォレット](https://z.cash/ecosystem/?wallets=#tag-wallets)をご覧ください。 |
| WebZjs | ブラウザー環境向けにChainSafeが構築した、Zcash用の最初のJavaScript SDKです。シールドされたZECをMetaMaskにもたらしたZcashシールドウォレットスナップの基盤となっています。 |

## X

| 用語 | 定義 |
|------|-----------|

## Y

| 用語 | 定義 |
|------|-----------|
| YWallet | Zcashに対応したプライバシー重視のウォレットで、Orchard、Sapling、公開型アドレスをサポートし、高速な同期で知られています。現在はメンテナンスされていません。開発者はIronwood向けに更新しないと明言しており、ネットワークを追跡できなくなっています。同じ開発者によるZkoolが、メンテナンス中の後継製品です。 |

## Z

| 用語 | 定義 |
|------|-----------|
| Zcash | zk-SNARKsを使う、プライバシー重視の暗号資産です。公開型（ビットコイン方式）と完全にシールドされた支払いをつなぎます。 |
| Zcash Foundation | Zcashエコシステムを支援し、開発に資金を提供してプライバシーを推進する独立した非営利団体です。 |
| Zcashネットワーク | トランザクションを検証し、ブロックチェーンを維持するノードのピアツーピアネットワークです。 |
| ZEC | Zcashの公式通貨コードです。 |
| Z3スタック | zcashdを置き換える3つのプログラムです。ノード用のZebra、インデックス作成用のZaino、ウォレット用のZalletで構成されます。[Z3スタック](/zcash-tech/z3-stack) |
| Zerocash | Zcashの基盤となった学術プロトコル（2014年）です。 |
| Zaino | Zebraノードからウォレットデータを提供するインデクサーで、Zingo LabsがRustで開発しました。ライトウォレット向けにzcashdが担っていたインデックス作成を引き継ぎます。[Zaino](/zcash-tech/zaino) |
| Zakura | 大規模運用向けに構築された、独立したZcashフルノードです。Sean BoweとDev Ojhaが主導しています。同期が速く、ブロックをネイティブに刈り込めます。また、引き続き依存しているソフトウェアのために、その上でzcashdを実行できます。[Zakuraノード](/zcash-tech/zakura-node) |
| Zallet | zcashdウォレットに代わるウォレットです。最初からやり直すのではなく、既存の`wallet.dat`を移行してください。[Zallet](/zcash-tech/zallet)と[Zalletクイックリファレンス](/using-zcash/zallet-quick-reference-guide) |
| Zebra | zcashdに代わるフルノードで、Zcash Foundationがメンテナンスしています。トランザクションを検証するノードが必要な場合に実行してください。[Zebraフルノード](/zcash-tech/zebra-full-node) |
| zcashd | 元のZcashフルノード兼ウォレットで、現在は廃止されています。バージョン6.20.0は2026年7月18日、ブロック3417100で自動停止し、NU6.3をサポートしたことはありません。代わりにZ3スタックまたはZakuraを実行してください。[移行ガイド](/guides/migration-guide-zcashd-to-zebrad-zallet) |
| ZIP | Zcash改善提案です。プロトコル変更を提案し、承認するためにコミュニティが用いるガバナンスプロセスです。[ZIPリポジトリ](https://github.com/zcash/zips) |
| ZODL | Zcashオープン開発ラボです。ガバナンスをめぐるBootstrapとの対立を受け、Electric Coin Companyのエンジニアリングチームとともに辞任したJosh Swihartによって、2026年初頭に設立された独立組織です。2026年3月に2,500万ドルを超えるシード資金を調達し、2026年2月にZashiから名称変更したZODLウォレットをメンテナンスしています。[zodl.com](https://zodl.com) |
| zk-SNARKs | ゼロ知識簡潔非対話型知識論証（Zero-Knowledge Succinct Non-Interactive Arguments of Knowledge）です。Zcashのシールドされたトランザクションを支える暗号技術です。秘密情報を明かさずに、ある主張（例：有効な支出）を証明できます。 |
| ZSA（Zcashシールド資産） | Zcashのシールドされたプライバシーを受け継ぐ、ユーザー発行のトークンです。ZEC以外の資産もネットワーク上でプライベートに移動できます。[ZIP 226](https://zips.z.cash/zip-0226)で規定されています。NU7（[ZIP 259](https://zips.z.cash/zip-0259)）の一部ではなく、有効化日はありません。 |

---

**最終更新日：** 2026年10月
**貢献をご希望ですか？** [このページをGitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/Zcash_Library.md)で編集する
