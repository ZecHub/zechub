<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslinkプロトコル

Crosslinkは、Zcashのコンセンサスの次の段階として提案されている設計で、プルーフ・オブ・ワーク（Proof-of-Work、PoW）とプルーフ・オブ・ステーク（Proof-of-Stake、PoS）を組み合わせたハイブリッド方式です。マイナーはブロックの生成を続け、ステーキングされたバリデーターのグループが第2のレイヤーを追加して、ブロックをファイナライズします。これはShielded Labsが開発しています。

> **ステータス：** Crosslinkは提案段階です。Zcashのメインネットでは有効になっておらず、まずZcashの標準的なガバナンスプロセスを経る必要があります。現在はパブリックテストネットであるShielded LabsのFeature Netで稼働しています。

## 概要

| | |
|---|---|
| **概要** | PoWとビザンチン障害耐性（BFT）プロトコルを組み合わせた、PoW/PoSのハイブリッド設計です |
| **主な保証** | PoWまたはPoSのいずれかが安全である限り、ファイナリティが保証されます |
| **2つの台帳** | ファイナライズ済み台帳（`LOG_fin`）と、レイテンシの低い台帳（`LOG_ba`）です |
| **フェイルセーフ** | ファイナリティの遅れが大きくなりすぎると、安全モードによって経済活動が一時停止します |
| **開発者** | Shielded Labsが、ZODLなどのパートナーとともに開発しています |
| **稼働場所** | CrosslinkFeature Net（テストネット） |

## ハイブリッド設計の理由

- **マイニングハードウェアへの依存を軽減します。** ステーキングにより、専門的なASICの運用者だけでなく、より多くのコイン保有者がネットワークのセキュリティ確保に貢献できます。
- **セキュリティを強化します。** ステーキングされたバリデーターが、チェーンの再編成や51%攻撃に対する保護を加えます。
- **エネルギー消費を抑えます。** セキュリティの一部を計算処理からステークに移します。
- **段階的に移行できます。** ハイブリッド方式は、純粋なPoSへの第一歩となります。マイニングとステーキングの共存を可能にし、バリデーターのステークと信頼が高まる間のリスクを抑えます。Ethereumでは、これに似た方式が本番環境で稼働しています。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 仕組み

Crosslinkは、同じチェーンについてZcashに2つの見方を提供します。

- **ファイナライズ済み台帳（`LOG_fin`）。** ブロックがこの台帳に入ると、BFTプロトコルまたはPoWチェーンのいずれかが安全である限り、ロールバックされません。ネットワークが分断された場合も稼働を続けます。同等の承認数で比較すると、レイテンシは現在のZcashブロックチェーンの2倍をわずかに上回ります。
- **レイテンシの低い台帳（`LOG_ba`）。** 高速な方の見方です。ファイナライズ済み台帳を最大でも*L*ブロック分だけ先に進みます。セキュリティとレイテンシは、現在のZcashと同等以上です。簡略化されたCrosslink 2*設計では、PoWチェーンです。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**ファイナライザー。** ファイナライザーと呼ばれるバリデーターは、ステークされたZECに基づいてブロックに署名します。ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーが投票してブロックをファイナライズします。以前の文書では、これらをノータリーと呼んでいます。初期段階では固定されたメンバーが使われ、後の段階ではステークに基づいて選出されます。

**Crosslink 2。** この簡略化された設計では、BFTの提案者とマイナーを統合します。これにより、構造上の変更を減らし、プロトタイプの作成とデプロイを容易にする「ダミー」のBFTレイヤーを利用できます。

### 安全モード

ファイナライズ済み台帳が、レイテンシの低い台帳よりも*L*ブロックを超えて遅れると、Crosslinkは**安全モード**に入ります。PoWによるブロック生成は続くため、基本的なセキュリティは維持されますが、ファイナリティが追いつくまで経済活動は一時停止します。これにより、高速な台帳がファイナライズ済みの範囲を大きく先行するのを防ぎ、大規模な攻撃などの例外的な事態からの復旧を支援します。

## たとえ話

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

宅配サービスが、1件の配達について2種類の書類を発行すると考えてみてください。**追跡スキャン情報**はすぐに表示されますが、後から訂正されることもあります。**署名済みの配達受領証**は届くまでに時間がかかりますが、発行されれば誰も異議を唱えません。レイテンシの低い台帳がスキャン情報、ファイナライズ済み台帳が受領証にあたります。安全モードとは、署名済みの受領証が届かなくなったときに、スキャン情報だけを根拠とする支払いを配送拠点が拒否するようなものです。

## Crosslinkの現状

Crosslinkはまだ提案段階です。Shielded Labsの[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)には、メインネットで有効化する前に「標準的なZcashのガバナンスプロセスを経る必要がある」と記されています。

現在存在するのは**Feature Net**です。これはShielded Labsが運営するテストネットで、独自のテストコインcTAZを使用します。誰でもマイニング、ステーキング、ファイナライザーの運用ができます。[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)を基に構築されており、数週間ごとに新しいバージョン番号のリリースが公開されています。2026年11月2日時点で最新の安定版はバージョン16で、11月5日時点ではバージョン17がプレリリース中となっており、Feature Netネットワークアップグレードが予定されていました。

各リリースは通常のプルーフ・オブ・ワークとして始まり、段階的にCrosslinkを有効にします。まずステーキング、次に最初のファイナライザー名簿、そしてBFTファイナリティが導入されます。正確なブロック高はリリースごとに変わるため、参加する前にリリースノートを確認してください。

メインネットでCrosslinkを有効化するには、コンセンサスの変更（ステーク分布の定義と、ハイブリッドコンセンサスに合わせたネットワークルールの更新）、報酬体系の再設計、段階的な展開も必要になります。以前のプロトタイプは[zebra-crosslinkリポジトリ](https://github.com/ShieldedLabs/zebra-crosslink)と[そのブック](https://shieldedlabs.github.io/zebra-crosslink/)にあります。現在の設計は[Crosslinkのブック](https://shieldedlabs.github.io/crosslink_book/)にあります。

試すには、[Crosslink Feature Net](/guides/crosslink-feature-net)ガイドに従ってください。何も実行せずにネットワークを確認するには、[ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)のCrosslinkタブを開いてください。

## マイナーにとっての意味

時間が経つにつれ、ブロック報酬のうちステーカーに配分される割合が増えるため、PoWマイナーの収益は減少します。この設計は段階的に導入されるため、マイナーはステーキングや他のネットワーク上の役割などを通じて、適応する時間を確保できます。PoW自体がなくなるわけではありません。安全モード中もマイニングは続きます。

## よくある誤解

- **すでに有効になっていると思い込むこと。** これはテストネットを伴う提案であり、メインネットのルールではありません。
- **PoSがマイニングに取って代わると思い込むこと。** これはハイブリッド方式です。ステークによる検証と並行して、PoWによるブロック生成が続きます。
- **ファイナリティを承認の高速化と捉えること。** ファイナリティはロールバックへの安全性を高めるもので、速度を上げるものではありません。レイテンシの低い台帳が高速な方の見方です。
- **2つの台帳を混同すること。** `LOG_ba`は別のチェーンではなく、ファイナライズ済み台帳を最大で*L*ブロック分だけ先に進めたものです。

## 関連ページ

- [Crosslink Feature Net](/guides/crosslink-feature-net)：デスクトップアプリをインストールし、ファイナライザーにステークを委任して、自分の状況を確認します。
- [Zebraフルノード](/zcash-tech/zebra-full-node)：Crosslinkクライアントが統合される予定の先です。
- [フルノード](/zcash-tech/full-nodes)：現在、ノードがコンセンサスルールをどのように検証するかを説明します。
- [ネットワークアップグレード](/start-here/network-upgrades)：コンセンサスルールの変更がどのようにネットワークに反映されるかを説明します。
- [Zcash金融政策](/start-here/zcash-monetary-policy)：Crosslinkが再配分するブロック報酬の仕組みを説明します。

## リソース

- [Crosslink：インセンティブ付きFeature Net（Zcashコミュニティフォーラム）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [Crosslink：Shielded Labs](https://shieldedlabs.net/crosslink/)と[Feature Netリリース](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslinkのブック](https://shieldedlabs.github.io/crosslink_book/)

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
