# Zingo Labs

**Zingo Labs**は、ウォレット（wallet）やインフラ向けのZcashソフトウェアを開発するオープンソースチームです。モバイルとデスクトップ向けの**Zingo**ウォレット、**Zingolib**ウォレットライブラリ、そしてZebraノード（node）からウォレットやブロックエクスプローラーにデータを提供するインデクサー（indexer）である**Zaino**を開発しています。

<OrgLinks items='[{"label": "Website", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## 概要

| | |
|---|---|
| **製品** | Zingoウォレット（モバイルとデスクトップ）、Zingolib、Zaino、zingo-cli |
| **その他のプロジェクト** | Z3スタック関連の取り組み、ZeWIF、ZExCavator、Chasqui、zcash-local-net |
| **資金調達** | Zcash Community Grantsおよびその他のエコシステム資金 |
| **協業先** | Zcash Foundation、Shielded Labs、Blockchain Commons、Nym |

## Zingoウォレット

Zingoは、Android、iOS、デスクトップ向けのZcashウォレットです。Zingolibを基盤としており、アドレス帳、シールドされたメモ（shielded memo）、複数の言語に対応しています。ダウンロード先は[zingolabs.org](https://zingolabs.org/)です。

- **Ironwood。** Zingoは、2026年7月28日のネットワークアップグレード（network upgrade）の有効化に合わせて、Ironwoodへの対応を開始しました。送金した資金はIronwoodに入り、お釣りはOrchardに残ります。iOS版のリリースはAppleの審査により遅れました。Zingoによると、このリリースにはNymミックスネットによるプライバシー（privacy）保護はまだ含まれていませんでした。
- **Zingo 3.0（10月31日）。** モバイルアプリはNU7に対応し、見積もり、入金、リアルタイム追跡、履歴を備えた「スワップ（swap）」タブを追加しました。このタブはSwapKitエクスプローラーに接続されています。また、メイン画面も刷新されました。

他のウォレットとの比較については、[ウォレット一覧](/wallets)をご覧ください。アプリは必ず公式サイトまたは公式ストアのページから入手し、更新前にリリースノートを確認してください。

## Zingolibとzingo-cli

**Zingolib**は、Zingoを支えるRustライブラリです。ほかのアプリにウォレット機能を提供します。また、**zingo-cli**は、Zainoなどのインデクサーと通信するコマンドラインのライトウォレットです。[ZingolibとZainoチュートリアル](/guides/zingolib-and-zaino-tutorial)をご覧ください。

## Zaino

**Zaino**は、Zcashブロックチェーン（blockchain）向けのRustインデクサーです。[Zebra](/zcash-tech/zebra-full-node)バリデーターからチェーン（chain）データを読み取り、確定済みチェーンとメンプールを含むデータをウォレット、エクスプローラー、その他のクライアントに提供します。[Z3スタック](/zcash-tech/z3-stack)の一部であり、zcashdが2026年7月18日にサポート終了となったため、lightwalletdに代わる移行先となります。[Zaino](/zcash-tech/zaino)をご覧ください。

ZainoはZcash Community Grantsを通じて資金提供を受けています。2026年5月に提案された1年間の保守助成金（grant）は、Zainoが本番環境で利用できる状態になるまで、2026年6月に保留となりました。現在の状況については、プロジェクトのリリースノートをご確認ください。

## その他のプロジェクト

| プロジェクト | 概要 |
|---|---|
| Z3 | zcashdをZebra、Zaino、Zalletに置き換える取り組みです。Zingoチームによると、Rust開発時間の大半をこの取り組みに費やしています |
| ZeWIF | Blockchain Commonsと共同開発した、ウォレット間の交換形式です |
| ZExCavator | 古いウォレットファイルを復元するプロジェクトです。James KatzがZcashBrasilコミュニティとともに開始しました。現在も開発中です。復元については、[資金の復元](/using-zcash/recovering-funds)をご覧ください |
| Chasqui | Zcashの統計情報を集約し、精緻化するプロジェクトです |
| zcash-local-net | 統合テスト用にZcashノード、インデクサー、ライトクライアントを起動・管理するツール（tools）です |

## ローマでのハックフェスト

2026年2月に承認されたZcash Community Grantsの助成金により、5月にローマで2週間のZingo Labsハックフェストが開催されました。開催後の投稿によると、参加者はNymミックスネットをZingolibに統合し、ZingolibベースのウォレットからNymを通じてネットワークにトランザクション（transaction）を送信できるようにしました。また、Zcash Dev Summit、ZKProof、Eurocryptにも参加しました。

## 関連ページ

- [Zaino](/zcash-tech/zaino)：インデクサーの詳細
- [Z3スタック](/zcash-tech/z3-stack)：Zebra、Zaino、Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation)：Zebraを保守し、ZainoについてZingo Labsと協力しています
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants)：Zingo Labsプロジェクトに資金を提供しています
- [資金の復元](/using-zcash/recovering-funds)：古いウォレット向けのツール

## 出典

- [Ironwood、Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833)掲載、Zcashコミュニティフォーラム、2026年7月28日
- [Zingo 3.0.0リリース](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324)、GitHub
- [Zingo Labs：Zcash誰もが使える、誰もが作る](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698)、Zcashコミュニティフォーラム
- [Zingo Labsハックフェスト、助成金提案](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602)、[Zainoアンチェインド](https://forum.zcashcommunity.com/t/zaino-unchained/55849)、Zcashコミュニティフォーラム
