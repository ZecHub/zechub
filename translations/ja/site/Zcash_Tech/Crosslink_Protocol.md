<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# Crosslinkプロトコル

Crosslinkは、Zcashコンセンサスの次の段階として提案されている設計です。Proof-of-Work（PoW）とProof-of-Stake（PoS）を組み合わせたハイブリッド方式です。マイナーがブロックの生成を続け、ステーキングされたバリデーターのグループが第2のレイヤーを追加して、ブロックをファイナライズします。Shielded Labsが開発しています。

> **ステータス:** Crosslinkは提案段階です。Zcashメインネットでは稼働しておらず、まずZcashの標準的なガバナンスプロセスを経る必要があります。現在は公開テストネットであるShielded LabsのFeature Netで稼働しています。

## 概要

| | |
|---|---|
| **概要** | PoWとビザンチン障害耐性（BFT）プロトコルを組み合わせた、PoW/PoSのハイブリッド設計です |
| **主な保証** | PoWまたはPoSのいずれかが安全である限り、確実なファイナリティが得られます |
| **2つの台帳** | ファイナライズ済み台帳（`LOG_fin`）と低レイテンシ台帳（`LOG_ba`）です |
| **フェイルセーフ** | ファイナリティが大きく遅れると、安全モードが経済活動を一時停止します |
| **報酬の配分（現行の提案）** | マイナーに40% / PoSに40%（ステーカーに36%、ファイナライザーに4%） / 開発基金に20% |
| **開発者** | Shielded Labsです。ZODLなどが協力しています |
| **稼働環境** | Crosslink Feature Net（テストネット） |

## ハイブリッド設計の理由

- **マイニング用ハードウェアへの依存を減らせます。** ステーキングによって、専用ASICの運用者だけでなく、より多くのコイン保有者がネットワークの保護に参加できます。
- **セキュリティが強化されます。** ステーキングされたバリデーターが、チェーンの再編成や51%攻撃への保護を加えます。
- **エネルギー消費を抑えられます。** セキュリティの一部を計算処理からステークへ移します。
- **段階的に移行できます。** ハイブリッド方式は純粋なPoSへ移るための第1歩です。マイニングとステーキングを共存させ、バリデーターのステークと信頼が高まる間のリスクを抑えます。Ethereumでも同様の方式が本番環境で運用されています。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 仕組み

Crosslinkでは、同じチェーンをZcashつの視点から見ることができます。

- **ファイナライズ済み台帳（`LOG_fin`）。** いったんブロックがこの台帳に入ると、BFTプロトコルまたはPoWチェーンのいずれかが安全である限り、ロールバックされません。ネットワークが分断されても稼働を続けます。確認数が同じ場合、レイテンシは現在のZcashブロックチェーンの2倍強です。
- **低レイテンシ台帳（`LOG_ba`）。** 高速な視点です。ファイナライズ済み台帳を最大でも*L*ブロック分だけ先行し、セキュリティとレイテンシは現在のZcashと同等以上です。簡略化されたCrosslink 2*設計では、PoWチェーンです。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**ファイナライザー。** ファイナライザーと呼ばれるバリデーターが、ステークされたZECに基づいてブロックを承認します。ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーが投票してブロックをファイナライズします。以前の文書では「ノータリー」と呼ばれていました。初期段階では固定メンバーを使い、後の段階ではステークに基づいて選出します。

**Crosslink 2。** この簡略化された設計では、BFTの提案者とマイナーを統合します。これにより構造上の変更が少なくなり、プロトタイプの作成や展開を容易にする「ダミー」のBFTレイヤーを設けられます。

### 安全モード

ファイナライズ済み台帳が低レイテンシ台帳から*L*ブロックを超えて遅れると、Crosslinkは**安全モード**に入ります。PoWによるブロック生成は続くため、基本的なセキュリティは維持されますが、ファイナリティが追いつくまで経済活動は一時停止します。これにより、高速台帳がファイナライズされていない状態で大きく先行するのを防ぎ、大規模な攻撃などの異常事態からの復旧を支援します。

## たとえ話

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

宅配サービスが、1回の配達に対して2種類の書類を発行するとします。**追跡スキャン**はすぐに表示されますが、後から訂正されることもあります。**署名入りの配達受領書**は後で届きますが、いったん発行されると誰も異議を唱えません。低レイテンシ台帳がスキャンで、ファイナライズ済み台帳が受領書です。安全モードでは、署名入りの受領書が届かなくなった間、配送拠点がスキャンだけを根拠に支払いを行わないようにします。

## Crosslinkの現状

Crosslinkはまだ提案段階です。Shielded Labsの[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)によると、メインネットで有効化する前に「標準的なZcashのガバナンスプロセスを経る必要があります」。

現在稼働しているのは**Feature Net**です。Shielded Labsが運営するテストネットで、独自のテストコインcTAZを使います。誰でもマイニングやステーキングを行い、ファイナライザーを運用できます。[Version 14](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v14)は2026年10月1日にリリースされ、当初は通常のプルーフ・オブ・ワークで稼働し、その後Crosslinkを段階的に有効化しました。ブロック20,736からステーキング、ブロック34,560で最初のファイナライザー名簿を取得し、ブロック36,288からBFTファイナリティが始まりました。後続リリースでは同じネットワークをアップグレードします。[version 15](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v15)はPoWの高さ55,296で、[version 17](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v17)は2026年11月5日に高さ165,000で、[version 18](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v18)は2026年11月17日にブロック189,000でリリースされました。[19](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v19)（11月24日）、[20](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v20)（12月2日）、[21](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v21)（12月8日）、[22](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v22)（2026年12月17日）も、同じネットワーク上で新たなアップグレード高を設けずにリリースされました。それぞれ、1つ前のバージョンのノードと通信できます。Version 22は初回起動時にノードのデータベースをアップグレードするため、更新前にバックアップを取ってください。ブロック342,376で停止する予定で、日付は2027年1月7日ごろです。[version 16](https://github.com/ShieldedLabs/crosslink_monolith/releases/tag/v16)以降は、各バージョンのリリースから2週間後に稼働を停止するため、必ず[最新リリース](https://github.com/ShieldedLabs/crosslink_monolith/releases/latest)を使用してください。

このページの執筆以降、いくつか変更がありました。

- **ここで「ノータリー」と呼んでいる役割は、Shielded Labsのソフトウェアとリリースノートでは「ファイナライザー」と呼ばれています。** ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーが投票してブロックをファイナライズします。
- **コードの移管がありました。** zebra-crosslinkリポジトリは2026年11月12日に廃止されました。Feature Netのリリースは[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)から提供され、設計は[Crosslink book](https://shieldedlabs.github.io/crosslink_book/)に記されています。
- **ステーキングにはIronwoodプールを使います。** [Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)では、保有者はOrchardからステークすると書かれていますが、Orchardは[Ironwood](/zcash-tech/ironwood)の有効化以降、送金専用になっています。また、Shielded Labsは現在、ステーキングにはIronwoodを使うと確認しています。ステーカーが開示するのはステークの規模だけで、10の累乗単位に丸められます。
- **現行の提案では報酬の配分が固定されており、段階的には変更されません。** マイナーに40%、プルーフ・オブ・ステーク報酬に40%（ステーカーとファイナライザーに90対10で分配し、それぞれ36%と4%）、開発基金に20%が配分されます。新しいコインは発行されません。
- **ファイナリティまでの時間は未決定です。** 10ブロック程度は妥当な例ですが、Shielded Labsは数値を確定していません。Crosslinkはまず安全機構として設計されています。より速いファイナリティも望まれますが、優先事項ではありません。
- **不正を行うファイナライザーへの対処はユーザーが担います。** この設計ではユーザー主導のスラッシングを採用しています。ユーザーは協調してハードフォークを行い、不正を行ったファイナライザーに委任されたすべてのステークを焼却できます。そのため、ステーカーは選んだファイナライザーに対して共同責任を負います。Shielded Labsは、その協調を容易にする機能をソフトウェアに実装する案を作成しています。

これらの点は2026年12月にShielded Labsと確認済みで、[フォーラムの解説記事（Shielded Labs](https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102)によるレビュー済み）でも取り上げられています。

試すには、[Crosslink Feature Net](/guides/crosslink-feature-net)ガイドに従ってください。何も実行せずにネットワークを確認するには、[ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)のCrosslinkタブを開いてください。

## マイナーへの影響

現行の提案では、各ブロック報酬の40%がマイナーに配分され、さらに40%がプルーフ・オブ・ステーク報酬（ステーカーに36%、ファイナライザーに4%）、20%が開発基金に配分されます。報酬は既存の発行枠から支払われるため、上限の2,100万枚は変わりません。マイナーはブロックの生成を続けます。マイナーを含む誰でも、ZECをステーキングしたり、ファイナライザーを運用したりできます。PoW自体はなくなりません。安全モード中もマイニングは続きます。

## よくある誤解

- **すでに稼働していると思うこと。** これはテストネットを伴う提案であり、メインネットのルールではありません。
- **PoSがマイニングに取って代わると思うこと。** ハイブリッド方式です。ステークによる検証と並行して、PoWによるブロック生成が続きます。
- **ファイナリティを確認の高速化と捉えること。** ファイナリティが加えるのはロールバックへの安全性であり、速度ではありません。高速な視点は低レイテンシ台帳です。
- **2つの台帳を混同すること。** `LOG_ba`は別のチェーンではありません。ファイナライズ済み台帳を最大でも*L*ブロック分だけ先行します。

## 関連ページ

- [Crosslink Feature Net](/guides/crosslink-feature-net)：デスクトップアプリをインストールし、ファイナライザーにステークを委任して、自分の状況を確認できます。
- [Zebraフルノード](/zcash-tech/zebra-full-node)：Crosslink 2*クライアントの統合が予定されています。
- [フルノード](/zcash-tech/full-nodes)：ノードが現在どのようにコンセンサスルールを検証するかを説明します。
- [ネットワークアップグレード](/start-here/network-upgrades)：コンセンサスルールの変更がどのようにネットワークに反映されるかを説明します。
- [Zcash金融政策](/start-here/zcash-monetary-policy)：Crosslinkが再配分するブロック報酬の仕組みを説明します。

## リソース

- [Crosslink：Incentivized Feature Net（Zcashコミュニティフォーラム）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink（Shielded Labs](https://shieldedlabs.net/crosslink/)）と[Feature Netリリース](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [The Crosslink book](https://shieldedlabs.github.io/crosslink_book/)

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
