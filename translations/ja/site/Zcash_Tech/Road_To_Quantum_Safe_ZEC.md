<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Road_To_Quantum_Safe_ZEC.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="ページを編集"/>
</a>

# 量子耐性のあるプライベートZECへの道筋をやさしく解説

*新しい鍵から新しい家へ*

> **12月20日時点：** NU8は2026年12月17日にメインネットで稼働を開始しました（ブロック 3,685,000）。Ironwoodは2026年7月から稼働しています。Tachyonはまだ提案段階です。ポスト量子ソリューションの開発は続いています。

## 要約

- 量子コンピューターは、いつかデジタル資産を守る暗号を破る可能性があります。Zcashはすでに対策に取り組んでいます。
- **完了：** NU8は、公開型ZEC向けに量子耐性のある署名方式である**Bonsai**を導入しました。Saplingは現在、退出専用です。Ironwood（新しいプライベートプール）により、量子暗号が破られた場合に資金を復旧できます。
- **次の段階：** シールドされた支払いにポスト量子プライバシーを追加し、新しいポスト量子のシールドされたプールを開始します。ZODLのロードマップではこの2つの段階を扱っており、[ZIP 219](https://zips.z.cash/zip-0219)は新しいプールについて述べています。
- **Tachyon**は、Zcashのスケーラビリティを高め、完全なポスト量子プライバシーを実現することを目指しています。

---

![Infographic: the road to quantum-safe private ZEC in three steps drawn as houses. Step one, Live now: a house with a bonsai lock on the glass shopfront (NU8, transparent ZEC), an exit-only Sapling door and the Ironwood safe, whose funds can be recovered later (ZIP 2005). A note says Ironwood alone does not make Zcash quantum-safe. Step two, Migration and preparation: the same house with a shield-marked lock, and planned post-quantum encryption inside the existing shielded protocol to protect newly created shielded transactions. Step three, Ultimate goal: a castle for a new shielded pool that protects both the security and the privacy of funds against quantum-capable attackers, with designs in progress including Tachyon, not yet activated. A corner box recommends moving Sapling funds to Ironwood with your wallet, in small steps. The bottom line reads: Status as of Dec 20, 2026: plans and drafts. Sources: ZIP 2005, ZIP 219, ZIP 280, Zcash Community Forum.](/content-images/quantum-safe-roadmap.webp)

## 対象読者

このガイドは、ZECの保有者で、Ironwood、Tachyon、Bonsaiやポスト量子関連の更新について聞いたことはあるものの、それらがどう関係するのかよく分からない方を対象としています。

<br/>

## 問題を1枚の絵で考える

例えるなら、あなたのコインは、鍵のかかった家（楕円曲線暗号）に保管された貴重品のようなものです。十分に強力な量子コンピューターなら、その鍵を破れる可能性があるため、アップグレードが必要です。

主な問題は、盗難、偽造、そしてプライベートな支払いの露見です。それぞれ個別に対処する必要があり、複数の更新が必要です。

<br/>

## 現在の状況

### 公開型ZEC：Bonsai（稼働中）

NU8は新しい種類の公開型アドレスを導入しました。これらのアドレスに送られたコインは、ハッシュベースの署名方式である**Bonsai**（[ZIP 274](https://zips.z.cash/zip-0274)）によって保護されます。Bonsaiの使用は任意です。従来のアドレスも引き続き使えますが、コインをBonsaiアドレスに移し、ウォレットが対応していれば、追加の保護を得られます。詳しくは[Zcash Foundationのお知らせ](https://forum.zcashcommunity.com/t/60258)をご覧ください。

### Sapling：退出専用（稼働中）

NU8以降、Saplingプールに新しいコインを追加することはできませんが、既存のSaplingコインは引き続き使用および引き出しができます（[ZIP 219](https://zips.z.cash/zip-0219)）。

### Ironwood：復旧可能なプール（稼働中）

IronwoodはZcashの4番目のシールドされたプールで、復旧プロトコル（[ZIP 2005](https://zips.z.cash/zip-2005)）を通じて、量子暗号が破られた場合に資金を復旧できます。これは実質的に安全なバックアップです。

ZIP 2005からの注意点が2つあります。
- Ironwoodだけでは、プロトコルは量子耐性を持ちません。これはその方向への一歩にすぎません。
- 仕様はまだ非常に大まかで、設計上の決定事項の多くはまだ確定していません。

この方法では、Sprout、Sapling、Orchardにある資金を取り戻せません。これらをIronwoodに移す計画です。

<br/>

## 今後の予定

### 3つの段階

ZODLは、ネットワークアップグレードを重ねて移行する計画を示しています（[Zcashのポスト量子セキュリティへの移行](https://forum.zcashcommunity.com/t/59915)）。

1. **強化。** 公開型トランザクションにポスト量子署名を追加し、古いシールドされたプールを終了して、さらなるアップグレードに備えます。NU8もその一環です（[ZIP 280](https://zips.z.cash/zip-0280)）。
2. **プライバシー。** 新しいシールドされたトランザクションにポスト量子暗号化を導入します。
3. **ポスト量子のシールドされたプロトコル。** セキュリティとプライバシーを中核に据えた新しいシールドされたプールを開始します。[ZIP 219](https://zips.z.cash/zip-0219)では、その方向への段階としてIronwoodとTachyonに言及しています。

詳細とスケジュールはまだ検討中のため、現時点では日程は決まっていません。

### Tachyonの位置づけ

Tachyon（Sean Boweのチーム）は、Zcashのスケーラビリティ向上を目指しています。トランザクションのサイズを100分の1に縮小し、バリデーターが増え続ける状態を処理しなくて済むようにします。完全なポスト量子プライバシーも利点の1つです（[Project Tachyon](https://tachyon.z.cash/)）。また、ウォレットがブロックチェーンと同期する新しい方法（オブリビアス同期）も導入します。詳しくは[Sean Boweの投稿](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)をご覧ください。スケーリングについては、[Project Tachyonのページ](/zcash-tech/project-tachyon)に詳しい情報があります。

<br/>

## 必要な対応

1. Saplingプールにコインがある場合は、ウォレット移行ツールを使ってIronwoodに移してください。一度にすべてを移すと、より多くの情報が明らかになる可能性があるため、時間をかけて少しずつ移すのがおすすめです。
2. 公開型コインに必要な機能にウォレットが対応するまでお待ちください。変更を行う前に、必ずウォレットが対応していることを確認してください。

<br/>

## よくある誤解

- **「NU8によって、すべてのプライベートなZECが量子耐性になった。」** NU8が対象とするのは公開型の部分だけです。シールドされた部分には後から対処します。
- **「IronwoodとTachyonは同じものだ。」** Ironwoodは2026年7月から稼働しています。Tachyonはスケーラビリティに関する別の提案です。
- **「復旧可能なら量子耐性がある。」** これは資金を復旧できるという意味にすぎません。ZIP 2005では、Ironwoodだけでは不十分であることが明確にされています。
- **「今すぐすべて移さなければならない。」** 急ぐ必要はなく、資金を一度にすべて移す必要もありません。従来のコインを使い続け、都合のよいときにウォレットツールを使って移せます。

<br/>

## 用語集

| 用語 | 平易な説明 |
|---|---|
| Post-quantum | 量子コンピューターに対しても安全性を保てるように作られています |
| Bonsai | 新しい公開型アドレスを保護するハッシュベースの署名です（ZIP 274） |
| Ironwood | 最新のシールドされたプールで、量子暗号が破られた後にノートを復旧できます（ZIP 2005） |
| Sapling | 古いシールドされたプールで、現在は退出専用です |
| Tachyon | Zcash向けに提案されたスケーリング設計で、副次的にポスト量子プライバシーを実現します |
| Oblivious synchronization | ウォレットがチェーンと同期する新しい方法で、Tachyonで使われています |
| Recovery protocol | 量子暗号が破られた後にIronwoodのノートから資金を取り戻すための将来のプロトコルです |

<br/>

## 参考資料

- [ZIP 2005：Ironwood量子復旧可能性](https://zips.z.cash/zip-2005)
- [ZIP 219：Saplingチェーンの価値プールへの新しい価値の追加を無効化](https://zips.z.cash/zip-0219)
- [ZIP 280：NU8ネットワークアップグレードの展開](https://zips.z.cash/zip-0280)
- [ZIP 274：ポスト量子公開型署名方式Bonsai](https://zips.z.cash/zip-0274)
- [Zcashコミュニティフォーラム：Zcashのポスト量子セキュリティへの移行（ZODL、2026年12月4日）](https://forum.zcashcommunity.com/t/59915)
- [Zcashコミュニティフォーラム：NU8が稼働中（Zcash Foundation、2026年12月17日）](https://forum.zcashcommunity.com/t/60258)
- [Zcashコミュニティフォーラム：Ironwoodとその先を支えるエンジニアリング（2026年12月17日）](https://forum.zcashcommunity.com/t/60255)
- [Project Tachyon](https://tachyon.z.cash/)
- [Sean Bowe：Tachyon、オブリビアス同期によるZcashのスケーリング（2025年4月2日）](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/)

<br/>

## 関連ページ

- [NU8をやさしく解説](/zcash-tech/nu8)
- [Bonsaiをやさしく解説](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Project Tachyon](/zcash-tech/project-tachyon)
- [Sapling](/zcash-tech/sapling)
- [Zcashはポスト量子ですか？](/zcash-tech/is-zcash-post-quantum)
- [ポスト量子セキュリティ](/zcash-tech/post-quantum-security)

_[Olly Okeev](https://x.com/OllyOkeev)がZecHub向けに執筆しました。_
