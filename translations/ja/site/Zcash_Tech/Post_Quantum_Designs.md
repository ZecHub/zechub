<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Post_Quantum_Designs.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# ポスト量子設計

## 要約

- [ポスト量子 Zcash](https://zcash.github.io/pqzcash/) サイトは、Zcash シールドされたプロトコルをポスト量子安全にする候補設計を集約した公開研究サイトです。
- 証明システムとコミットメント方式を記録し、比較しています（Ragu および Project Tachyon 関連の研究を含みます）。
- 主な候補は、格子ベースの **Kishu** と、ハッシュベースの **Hinoki** および **Tanuki** です。Hinoki にはプロトタイプがあり、ほかは現在、性能モデルのみです。
- 採用の決定はまだ行われていません。変更にはコミュニティのコンセンサス、ZIP、およびネットワークアップグレードが必要です。
- この研究は、すでに進行中の取り組みを補完します。Ironwood（ZIP 2005）における量子回復可能なノート、および Bonsai（NU8）によるポスト量子公開型署名です。

## 概要

[ポスト量子 Zcash](https://zcash.github.io/pqzcash/) は、Daira-Emma Hopwood による提案の文書化から始まり、組織横断型の研究集約サイトへと発展しました。主要な文書は、リポジトリから公開された書籍です。関連するモデル、データ、ノートも同じ場所にあります。

このサイトは、研究と分析を目的としていることを明示しています。すべての候補が実用上導入可能とは限らず、離散対数の脆弱性に関する知見の進展に伴って、トレードオフが変わる可能性があります。設計に関する主張の形式検証は、今後追加する予定です。

ソースリポジトリ：[github.com/zcash/pqzcash](https://github.com/zcash/pqzcash)

## 主な候補

現在、3つの証明システムのバリエーションが取り上げられています。

- **Kishu** — 格子ベース
- **Hinoki** — ハッシュベース（プロトタイプ実装あり）
- **Tanuki** — ハッシュベース（性能モデルのみ）

この書籍では、Project Tachyon に関連する証明付きデータ方式である Ragu などの構成に適したコミットメント方式も検討し、格子ベースとハッシュベースの選択肢を、現在のポスト量子以前の基準と比較しています。

## ロードマップにおける位置づけ

Zcash のポスト量子への移行は段階的に進みます。

1. **すでに稼働中** — Ironwood（NU6.3）で量子回復可能なノートが導入されました（ZIP 2005）。これにより、楕円曲線の仮定が安全でなくなった場合、Ironwood プール内のノートの保有者は回復手段を利用できます。これは回復可能性を提供するものであり、完全なポスト量子セキュリティではありません。
2. **近日中** — Bonsai により、公開型アドレス向けのポスト量子（ハッシュベース）署名が提供される予定で、NU8 を目標としています。
3. **長期的な取り組み** — 完全なポスト量子シールド構成（量子攻撃者に耐性のある証明、署名、コミットメント）です。Post-Quantum Zcash で文書化された設計は、この段階を対象としています。

関連する取り組みには、Project Tachyon（副次的な効果としてポスト量子プライバシーを伴うスケーリング）と、Shielded Labs における高保証ポスト量子暗号の研究である Epoch があります。

## 関連ページ

- [Zcash におけるポスト量子セキュリティ](/zcash-tech/post-quantum-security)
- [Zcash はポスト量子ですか？](/zcash-tech/is-zcash-post-quantum)
- [Bonsai](/zcash-tech/bonsai)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Ironwood](/zcash-tech/ironwood)
- [Halo](/zcash-tech/halo)

## 外部リンク

- [ポスト量子 Zcash 書籍](https://zcash.github.io/pqzcash/)
- [pqzcash リポジトリ](https://github.com/zcash/pqzcash)
- [ZIP 2005](https://zips.z.cash/zip-2005)（量子回復可能性）
- [Bonsai](https://bonsai.zakura.com/)
- [Project Tachyon](https://tachyon.z.cash/)
