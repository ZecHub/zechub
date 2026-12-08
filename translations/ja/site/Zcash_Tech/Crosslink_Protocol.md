<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Crosslink_Protocol.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Crosslinkプロトコル（Protocol）

Crosslinkは、Zcashのコンセンサス（consensus）を次の段階へ進めるために提案された設計です。プルーフ・オブ・ワーク（Proof-of-Work、PoW）とプルーフ・オブ・ステーク（Proof-of-Stake、PoS）を組み合わせたハイブリッド方式です。マイナーは引き続きブロックを生成し、ステークされたバリデーターのグループが第2層を追加して、ブロックをファイナライズします。この設計はShielded Labsが開発しています。

> **ステータス:** Crosslinkは提案段階です。Zcashのメインネットでは稼働しておらず、まずZcashの標準的なガバナンス（governance）プロセスを経る必要があります。現在は、公開テストネットであるShielded LabsのFeature Netで稼働しています。

## 概要

| | |
|---|---|
| **概要** | PoWとビザンチン障害耐性（Byzantine Fault Tolerance、BFT）プロトコルを組み合わせた、PoW/PoSのハイブリッド設計です |
| **主な保証** | PoWまたはPoSのいずれかが安全である限り、ファイナリティが保証されます |
| **2つの台帳** | ファイナライズ済み台帳（`LOG_fin`）と、レイテンシの低い台帳（`LOG_ba`）です |
| **フェイルセーフ** | ファイナリティの遅れが大きくなりすぎると、安全モードによって経済活動を一時停止します |
| **開発者** | ZODLなどのパートナーとともにShielded Labsが開発しています |
| **稼働場所** | CrosslinkFeature Net（テストネット）です |

## ハイブリッド設計の理由

- **マイニング用ハードウェアへの依存を軽減します。** ステーキングによって、専門的なASIC運用者だけでなく、より多くのコイン保有者がネットワークの保護に参加できます。
- **セキュリティを強化します。** ステークされたバリデーターが、チェーンの再編成や51%攻撃に対する保護を追加します。
- **エネルギー消費を抑えます。** セキュリティの一部を計算処理からステークへ移します。
- **段階的に移行できます。** ハイブリッド方式は純粋なPoSへ移行するための第一歩です。マイニングとステーキングを併存させ、バリデーターのステークと信頼が高まる間、リスクを抑えられます。Ethereumでは、これに似た方式が本番環境で稼働しています。

![image](/content-images/a2ffb19d-e570-4723-b669-a66e14fc6b71-a727c958de.webp)

## 仕組み

CrosslinkはZcashに、同じチェーンを2つの視点から見せます。

- **ファイナライズ済み台帳（`LOG_fin`）。** いったんブロックがこの台帳に入ると、BFTプロトコルまたはPoWチェーンのいずれかが安全である限り、ロールバックされません。ネットワークが分断されても稼働を続けます。確認数が同等の場合、レイテンシは現在のZcashブロックチェーンよりわずかに2倍を超える程度です。
- **レイテンシの低い台帳（`LOG_ba`）。** 高速な視点です。ファイナライズ済み台帳を最大でも*L*ブロックだけ先行して拡張し、セキュリティとレイテンシは、現在のZcashより悪くなりません。簡略化されたCrosslink 2*の設計では、PoWチェーンです。

![image](/content-images/fd039664-4852-4fb0-8c88-0615f1ed116e-41459b81dc.webp)

**ファイナライザー。** ファイナライザーと呼ばれるバリデーターは、ステークされたZECに基づいてブロックを承認します。ステーカーはコインをファイナライザーに委任し、最も多くのステークを持つファイナライザーが投票してブロックをファイナライズします。古い文書では、ファイナライザーはノータリーと呼ばれています。初期段階では固定されたセットを使用し、後の段階ではステークに基づいて選出します。

**Crosslink 2。** この簡略化された設計では、BFTの提案者とマイナーを統合します。これにより、構造上の変更が少なくなり、プロトタイプの作成と展開がより簡単な「ダミー」BFTレイヤーを実現できます。

### 安全モード

ファイナライズ済み台帳がレイテンシの低い台帳から*L*ブロックを超えて遅れると、Crosslinkは**安全モード（Safety Mode）**に入ります。基本的なセキュリティは維持されるため、PoWによるブロック生成は続きますが、ファイナリティが追いつくまで経済活動は一時停止します。これにより、高速な台帳がファイナライズ済みの範囲を大きく先行するのを防ぎ、大規模な攻撃などの例外的な事態からの復旧を支援します。

## たとえ話

![image](/content-images/b34afda4-fe33-448f-b0dd-279fd6cef1f5-73f58cdcc6.webp)

宅配サービスが、1件の配達について2種類の書類を発行するとします。**追跡スキャン**はすぐに表示されますが、ときどき修正されます。**署名済み配達受領証**は後から届きますが、いったん発行されると誰も異議を唱えません。レイテンシの低い台帳は追跡スキャンに、ファイナライズ済み台帳は受領証に相当します。安全モードとは、署名済み受領証が届かなくなったときに、スキャンだけを根拠とする支払いを配送拠点が拒否するようなものです。

## Crosslinkの現状

Crosslinkはまだ提案段階です。Shielded Labsの[Crosslink FAQ](https://shieldedlabs.net/crosslink-faq/)には、メインネットで有効化する前に「標準的なZcashのガバナンスプロセスを経る必要がある」と記載されています。

現在存在するのは**Feature Net**です。Shielded Labsが運営するテストネットで、独自のテストコインcTAZを使用します。誰でもマイニング、ステーキング、ファイナライザーの運用に参加できます。[crosslink_monolith](https://github.com/ShieldedLabs/crosslink_monolith/releases)を基に構築されており、数週間ごとに新しい番号付きリリースが公開されます。2026年11月2日時点で最新の安定版はVersion 16で、11月5日時点ではVersion 17がプレリリース中であり、Feature Netネットワークアップグレードが予定されていました。

各リリースは通常のプルーフ・オブ・ワークから始まり、段階的にCrosslinkを有効化します。まずステーキング、次に最初のファイナライザー群、そしてBFTによるファイナリティの順です。正確なブロック高はリリースごとに異なるため、参加する前にリリースノートを確認してください。

メインネットでCrosslinkを有効化するには、コンセンサスの変更（ステーク分布の定義と、ハイブリッドコンセンサスに向けたネットワークルールの更新）、報酬構造の再設計、段階的な展開も必要です。以前のプロトタイプは[zebra-crosslink repository](https://github.com/ShieldedLabs/zebra-crosslink)と[its book](https://shieldedlabs.github.io/zebra-crosslink/)にあります。現在の設計は[Crosslink book](https://shieldedlabs.github.io/crosslink_book/)に記載されています。

試すには、[Crosslink Feature Net](/guides/crosslink-feature-net)ガイドに従ってください。何も実行せずにネットワークを確認するには、[ZecHub Tools](https://zechub.wiki/tools?tool=crosslink)のCrosslinkタブを開いてください。

## マイナーにとっての意味

時間の経過とともにブロック報酬のうちステーカーに渡る割合が増えるため、PoWマイナーの収益は減少します。この設計では段階的に導入するため、マイナーはステーキングや、ネットワークにおける他の役割を担うなどして、対応する時間を確保できます。PoWそのものがなくなるわけではありません。安全モード中もマイニングは続きます。

## よくある誤解

- **すでに有効だと思い込むこと。** これはテストネットを備えた提案であり、メインネットのルールではありません。
- **PoSがマイニングに取って代わると思い込むこと。** ハイブリッド方式です。ステークされたバリデーションと並行して、PoWによるブロック生成も続きます。
- **ファイナリティを、確認が速くなることだと捉えること。** ファイナリティがもたらすのはロールバックに対する安全性であり、速度ではありません。レイテンシの低い台帳が高速な視点です。
- **2つの台帳を混同すること。** `LOG_ba`は別のチェーンではありません。ファイナライズ済み台帳を最大でも*L*ブロックだけ拡張します。

## 関連ページ

- [Crosslink Feature Net](/guides/crosslink-feature-net)：デスクトップアプリをインストールし、ファイナライザーにステークを委任して、自分の状況を確認します。
- [Zebra Full Node](/zcash-tech/zebra-full-node)：Crosslink 2*クライアントの統合が計画されています。
- [Full Nodes](/zcash-tech/full-nodes)：ノードが現在どのようにコンセンサスルールを検証しているかを説明します。
- [Network Upgrades](/start-here/network-upgrades)：コンセンサスルールの変更がどのようにネットワークへ反映されるかを説明します。
- [Zcash Monetary Policy](/start-here/zcash-monetary-policy)：Crosslinkが再配分するブロック報酬の仕組みを説明します。

## リソース

- [Crosslink：インセンティブ付きFeature Net（Zcashコミュニティフォーラム）](https://forum.zcashcommunity.com/t/crosslink-incentivized-feature-net/55210)
- [CrosslinkのShielded Labs](https://shieldedlabs.net/crosslink/)と[Feature Netのリリース](https://github.com/ShieldedLabs/crosslink_monolith/releases)
- [Crosslinkの本](https://shieldedlabs.github.io/crosslink_book/)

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
