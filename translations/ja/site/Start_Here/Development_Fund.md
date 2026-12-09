<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Development_Fund.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Zcash 開発基金（Development Fund）

## 要約

- Zcashは、ブロック報酬（block reward）から独自の開発資金を賄っています。チームが外部投資家から資金を受け取る必要はありません。
- 各ブロックで新たに発行されるZECの20%は、2つの資金提供枠に分配されます。**8%**はZcash Community Grantsへ、**12%**はコイン保有者管理基金（Coinholder-Controlled Fund）へ送られます。マイナー（miner）は80%を受け取ります。
- どちらの資金提供枠も、3回目の半減期（halving）まで続きます。
- このモデルは、NU6（2024年11月）とNU6.1（2025年11月）の2回変更されました。

---

## 基本的な説明

Zcashは、自己資金で運営されるという点で独自のブロックチェーン（blockchain）プロトコルです。つまり、Zcashに取り組むチームは外部投資家から資金を受け取る必要がなく、Zcashのより広範な理念や使命との整合性を保ちながら、普及の促進に集中できます。

資金はプロトコル自体から生まれます。各ブロックで新たに発行されるZECの一部は、[ZIP 214](https://zips.z.cash/zip-0214)で定められた資金提供枠に送られ、残りはマイナーに送られます。

## 基金の変遷

| 期間 | ブロック報酬の配分 |
|--|--|
| Canopyから2024年11月まで | 7% Bootstrap、5% Zcash Foundation、8% 大型助成金、80% マイナー |
| NU6（2024年11月） | 8% Zcash Community Grants、12% 繰延ロックボックス、80% マイナー |
| NU6.1（2025年11月） | 8% Zcash Community Grants、12% コイン保有者管理基金、80% マイナー |

NU7（2026年11月）では、割合に変更はありませんでした。25秒ブロックに対応するため、両方の資金提供枠の終了をブロック6,132,390に変更し、Zcash Community Grantsの資金提供枠のアドレス（address）一覧を更新しました（[ZIP 2008](https://zips.z.cash/zip-2008)）。ブロックのスケジュールについては、[Zcash通貨政策](/start-here/zcash-monetary-policy)をご覧ください。

## 誰が何を決めるのか

Zcash Community Grantsは、独立したチームからの申請を審査する委員会によって運営されています。コイン保有者管理基金は、[ZIP 1016](https://zips.z.cash/zip-1016)で定義されています。各組織の役割を含む全体像については、[Zcashガバナンス（governance）](/zcash-community/zcash-governance)のページをご覧ください。

## よくある誤解

| よくある誤解 | 実際の内容 |
|--|--|
| 「開発基金は今もECCとZcash Foundationに支払っている。」 | これは2024年11月に終了しました。現在、どちらもブロック報酬の配分を受けていません。 |
| 「基金は供給量に加えて、さらに20%を追加する。」 | 基金は各ブロック報酬の一部であるため、上限の2,100万は変わりません。 |
| 「基金は永久に続く。」 | 将来のネットワークアップグレード（network upgrade）で延長されない限り、どちらの資金提供枠も3回目の半減期で終了します。 |

## 関連ページ

- [Zcashガバナンス](/zcash-community/zcash-governance) - 組織と意思決定の仕組み
- [Zcash通貨政策](/start-here/zcash-monetary-policy) - 供給量、半減期、ブロック報酬
- [ネットワークアップグレード（Network Upgrades）](/start-here/network-upgrades) - 各資金変更が有効になった時期
