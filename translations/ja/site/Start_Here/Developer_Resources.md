<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Developer_Resources.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>


# 開発者リソース

Zcashを基盤に構築するために必要なリソースを、それぞれの用途ごとにまとめています。

2026年にスタックは大きく変わりました。zcashdは、歴史の大半にわたってネットワークを稼働させてきましたが、2026年7月18日、ブロック高3417100でサポート終了を迎えました。変更されていないすべてのノードはその高さで停止し、再起動を拒否します。zcashd向けに書かれたガイドは、もはや出発点ではなく過去のものです。そのため、このページでは後継の仕組みを中心に説明します。

## スタックの概要

| レイヤー | 使用するもの | まず読むもの |
|:--|:--|:--|
| フルノード | ZebraまたはZakura | [The Zebra Book](https://zebra.zfnd.org/)、[zakura.com](https://zakura.com/) |
| フルノードウォレット | Zallet（ベータ版） | [The Zallet Book](https://zcash.github.io/zallet/) |
| ライトウォレットサーバー | 複数の選択肢があります | [ライトウォレットのページ](https://zechub.wiki/zcash-tech/lightwallet-nodes) |
| ウォレットライブラリ | librustzcashのクレート | [librustzcash](https://github.com/zcash/librustzcash) |
| モバイル | AndroidとiOS SDK | [Android](https://github.com/zcash/zcash-android-wallet-sdk)、[iOS](https://github.com/zcash/zcash-swift-wallet-sdk) |
| 仕様 | プロトコル仕様とZIP | [zips.z.cash](https://zips.z.cash) |

## ノード

ノードはコンセンサスを検証し、チェーンを保持します。現在、積極的に開発されている実装は2つあります。

[Zebra](/zcash-tech/zebra-full-node)はZcash Foundationのノードで、Rustで書かれており、現在の多くのガイドが前提としている実装です。[The Zebra Book](https://zebra.zfnd.org/)ではインストールと実行方法を説明しており、[リポジトリ](https://github.com/ZcashFoundation/zebra)で開発が行われています。

[Zakura](/zcash-tech/zakura-node)は新しいノードです。開発者によると、「スケールを見据えて構築された、コンセンサス互換のZcashフルノード」であり、同期の高速化、ブロックのプルーニング、zcashd互換モードを備えています。Zcashの共同創業者であるSean BoweとDev Ojhaが主導しています。Apache 2.0の下でオープンソースとして公開されており、[zakura-core/zakura](https://github.com/zakura-core/zakura)で確認できます。

ZecHubには、それぞれのトレードオフを解説した[フルノード](/zcash-tech/full-nodes)のページがあります。

## フルノードウォレット

zcashdにはノードと一体化したウォレットがありました。そのウォレットは廃止され、後継として[Zallet](https://github.com/zcash/zallet)が登場しました。Zallet Bookでは、「Rustで書かれたフルノードZcashウォレット」であり、「zcashdウォレットの後継として構築されている」と説明しています。

利用を始める前に、セキュリティに関する警告を確認してください。Zalletはベータ版で、「十分なレビューを受けていません」。破壊的変更が「いつでも発生する可能性があり、その場合はZalletウォレットを削除して再作成する必要があります」。また、すべてのzcashdRPCメソッドが移植されているわけではありません。

既存の環境を移行する場合は、ZecHubにzcashdからZebraへの[移行ガイドがあり、Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)と[Zalletの](/using-zcash/zallet-quick-reference-guide)クイックリファレンスもあります。

## ライトウォレットサーバー

ほとんどのウォレットはノードを実行しません。チェーンを保持するサーバーに接続し、その簡潔なビューを受け取ります。

[lightwalletd](https://github.com/zcash/lightwalletd)は元祖となるサービスで、Goで書かれており、「Zcashブロックチェーンへの帯域幅効率の高いインターフェースを提供するバックエンドサービス」と説明されています。[Zaino](/zcash-tech/zaino)は新しいインデクサーで、Rustで書かれており、チェーンの独自コピーを保持せずにフルバリデーターからデータを読み込みます。

[ライトクライアントプロトコル](https://zcash.readthedocs.io/en/latest/lightwalletd/index.html)のドキュメントでは、プロトコル自体について説明しています。[ライトウォレットノード](/zcash-tech/lightwallet-nodes)のページでは、これらのサーバーからユーザーについて何が見えるか、何が見えないかを説明しています。サーバーを選ぶ前に理解しておくとよいでしょう。

## ウォレットの構築

ウォレット開発の大半は、[librustzcash](https://github.com/zcash/librustzcash)の下にあるRustクレートで行われます。これらを基盤として、モバイルSDKや複数のデスクトップウォレットが構築されています。各クレートのドキュメントは[docs.rs](https://docs.rs)にあります。

| クレート | 用途 |
|:--|:--|
| zcash_client_backend | 「シールドされたZcashライトクライアントを作成するためのAPI」。同期やトランザクションの構築を含みます |
| zcash_client_sqlite | 「SQLiteベースのZcashライトクライアント」。上記のストレージレイヤーです |
| zcash_keys | 「Zcashキーとアドレスの管理」 |
| zcash_primitives | 「ZcashプリミティブのRust実装」 |
| zcash_protocol | 「Zcashプロトコルのネットワーク定数と値の型」 |
| orchard | 「Orchardシールドトランザクションプロトコル」 |
| sapling-crypto | 「Zcash Saplingの暗号ライブラリ」 |
| pczt | 「部分的に作成されたZcashトランザクションを扱うためのツール」。ハードウェア署名や複数デバイスでの署名に使用されます |
| zip321 | ZIP 321で仕様が定められた支払いリクエストURI |

モバイル向けには、[Android SDK](https://github.com/zcash/zcash-android-wallet-sdk)と[iOS SDK](https://github.com/zcash/zcash-swift-wallet-sdk)がこれらのライブラリをラップしています。iOSリポジトリは以前ZcashLightClientKitという名前だったため、古いリンクや記事ではその名前が使われています。

## 仕様と暗号技術

[プロトコル仕様](https://zips.z.cash/protocol/protocol.pdf)は、Zcashの仕組みを定める正式な文書であり、[アドレスとキーのエンコーディング](https://zips.z.cash/protocol/protocol.pdf#5.6%20Encodings%20of%20Addresses%20and%20Keys)も含まれます。

変更の提案と仕様の策定は[ZIP](https://zips.z.cash)で行われます。インデックスでは、草案と確定済みのものを確認できます。コンセンサスの変更はネットワークアップグレードで導入され、ZecHubの[ネットワークアップグレード](/start-here/network-upgrades)ページで追跡できます。

基盤となる暗号技術については、[halo2 Book](https://zcash.github.io/halo2/index.html)と[The Orchard Book](https://zcash.github.io/orchard/)を読み、[halo2](https://docs.rs/halo2_proofs/latest/halo2_proofs/)と[orchard](https://docs.rs/orchard/latest/orchard/)クレートのドキュメントも参照してください。[The FROST Book](https://frost.zfnd.org/)ではしきい値署名を解説しており、ZecHubには[FROST](/zcash-tech/frost)のページがあります。

## テストネット

テストネットは、価値のないコインTAZを使う独立したチェーンです。ZebraとZakuraはどちらもテストネットに接続して実行でき、[テストネットガイド](https://zechub.wiki/using-zcash/testnet)ではノードの設定方法を説明しています。

[testnet.zecblock.com](https://testnet.zecblock.com/)はZecBlock（旧CipherScan）が運営する、現在利用できるテストネットのブロックエクスプローラーです。メインネット版は[zecblock.com](https://zecblock.com/)にあります。テストネットの[REST API](https://api.testnet.zecblock.com/v1/blocks)とlightwalletdエンドポイント（`lightwalletd.testnet.cipherscan.app:443`）は、[ZecBlock README](https://github.com/Kenbak/zecblock#testnet)に記載されています。

フォーセットのページでTAZの入手方法をご覧ください：[こちら](https://zechub.wiki/using-zcash/faucets)

## 開発者が挙げたその他のツール

[Arti](https://docs.rs/arti/latest/arti/)はTorのRust実装で、zcash_client_backendがウォレットの通信をルーティングするために使用します。自分で実行するノードへの接続には、[Tailscale](https://github.com/tailscale/tailscale)がよく使われます。[warp2](https://github.com/hhanh00/warp2)はHanhによる高速同期の実装ですが、2023年以降更新されていません。

AIコーディングエージェントを使って構築する場合は、[Zcash Agent Skills](/guides/zcash-agent-skills)がZcash Labsのzcash-skillsを提供しています。エージェントがコードを書く前に読む、現在のスタックに関するノートです（Zakura、Ironwood、ライトクライアント、zcash.js）。検証日をネットワークアップグレードのページで確認してください。

[zcash-tex-vectors](https://github.com/cryppit/zcash-tex-vectors)には、参照コーデック（MIT）とともに、パーサーが誤って処理する無効な入力を含むZIP 320個のTEXアドレステストベクトルがあります。

## コミュニティとイベント

プロトコルやウォレットの開発については、[Zcash R&D Discord](https://discord.gg/6AK7keWFaK)で議論されています。長めの提案やサポートのスレッドは、[Zcashコミュニティフォーラム](https://forum.zcashcommunity.com/)で確認できます。

最近のハッカソンの成果を見ると、どのようなものが作られているかがよくわかります：[ZecHub 2024](https://x.com/ZecHub/status/1845212469809033489)、[ZecHub 2025](https://x.com/ZecHub/status/1975565960661635283)、[Zypherpunk Hackathon 2025](https://forum.zcashcommunity.com/t/zypherpunk-hackathon-winners/53985)。

## 廃止されたリソース

古い記事からリンクされていること、また廃止されたノードの動作を知るための資料として今も参照されていることから、ここに残しています。ここを出発点にしないでください。

[The zcashd Book](https://zcash.github.io/zcash/)と[zcashd RPCリファレンス](https://zcash.github.io/rpc/)には、2026年7月に[サポート終了](https://zcash.github.io/zcash/user/end-of-life.html)となったソフトウェアについて記載されています。[zcash/zcash](https://github.com/zcash/zcash)リポジトリはアーカイブされています。

追加したいリソースがある場合や、古くなった情報に気づいた場合は、イシューまたはプルリクエストを作成してください。各チームがすべての情報を常に最新に保てるとは限りません。問題を報告していただくことで、ガイドの改善につながります。

**最終更新日：** 2026年12月
