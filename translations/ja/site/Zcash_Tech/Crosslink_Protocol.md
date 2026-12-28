<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslinkプロトコル

Crosslinkは、Zcashのコンセンサス（consensus）の次段階として提案されている設計です。プルーフ・オブ・ワーク（Proof-of-Work、PoW）とプルーフ・オブ・ステーク（Proof-of-Stake、PoS）を組み合わせたハイブリッド型です。マイナー（miner）は引き続きブロック（block）を生成し、ステーキングされたバリデーターのグループがブロックを確定させる第2層を追加します。これはShielded Labsによって開発されています。

> **ステータス：** Crosslinkは提案です。Zcashのメインネットでは有効化されておらず、まずZcashの標準的なガバナンス（governance）プロセスを経る必要があります。現在は公開テストネットワークであるShielded LabsのFeature Netで稼働しています。

## 概要

| | |
|---|---|
| **概要** | PoWとビザンチン障害耐性（Byzantine Fault Tolerance、BFT）プロトコルを組み合わせたハイブリッドPoW/PoS設計です |
| **主な保証** | PoWまたはPoSのいずれかが安全である限り、確実なファイナリティを保証します |
| **2つの台帳** | 確定済み台帳（`LOG_fin`）と低レイテンシー台帳（`LOG_ba`）です |
| **フェイルセーフ** | ファイナリティが大幅に遅れた場合、セーフティモードが経済活動を停止します |
| **報酬配分（現行提案）** | マイナー40% / PoS 40%（ステーカー36%、ファイナライザー4%）/ Dev Fund 20% |
| **開発者** | Shielded LabsおよびZODLなどのパートナーです |
| **稼働場所** | CrosslinkのFeature Net（テストネットワーク）です |

## ハイブリッド設計である理由

- **マイニングハードウェアへの依存を軽減します。** ステーキング（staking）により、専門的なASIC事業者だけでなく、より多くのコイン保有者がネットワークの保護に参加できます。
- **セキュリティを強化します。** ステーキングされたバリデーターは、チェーン（chain）の再編成および51%攻撃に対する保護を追加します。
- **エネルギー使用量を削減します。** セキュリティの一部が計算からステークへ移行します。
- **段階的な道筋です。** ハイブリッド型は、純粋なPoSに向けた最初の一歩です。マイニングとステーキングを共存させ、バリデーターのステークと信頼が高まる間のリスクを抑えます。Ethereumは本番環境で類似のアプローチを運用しています。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 仕組み

Crosslinkは、Zcashに同じチェーンの2つの見方を提供します。

- **確定済み台帳（`LOG_fin`）。** BFTプロトコルまたはPoWチェーンのいずれかが安全である限り、ブロックがここに入るとロールバックされません。ネットワーク分断下でも稼働を維持し、同等の承認におけるレイテンシーは現在のZcashブロックチェーンの2倍をわずかに上回ります。
- **低レイテンシー台帳（`LOG_ba`）。** 高速なビューです。確定済み台帳を最大でも*L*ブロックだけ拡張し、そのセキュリティとレイテンシーは現在のZcashより悪化しません。簡略化されたCrosslink 2*設計では、これはPoWチェーンです。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**ファイナライザー（Finalizers）。** ファイナライザーと呼ばれるバリデーターは、ステーキングされたZECに基づいてブロックを承認します。ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーがブロックの確定に投票します。古い文書ではこれらをノータリーと呼んでいます。初期フェーズでは固定されたセットを使用し、後のフェーズではステークによって選出されます。

**Crosslink 2。** この簡略化された設計は、BFTプロポーザーとマイナーを統合します。これは構造上の変更を減らし、プロトタイプ作成および展開を容易にする「ダミー」BFT層を可能にします。

### セーフティモード

確定済み台帳が低レイテンシー台帳より*L*ブロックを超えて遅れた場合、Crosslinkは**セーフティモード**に入ります。PoWブロック生成は継続するため、基本的なセキュリティは維持されますが、ファイナリティが追いつくまで経済活動は停止します。これは、高速台帳が確定済みの状態を大幅に先行することを防ぎ、大規模な攻撃などの例外的な事象からの回復を支援します。

## たとえ話

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

配送サービスが1件の配送に対して2つの書類を発行するとします。**追跡スキャン**はすぐに表示され、ときどき修正されます。**署名済み配達受領書**は後で届きますが、いったん存在すれば誰も異議を唱えません。低レイテンシー台帳はスキャンであり、確定済み台帳は受領書です。セーフティモードは、署名済み受領書が届かなくなっている間、営業所がスキャンだけを根拠とする支払いを拒否する状態です。

## Crosslinkの現状

Crosslinkは依然として提案段階です。Shielded Labsの[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)では、メインネットで有効化される前に「標準的なZcashガバナンスプロセスを経る必要がある」と述べられています。

現在存在するのは**Feature Net**です。これはShielded Labsが運営するテストネットワークで、独自のテストコインcTAZを備えており、誰でもマイニング、ステーキング、ファイナライザーの運用を行えます。2026年10月1日にリリースされた[Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)は、通常のプルーフ・オブ・ワークとして開始され、Crosslinkを段階的に有効化しました。ステーキングはブロック20,736から、最初のファイナライザー名簿はブロック34,560で取得され、BFTファイナリティはブロック36,288から開始しました。その後のリリースでは同じネットワークがアップグレードされています。PoW高55,296での[version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)、高165,000での[version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)（2026年11月5日）、ブロック189,000での[version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)（2026年11月17日）です。バージョン[19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11月24日）、[20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12月2日）、[21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12月8日）、[22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026年12月17日）も、同じネットワークで新たなアップグレード高なしに続き、それぞれ直前のバージョンのノードと通信できます。バージョン22は最初の起動時にノードのデータベースをアップグレードするため、更新前にバックアップを取ってください。これは2027年1月7日頃のブロック342,376で停止します。[version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16)以降、各バージョンは出荷から2週間後に実行を停止するため、常に[最新リリース](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)を実行してください。

このページが書かれて以降、いくつかの点が変更されています。

- **ここでノータリーと呼ばれている役割は、Shielded Labsのソフトウェアおよびリリースノートではファイナライザーと呼ばれています。** ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーがブロックの確定に投票します。
- **コードの場所が移動しました。** zebra-crosslinkリポジトリは2026年11月12日に廃止されました。Feature Netのリリースは[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)から提供されており、設計は[Crosslink書籍](https://shieldedlabs.github.io/crosslink_book/)に記載されています。
- **ステーキングにはIronwoodプール（pool）を使用します。** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)では、保有者はOrchardからステーキングすると今も説明されていますが、Orchardは[Ironwood](/zcash-tech/ironwood)の有効化以降、支出専用となっており、Shielded Labsはステーキングが現在Ironwoodから行われることを確認しています。ステーカーが開示するのは、10の累乗に丸められたステーク量だけです。
- **報酬配分は現行提案で固定されており、時間とともに段階導入されるものではありません。** マイナーに40%、プルーフ・オブ・ステーク報酬に40%（ステーカーとファイナライザーの間で90/10に分配されるため、それぞれ36%と4%）、Dev Fundに20%が配分されます。新しいコインは発行されません。
- **ファイナリティのタイミングは決まっていません。** 10ブロック程度は妥当な例ですが、Shielded Labsは数値を確約していません。Crosslinkはまず安全機構として構築されており、より速いファイナリティは歓迎されますが副次的です。
- **不正行為をするファイナライザーはユーザーによって対処されます。** 設計はユーザー主導のスラッシングに依存しています。ユーザーは協調してハードフォークを行い、不正行為をするファイナライザーに委任されたすべてのステークを焼却できます。そのため、ステーカーは選択するファイナライザーに対する責任を共有します。Shielded Labsは、その協調を容易にする機能をソフトウェア内に草案として作成しています。

これらの点は2026年12月にShielded Labsと確認され、[Shielded Labsがレビューしたフォーラム解説](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)でも取り上げられています。

試すには、[Crosslink Feature Net](/guides/crosslink-feature-net)ガイドに従ってください。何も実行せずにネットワークを監視するには、Crosslinkの[ZecHub ツール](https://zechub.wiki/tools?tool=crosslink)でタブを開いてください。

## マイナーにとっての意味

現行提案では、マイナーは各ブロック報酬の40%を受け取り、別の40%はプルーフ・オブ・ステーク報酬（ステーカー36%、ファイナライザー4%）に、20%はDev Fundに配分されます。報酬は既存の発行分から支払われるため、2,100万枚の上限は変わりません。マイナーは引き続きブロックを生成します。マイナーを含む誰でも、ZECをステーキングすることや、ファイナライザーを運用することもできます。PoW自体がなくなることはありません。セーフティモード中でも、マイニングは継続します。

## よくある誤解

- **有効化済みとして扱うこと。** これはテストネットワークを備えた提案であり、メインネットのルールではありません。
- **PoSがマイニングを置き換えると考えること。** これはハイブリッド型です。PoWブロック生成は、ステーキングされた検証と並行して継続します。
- **ファイナリティをより速い承認と解釈すること。** ファイナリティは速度ではなく、ロールバックに対する安全性を追加します。低レイテンシー台帳が高速なビューです。
- **2つの台帳を混同すること。** `LOG_ba`は独立したチェーンではなく、確定済み台帳を最大*L*ブロックまで拡張したものです。

## 関連ページ

- [Crosslink Feature Net](/guides/crosslink-feature-net)：デスクトップアプリをインストールし、ファイナライザーにステーキングして、自分のポジションを確認します。
- [Zebra フルノード（Full Node）](/zcash-tech/zebra-full-node)：クライアントCrosslink 2*が統合される予定です。
- [フルノード](/zcash-tech/full-nodes)：現在ノードがコンセンサスルールを検証する仕組みです。
- [ネットワークアップグレード](/start-here/network-upgrades)：コンセンサスルールの変更がネットワークに到達する仕組みです。
- [Zcash 金融政策](/start-here/zcash-monetary-policy)：Crosslinkが再配分するブロック報酬の構造です。

## リソース

- [Crosslink：インセンティブ付きFeature Net（Zcash Community Forum）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink、Shielded Labs](https://shieldedlabs.net/crosslink/)および[Feature Netリリース](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink書籍](https://shieldedlabs.github.io/crosslink_book/)

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
     <iframe
       className="w-full h-full"
       src="https://www.youtube.com/embed/O4wQi_i7k0I"
       title="Crosslink"
       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
       allowFullScreen
       loading="lazy"
     />
</div>
