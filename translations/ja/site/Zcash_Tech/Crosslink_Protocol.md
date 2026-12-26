<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslink プロトコル（Protocol）

Crosslinkは、Zcashのコンセンサス（consensus）の次段階として提案されている設計であり、プルーフ・オブ・ワーク（Proof-of-Work、PoW）とプルーフ・オブ・ステーク（Proof-of-Stake、PoS）のハイブリッドです。マイナー（miner）は引き続きブロック（block）を生成し、ステーキングされたバリデーターのグループが、ブロックを確定させる第2層を追加します。これはShielded Labsによって開発されています。

> **ステータス：** Crosslinkは提案です。Zcashのメインネットでは有効化されておらず、まずZcashの標準的なガバナンス（governance）プロセスを経る必要があります。現在は、公開テストネットワークであるShielded LabsのFeature Netで稼働しています。

## 概要

| | |
|---|---|
| **概要** | PoWとビザンチン障害耐性（BFT）プロトコルを組み合わせるハイブリッドPoW/PoS設計です |
| **主な保証** | PoWまたはPoSのいずれかが安全である限り、保証されたファイナリティを提供します |
| **2つの台帳** | 確定済み台帳（`LOG_fin`）と低レイテンシ台帳（`LOG_ba`）です |
| **フェイルセーフ** | ファイナリティが大幅に遅れると、セーフティモードが経済活動を停止します |
| **報酬配分（現行提案）** | マイナー40% / PoS 40%（ステーカー36%、ファイナライザー4%）/ Dev Fund 20% |
| **開発元** | Shielded Labs。ZODLなどのパートナーと協力しています |
| **稼働場所** | CrosslinkのFeature Net（テストネットワーク） |

## ハイブリッド設計の理由

- **マイニング（mining）ハードウェアへの依存を低減します。** ステーキングにより、専門的なASIC運営者だけでなく、より多くのコイン保有者がネットワークの保護に参加できます。
- **より強力なセキュリティ。** ステーキングされたバリデーターは、チェーン（chain）の再編成および51%攻撃に対する保護を加えます。
- **エネルギー使用量の削減。** セキュリティの一部が、計算処理からステークへ移行します。
- **段階的な道筋。** ハイブリッドは純粋なPoSへの第一歩です。マイニングとステーキングを共存させ、バリデーターのステークと信頼が高まる間のリスクを抑えます。Ethereumは本番環境で類似のアプローチを採用しています。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 仕組み

Crosslinkは、Zcashに同じチェーンの2つの見方を提供します。

- **確定済み台帳（`LOG_fin`）。** BFTプロトコルまたはPoWチェーンのいずれかが安全である限り、ブロックがここに入るとロールバックされません。ネットワーク分断下でも稼働し続け、同等の承認数におけるレイテンシは現在のZcashブロックチェーン（blockchain）の2倍をわずかに上回ります。
- **低レイテンシ台帳（`LOG_ba`）。** 高速なビューです。確定済み台帳を最大でも*L*ブロックまで拡張し、そのセキュリティとレイテンシは現在のZcashより悪化しません。簡略化されたCrosslink 2*設計では、これはPoWチェーンです。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**ファイナライザー（Finalizers）。** ファイナライザーと呼ばれるバリデーターは、ステーキングされたZECに基づいてブロックを承認します。ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーがブロックの確定に投票します。古い文書では、これらを公証人と呼んでいます。初期フェーズでは固定セットを使用し、後期フェーズではステークによって選出します。

**Crosslink 2。** この簡略化された設計では、BFT提案者とマイナーを統合します。これは構造的変更を減らし、「ダミー」のBFT層を可能にするため、プロトタイプの作成と展開が容易になります。

### セーフティモード

確定済み台帳が低レイテンシ台帳より*L*ブロックを超えて遅れると、Crosslinkは**セーフティモード**に入ります。PoWブロックの生成は継続するため、基本的なセキュリティは維持されますが、ファイナリティが追いつくまで経済活動は停止します。これは、高速台帳が確定済みの状態を大きく先行することを防ぎ、大規模な攻撃などの例外的な事象からの復旧を支援します。

## たとえ話

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

宅配サービスが、1つの配送に対して2つの書類を発行するとします。**追跡スキャン**はすぐに表示され、時折修正されます。**署名済み配達受領書**は後から届きますが、いったん存在すれば誰も異議を唱えません。低レイテンシ台帳はスキャンであり、確定済み台帳は受領書です。セーフティモードは、署名済み受領書が届かなくなった間、配送所がスキャンだけを根拠とした支払いを拒否する状態です。

## Crosslinkの現状

Crosslinkは依然として提案段階です。Shielded Labsの[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)には、メインネットで有効化する前に「標準的なZcashガバナンスプロセスを経る必要がある」と記載されています。

現在存在するのは**Feature Net**です。これはShielded Labsが運営する、独自のテストコインcTAZを備えたテストネットワークであり、誰でもマイニング、ステーキング、ファイナライザーの運用を行えます。2026年10月1日にリリースされた[Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)は、通常のプルーフ・オブ・ワークとして始まり、Crosslinkを段階的に有効化しました。ステーキングはブロック20,736から、最初のファイナライザー名簿はブロック34,560で取得され、BFTファイナリティはブロック36,288から開始されました。その後のリリースも同じネットワークをアップグレードしています。PoW高55,296での[version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)、高165,000での[version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)（2026年11月5日）、ブロック189,000での[version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)（2026年11月17日）です。[19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11月24日）、[20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12月2日）、[21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12月8日）、[22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026年12月17日）も、同じネットワークで新たなアップグレード高なしに続き、それぞれ直前のバージョンのノードと通信できます。Version 22は最初の起動時にノードのデータベースをアップグレードするため、更新前にバックアップを取ってください。これは2027年1月7日頃のブロック342,376で停止します。[version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16)以降、各バージョンはリリースから2週間後に停止するため、常に[latest release](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)を実行してください。

このページの記載以降、いくつかの点が変更されています。

- **ここで公証人と呼ばれている役割は、Shielded Labsのソフトウェアおよびリリースノートではファイナライザーと呼ばれます。** ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーがブロックの確定に投票します。
- **コードの場所が移動しました。** zebra-crosslinkリポジトリは2026年11月12日に廃止されました。Feature Netのリリースは[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)から提供され、設計は[Crosslink book](https://shieldedlabs.github.io/crosslink_book/)に記載されています。
- **ステーキングにはIronwoodプール（pool）を使用します。** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)には依然として保有者がOrchardからステーキングすると記載されていますが、Orchardは[Ironwood](/zcash-tech/ironwood)の有効化以降、支払い専用となっており、ステーキングは現在Ironwoodから行われることをShielded Labsが確認しています。ステーカーが開示するのは、10のべき乗に丸められたステーク量だけです。
- **報酬配分は、時間とともに段階導入されるものではなく、現行提案で固定されています。** マイナーに40%、プルーフ・オブ・ステーク報酬に40%（ステーカーとファイナライザーの間で90/10に分配されるため、36%と4%）、Dev Fundに20%です。新しいコインは作成されません。
- **ファイナリティのタイミングは未決定です。** 10ブロック程度は妥当な例ですが、Shielded Labsは数値を確約していません。Crosslinkはまず安全機構として構築されており、より速いファイナリティは歓迎されますが二次的なものです。
- **不正なファイナライザーにはユーザーが対処します。** 設計はユーザー起動型スラッシングに依存しています。ユーザーは、不正なファイナライザーに委任されたすべてのステークを焼却するハードフォークを協調して実行できるため、ステーカーは選択したファイナライザーに対する責任を共有します。Shielded Labsは、この協調を容易にする機能をソフトウェアで起草しています。

これらの点は2026年12月にShielded Labsと確認されており、[Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)がレビューしたフォーラム解説でも扱われています。

試すには、[Crosslink Feature Net](/guides/crosslink-feature-net)ガイドに従ってください。何も実行せずにネットワークを監視するには、Crosslinkの[ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)にあるタブを開いてください。

## マイナーにとっての意味

現行提案では、マイナーは各ブロック報酬の40%を受け取り、さらに40%がプルーフ・オブ・ステーク報酬（ステーカー36%、ファイナライザー4%）に、20%がDev Fundに配分されます。報酬は既存の発行量から支払われるため、2,100万の上限は変わりません。マイナーは引き続きブロックを生成します。マイナーを含む誰でも、ZECをステーキングするか、ファイナライザーを運用することもできます。PoW自体がなくなるわけではなく、セーフティモード中もマイニングは継続します。

## よくある誤解

- **有効化済みとして扱うこと。** これはテストネットワークを伴う提案であり、メインネットのルールではありません。
- **PoSがマイニングを置き換えると考えること。** これはハイブリッドです。PoWブロックの生成はステーキングされた検証と並行して続きます。
- **ファイナリティをより速い承認と解釈すること。** ファイナリティは速度ではなく、ロールバックに対する安全性を追加します。低レイテンシ台帳が高速なビューです。
- **2つの台帳を混同すること。** `LOG_ba`は別のチェーンではなく、確定済み台帳を最大*L*ブロックまで拡張します。

## 関連ページ

- [Crosslink Feature Net](/guides/crosslink-feature-net)：デスクトップアプリをインストールし、ファイナライザーにステーキングして、自分のポジションを確認します。
- [Zebra フルノード（Full Node）](/zcash-tech/zebra-full-node)：クライアントCrosslink 2*が統合される予定です。
- [フルノード（Full Nodes）](/zcash-tech/full-nodes)：現在ノードがコンセンサスルールをどのように検証しているかを説明します。
- [ネットワークアップグレード（Network Upgrades）](/start-here/network-upgrades)：コンセンサスルールの変更がネットワークに到達する仕組みを説明します。
- [Zcash 金融政策（Monetary Policy）](/start-here/zcash-monetary-policy)：Crosslinkが再配分するブロック報酬の構造を説明します。

## リソース

- [Crosslink：インセンティブ付きFeature Net（Zcash Community Forum）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink（Shielded Labs](https://shieldedlabs.net/crosslink/)）および[Feature Netリリース](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslink book](https://shieldedlabs.github.io/crosslink_book/)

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
