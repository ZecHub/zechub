[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocolは、Secret Network上に構築された、プライバシー（privacy）を保護するDeFiエコシステムでした。ガバナンス（governance）およびトレジャリー（treasury）トークン（token）、プライバシー重視のステーブルコイン（stablecoin）、貸付、スワップ（swap）を提供し、残高とトランザクション（transaction）は暗号化（encryption）されていました。

> **ステータス：段階的に終了中です。** 2026年6月、Shadeチームは、プロトコルがメンテナンスモードに移行すると発表しました。ShadeX、SILKの発行、ボンド（bond）、分析機能、SHDのステーキング（staking）は段階的に終了し、チームは別の貸付プロダクトであるFeatherに注力しています（[Featherへの道](https://forum.shadeprotocol.io/t/the-road-to-feather/593)）。SHD保有者はトークンをバーンして、将来のFeather割り当てに登録できましたが、割り当て量は保証されていませんでした。この登録期間はその後、前倒しされ、終了しました（[CryptoSlate、2026年8月21日](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)）。また、SCRT Labsは、Secret L1の独自開発を2026年9月1日に終了すると発表しました。このページは、Shadeがどのようなものだったかを記録するために残されています。現在利用できるプライバシーツールのガイドとして使用しないでください。

## Shadeとは何だったのか

Shadeは、Cosmosベースのレイヤー1であるSecret Network上で稼働していました。Secret Networkは、**暗号化されたスマートコントラクト（smart contract）**を備えています。コントラクトの入力、出力、状態は暗号化されるため、データは公開台帳に記録されません。デベロッパー（developer）は、Secret上で暗号化データを使ったアプリを構築できるほか、クロスチェーン（cross-chain）メッセージングを通じて、ほかのブロックチェーン（blockchain）上にもアプリを構築できました。

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

また、標準的なCosmosのコンポーネントを2つ使用していました。

- **Cosmos SDK**：相互運用可能なブロックチェーンの構築に使う、モジュール型フレームワークです。
- **Tendermint Core**：ビザンチン障害耐性（BFT）コンセンサス（consensus）を、高速なファイナリティとともに提供します。

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

これらの仕組みにより、Shadeは、より広範なCosmosエコシステムの一部でありながら、暗号化されたトランザクション、プライベートな資産管理、選択的開示（selective disclosure）を提供できました。

## 2つのトークン

| トークン | 役割 |
| --- | --- |
| **Shade（SHD）** | トレジャリー、ガバナンス、収益分配のためのトークンです。ステーキング、ガバナンス提案、流動性の提供、ボンドに使用されました。 |
| **Silk（SILK）** | プライバシー重視のステーブルコインです。単一の通貨に連動するのではなく、加重バスケット（USD、CAD、EUR、JPYに金とBitcoinを加えたもの）にペッグされており、単一のペッグに依存しない設計でした。 |

どちらのトークンも**ビューイングキー（viewing key）**に対応しており、所有者が共有を選ばない限り、残高は非公開でした。

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## 提供していた機能

- **プライバシー。** 暗号化された入力、出力、状態により、残高やトランザクション履歴は公開台帳に記録されませんでした。
- **安定した価値。** Silkは、Silk通貨バスケットを利用し、米ドルに依存せず価値を維持することを目指していました。チームは、金とBitcoinは従来の通貨よりも価値を維持しやすいと主張していました。
- **分散型（decentralized）ガバナンス。** トークン保有者は変更を提案し、プロトコルの方向性について投票できました。
- **相互運用性。** Cosmosエコシステムに属していたため、Shadeは、送金の機密性を保ちながら、ほかのチェーンとやり取りできました。

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## このページに掲載されている理由

ShadeはZcashとは別のプロジェクトです。DeFiに対して、暗号化された状態や選択的開示といった類似の考え方を応用していたため、ほかのプライバシーツールとともに掲載しています。現在、プライベートにスワップしたり価値を保有したりする方法を探している場合は、利用する前に各プロジェクトの現状を確認し、検証可能なツールを優先してください。

## リンク

- [Shade Protocolのウェブサイト](https://shadeprotocol.io/)
- [Featherへの道](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Shade Protocolとは？（Medium）](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messariのプロフィール](https://messari.io/project/shade/profile)
