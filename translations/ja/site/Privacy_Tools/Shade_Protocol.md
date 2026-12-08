[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocolは、Secret Network上に構築されたプライバシー保護型（privacy-preserving）のDeFiエコシステムでした。ガバナンスおよびトレジャリー用トークン、プライバシー重視のステーブルコイン、レンディング、スワップを提供し、残高とトランザクションは暗号化された状態に保たれていました。

> **ステータス：縮小中です。** 2026年6月、Shadeチームは、プロトコルがメンテナンスモードに移行すると発表しました。ShadeX、SILKの発行、ボンド、分析機能、SHDのステーキングは段階的に終了され、チームは別個のレンディング製品であるFeatherに注力しています（[Featherへの道](https://forum.shadeprotocol.io/t/the-road-to-feather/593)）。SHD保有者はトークンをバーンして、将来のFeatherの割り当てに登録できましたが、割り当て量の保証はありませんでした。この登録期間はその後前倒しされ、終了しています（[CryptoSlate、2026年8月21日](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)）。これとは別に、SCRT Labsは2026年9月1日にSecret L1の独自開発を終了すると発表しました。このページは、Shadeがどのようなものだったかを記録するために残されています。現在利用できるプライバシーツールのガイドとして使用しないでください。

## Shadeとは

Shadeは、Cosmosベースのレイヤー1であるSecret Network上で稼働していました。Secret Networkは**暗号化されたスマートコントラクト**を備えていました。コントラクトの入力、出力、状態は暗号化されるため、データは公開台帳に記録されません。開発者はSecret上で暗号化データを扱うアプリを構築でき、クロスチェーンメッセージングを通じて、ほかのブロックチェーン上にも構築できました。

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

また、標準的なCosmosの2つのコンポーネントも使用していました。

- **Cosmos SDK**は、相互運用可能なブロックチェーンを構築するためのモジュール式フレームワークです。
- **Tendermint Core**は、高速なファイナリティを備えたビザンチン障害耐性（BFT）コンセンサスを提供します。

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

これらを組み合わせることで、Shadeは、より広範なCosmosエコシステムの一員であり続けながら、暗号化されたトランザクション、プライベートな資産管理、選択的開示を提供できました。

## 2種類のトークン

| トークン | 役割 |
| --- | --- |
| **Shade（SHD）** | トレジャリー、ガバナンス、収益分配のためのトークンです。ステーキング、ガバナンス提案、流動性提供、ボンドに使用されました。 |
| **Silk（SILK）** | プライバシー重視のステーブルコインです。単一の通貨を追跡するのではなく、通貨（USD、CAD、EUR、JPY）に金とBitcoinを加えた加重バスケットにペッグされ、単一のペッグへの依存を避けていました。 |

どちらのトークンも**ビューイングキー（viewing keys）**を使用していたため、所有者が共有を選ばない限り、残高は非公開でした。

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 提供していたもの

- **プライバシー。** 入力、出力、状態が暗号化され、残高やトランザクション履歴は公開台帳に記録されませんでした。
- **安定した価値。** Silkは米ドルに依存せず、Silk通貨バスケットを利用して価値の維持を目指していました。チームは、金とBitcoinのほうが従来の通貨より価値を維持できると主張していました。
- **分散型ガバナンス。** トークン保有者は変更を提案し、プロトコルの方針に投票できました。
- **相互運用性。** Cosmosエコシステムの一員であることで、Shadeは、送金の機密性を保ちながら、ほかのチェーンとやり取りできました。

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## ここに掲載されている理由

ShadeはZcashとは別のプロジェクトです。DeFiに、同様の考え方である暗号化された状態と選択的開示を適用していたため、ほかのプライバシーツールとともに掲載されています。現在、プライベートにスワップしたり価値を保有したりする方法をお探しの場合は、利用する前に各プロジェクトの最新状況を確認し、検証できるツールを優先してください。

## リンク

- [Shade Protocolのウェブサイト](https://shadeprotocol.io/)
- [Featherへの道](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Shade Protocolとは？（Medium）](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messariのプロフィール](https://messari.io/project/shade/profile)
