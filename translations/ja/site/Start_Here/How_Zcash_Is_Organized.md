# Zcashはどのように組織されているか


## まとめ

- Zcashは1つの企業によって構築されているのではなく、作業のそれぞれ異なる部分を担う多くの独立した組織によって構築されています
- その歴史の大半において、開発を主導してきたのは2つの組織、Electric Coin CompanyとZcash Foundationでした
- 2026年1月、ガバナンス（Governance）をめぐる紛争の後、Electric Coin Companyのチーム全員が辞任し、エコシステムは複数の独立したチームへと再編されました
- 現在、プロトコル、ノード（Node）ソフトウェア、ウォレット（Wallet）、研究、スケーリング（Scaling）、資金調達は、それぞれ別々のグループによって担われています
- Zcashを支配する単一の組織は存在せず、ネットワークはオープンソースかつパーミッションレス（Permissionless）であり、あらゆる変化を通じて通常どおり稼働し続けました

## 対象読者

- 実際にZcashを構築し維持しているのは誰なのかを理解しようとしている新規参入者
- エコシステムに数多く存在する組織名に戸惑っている人
- 誰と協力するか、あるいはどこに提案を送るかを決めようとしているコントリビューター

## これが重要な理由

構造を理解すると、他のすべてが容易になります。自分が依存しているコードを誰が維持しているのか、助成金（Grant）を申請するには誰にアプローチすればよいのか、そして自分が関心を持つネットワークの部分に誰が責任を負っているのかが分かります。また、これはZcashの静かな強みの1つも明らかにします。作業が独立したグループに分散しているため、単一障害点がプロジェクトを乗っ取ったり停滞させたりすることはありません。

このページは地図です。このウィキにすでに完全なページがある組織については、そこに書かれている内容を繰り返すのではなく、短いノート（Note）と詳しく読むためのリンクを示します。

## 以前の仕組み

Zcashの歴史の大半において、2つの組織が先導していました。

Electric Coin Companyは2016年にZcashを立ち上げ、コア開発チームの大部分を雇用していました。それはZcashを支援するために設立された非営利の理事会であるBootstrapによって監督されていました。Zcash Foundationは独立した非営利団体としてこれと並んで活動し、プロトコルの管理と独立したノードの構築に注力していました。どちらも、開発のために確保されたブロック報酬（Block Reward）の一部によって主に資金提供されていました。

この2本柱の構造は何年にもわたって維持されましたが、それはこの共同の資金提供と、2つの組織が足並みを揃え続けることに依存していました。当初の開発資金が変化し、その長期的な将来が不確かになるにつれて、継続的な作業の費用をどのように賄うかという問題がより切実になりました。この資金の問題は、その後に起きた変化の多くの中核にあります。そして、一部のチームが現在、外部資本を調達する一方で、他のチームが助成金に頼っている理由の1つでもあります。

## 2026年の再編

2026年1月、構造は大きく変わりました。1月7日、Electric Coin Companyの最高経営責任者であるJosh SwihartはXで、会社のチーム全員が辞任したと発表しました。

Bootstrapは、2020年に、完全子会社となっていたElectric Coin Companyを統治するために設立された非営利団体でした。会社のチームとこの理事会との間の意見の相違は時間とともに大きくなり、組織の方向性、開発資金の調達方法、そしてチームが外部資本を調達するために民間企業へ移そうと望んでいたZashiウォレットの将来など、いくつかの問題に及びました。Swihartはこの退任を「建設的退職」と表現しました。これは、状況が非常に過酷に変更され辞任が事実上強制されたことを意味する法律用語であり、理事会の過半数がZcashのミッションと足並みを揃えなくなったと述べました。

公平を期すために、もう一方の側の説明も重要です。Bootstrapは、この対立をガバナンスと非営利団体の法令遵守の問題として位置づけました。Zcashの創設者であるZooko Wilcoxは、紛争で名指しされた理事会メンバーを公に擁護し、長年彼らと仕事をしてきて、高い誠実さを持つ人物だと考えていると述べる一方で、論争そのものについてはどちらの側にもつかないことを明確にしました。

争いのなかった点が2つあります。どの当事者も犯罪行為を主張していないため、これは訴訟ではなく、企業とガバナンスをめぐる意見の相違でした。そして、Zcashネットワーク自体は影響を受けず、オープンソース、パーミッションレス、安全で、完全に稼働し続けました。これはSwihartとWilcoxの両方がユーザーに強調した点です。

その後に起きたのは崩壊ではなく再編でした。元会社のチームは2026年後半にZODLを設立し、別途、元Bootstrapの理事会メンバー3名がSovrightを設立しました。開発は、複数の独立したチームにまたがる、より分散した形に落ち着きました。

ここで説明した声明は、2026年1月7日にJosh Swihart (@jswihart) とZooko Wilcox (@zooko) によってX上で公開されたもので、元の投稿はそこで全文を読むことができます。

## 現在Zcashを構築しているのは誰か

現在、作業は独立した組織に分散しており、それぞれが明確な役割を担っています。

### 2026年の分裂で生まれた2つの組織

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **ZODL** | 元Electric Coin Companyチームによって設立され、Josh Swihartが率いるZcash Open Development Lab。外部投資家から2,500万ドル以上を調達し、Zcashの最新のシールドされた（shielded）トランザクション（Transaction）を支えるHalo 2 証明システムを含むコアプロトコル開発や、以前はZashiと呼ばれていたデフォルトでシールドされたモバイルウォレットであるZODLウォレットに取り組んでいます。 | [ZODL](/zcash-organizations/zodl) |
| **Sovright** | 元Bootstrapの理事会メンバー3名によって設立された非営利団体。エコシステム向けのツール（Tools）とサポートに注力しており、古くてメンテナンスされていないウォレットに取り残された資金を初期のユーザーが回収できるようにするツールであるArgosを構築しました。 | [Sovright](/zcash-organizations/sovright) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZODL**

元Electric Coin Companyチームによって設立され、Josh Swihartが率いるZcash Open Development Lab。外部投資家から2,500万ドル以上を調達し、Zcashの最新のシールドされたトランザクションを支えるHalo 2 証明システムを含むコアプロトコル開発や、以前はZashiと呼ばれていたデフォルトでシールドされたモバイルウォレットであるZODLウォレットに取り組んでいます。

[ZODL](/zcash-organizations/zodl)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Sovright**

元Bootstrapの理事会メンバー3名によって設立された非営利団体。エコシステム向けのツールとサポートに注力しており、古くてメンテナンスされていないウォレットに取り残された資金を初期のユーザーが回収できるようにするツールであるArgosを構築しました。

[Sovright](/zcash-organizations/sovright)

</div>

</div>

### プロトコルの管理、研究、ノードソフトウェア

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **Zcash Foundation** | Zebraを維持しています。これは、古いzcashdクライアントが廃止されるにつれてネットワークの主要ノードとなるRustノードです。また、Zcash GitHub組織、z.cashウェブサイト、X上の主要なZcashアカウントを管理し、これらの資産の一部を管理するためにZecHubと提携しています。 | [Zcash Foundation](/zcash-organizations/zcash-foundation) |
| **Shielded Labs** | スイスを拠点とする、寄付によって資金提供される独立した非営利団体。研究と長期的な持続可能性に注力しており、将来の開発に資金を提供するネットワーク持続性メカニズムや、Zcashにプルーフ・オブ・ステーク（proof of stake）のファイナリティを追加するCrosslinkの取り組みが含まれます。また、2026年にOrchardプール（Pool）の脆弱性を発見したセキュリティ監査に資金を提供しました。 | [Shielded Labs](/zcash-organizations/shielded-labs) |
| **Electric Coin Company** | 2016年にZcashを創設して立ち上げた組織として、歴史の一部であり続けています。 | [Electric Coin Company](/zcash-organizations/electric-coin-company) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Foundation**

Zebraを維持しています。これは、古いzcashdクライアントが廃止されるにつれてネットワークの主要ノードとなるRustノードです。また、Zcash GitHub組織、z.cashウェブサイト、X上の主要なZcashアカウントを管理し、これらの資産の一部を管理するためにZecHubと提携しています。

[Zcash Foundation](/zcash-organizations/zcash-foundation)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Shielded Labs**

スイスを拠点とする、寄付によって資金提供される独立した非営利団体。研究と長期的な持続可能性に注力しており、将来の開発に資金を提供するネットワーク持続性メカニズムや、Zcashにプルーフ・オブ・ステークのファイナリティを追加するCrosslinkの取り組みが含まれます。また、2026年にOrchardプールの脆弱性を発見したセキュリティ監査に資金を提供しました。

[Shielded Labs](/zcash-organizations/shielded-labs)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Electric Coin Company**

2016年にZcashを創設して立ち上げた組織として、歴史の一部であり続けています。

[Electric Coin Company](/zcash-organizations/electric-coin-company)

</div>

</div>

### スケーリングと暗号技術

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **プロジェクトTachyon** | 暗号技術者Sean Boweが率いるスケーリングの取り組み。ウォレットがブロックチェーン（Blockchain）と同期する新しい方法である「忘却同期（oblivious synchronization）」を提案しており、これはトランザクションを小さくし、副次的効果としてZcashをポスト量子プライバシー（Privacy）へと近づけます。 | [tachyon.z.cash](https://tachyon.z.cash/) |
| **Valar Group** | 大規模なプライベートかつポスト量子のデジタルキャッシュのためのZcashプロトコルに取り組む暗号研究・エンジニアリングラボ。スケーリングと量子に関する作業でプロジェクトTachyonと緊密に協力しています。 | [valargroup.dev](https://valargroup.dev/) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**プロジェクトTachyon**

暗号技術者Sean Boweが率いるスケーリングの取り組み。ウォレットがブロックチェーンと同期する新しい方法である「忘却同期（oblivious synchronization）」を提案しており、これはトランザクションを小さくし、副次的効果としてZcashをポスト量子プライバシーへと近づけます。

[tachyon.z.cash](https://tachyon.z.cash/)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Valar Group**

大規模なプライベートかつポスト量子のデジタルキャッシュのためのZcashプロトコルに取り組む暗号研究・エンジニアリングラボ。スケーリングと量子に関する作業でプロジェクトTachyonと緊密に協力しています。

[valargroup.dev](https://valargroup.dev/)

</div>

</div>

### 地域・コミュニティ組織

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **Obscura Labs** | ナイジェリアに登録された独立組織で、アフリカと新興市場に焦点を当て、インフラと普及への道筋を構築しています。 | [Obscura Labs](/zcash-organizations/obscura-labs) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Obscura Labs**

ナイジェリアに登録された独立組織で、アフリカと新興市場に焦点を当て、インフラと普及への道筋を構築しています。

[Obscura Labs](/zcash-organizations/obscura-labs)

</div>

</div>

### 教育

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **ZecHub** | Zcashのための分散型（Decentralized）教育ハブ。コミュニティメンバーが協力して、チュートリアル、ウィキのドキュメント、ポッドキャスト、週刊ニュースレター（Newsletter）を通じて、人々がエコシステムを理解し、参加方法を学ぶのに役立つコンテンツを作成、検証、宣伝しています。いま読んでいるこのウィキはZecHubの一部であり、Zcash Foundationはコミュニティリソースの一部を管理するためにこれと提携しています。 | [ZecHubとは何か](/start-here/what-is-zechub) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ZecHub**

Zcashのための分散型教育ハブ。コミュニティメンバーが協力して、チュートリアル、ウィキのドキュメント、ポッドキャスト、週刊ニュースレターを通じて、人々がエコシステムを理解し、参加方法を学ぶのに役立つコンテンツを作成、検証、宣伝しています。いま読んでいるこのウィキはZecHubの一部であり、Zcash Foundationはコミュニティリソースの一部を管理するためにこれと提携しています。

[ZecHubとは何か](/start-here/what-is-zechub)

</div>

</div>

### 資金提供

<div className="hidden md:block">

| 組織 | 活動内容 | さらに読む |
| --- | --- | --- |
| **Zcash Community Grants** | ブロック報酬の一部から、独立したコントリビューターやコミュニティプロジェクトに資金を提供し、コア組織を超えた多くのチームに作業を広げています。 | [Zcash Community Grants](/zcash-organizations/zcash-community-grants) |
| **フィナンシャル・プライバシー財団** | Zcashのエコシステムとコミュニティプロジェクトを支援しています。 | [フィナンシャル・プライバシー財団](/zcash-organizations/financial-privacy-foundation) |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcash Community Grants**

ブロック報酬の一部から、独立したコントリビューターやコミュニティプロジェクトに資金を提供し、コア組織を超えた多くのチームに作業を広げています。

[Zcash Community Grants](/zcash-organizations/zcash-community-grants)

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**フィナンシャル・プライバシー財団**

Zcashのエコシステムとコミュニティプロジェクトを支援しています。

[フィナンシャル・プライバシー財団](/zcash-organizations/financial-privacy-foundation)

</div>

</div>

これらの組織はいずれもオープンソースのリポジトリを維持しているため、その作業は誰でも読んで、確認して、その上に構築することができます。そして、組織だけがすべてではありません。多くの重要な貢献は、コア組織だけではなく、個人や、助成金を通じて資金提供される契約企業からもたらされています。その傍らには、ウォレットチーム、地域コミュニティ、独立したデベロッパー（Developer）、そしてプロトコルを構築することなくZECを保有し支援する投資家たちがいます。上記のリストは骨格であり、全体像ではありません。

## 新規参入者としてどこから始めるか

どの組織が自分にとって重要かは、何をしたいかによって決まります。

<div className="hidden md:block">

| やりたいこと… | 参照先 |
| --- | --- |
| Zcashを使いたい、ウォレットが欲しい | ZODLとそのウォレットは自然な出発点です |
| ノードを運用したい、またはネットワークソフトウェアを理解したい | Zcash FoundationとそのZebraノード |
| プロジェクトに資金を提供したい、または有償の作業に貢献したい | Zcash Community Grants |
| 研究とプロトコルの将来を追いたい | Shielded Labs、プロジェクトTachyon、およびValar Group |

</div>

<div className="md:hidden my-4 space-y-3">

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**Zcashを使いたい、ウォレットが欲しい**

ZODLとそのウォレットは自然な出発点です。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**ノードを運用したい、またはネットワークソフトウェアを理解したい**

Zcash FoundationとそのZebraノード。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**プロジェクトに資金を提供したい、または有償の作業に貢献したい**

Zcash Community Grants。

</div>

<div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm dark:border-slate-700 dark:bg-white/5 [&_p]:!my-0 [&_p+p]:!mt-2">

**研究とプロトコルの将来を追いたい**

Shielded Labs、プロジェクトTachyon、およびValar Group。

</div>

</div>

## 学び続ける

このウィキは、より深く学ぶためのものです。ですから、次に取るべき最善のステップは、読み続けることです。新規参入者に適した、いくつかの良い次のトピックを紹介します。

- ネットワークとコインの基本については、[ZECとZcashとは何か](/start-here/what-is-zec-and-zcash)
- Zcashの使用について最初の一歩を踏み出すには、[新規ユーザーガイド](/start-here/new-user-guide)
- Zcashがどのようにトランザクションを非公開に保つかについては、[シールドされたプール](/using-zcash/shielded-pools)
- コインの供給量がどのように検証可能であり続けるかについては、[ターンスタイル](/zcash-tech/the-turnstile)
- ネットワークが移行中のシールドされたプールについては、[Ironwood](/zcash-tech/ironwood)
- Zcashが時間とともにどのように変化するかについては、[ネットワークアップグレード](/start-here/network-upgrades)
- プライバシーの背後にある暗号技術については、[zk-SNARKs](/zcash-tech/zk-snarks)

各ページはさらに多くの情報へリンクしているので、どこまでも糸をたどっていくことができます。

## よくある誤解

- Zcashは単一の企業に所有も支配もされておらず、どの組織も単独でネットワークを変更したり停止したりすることはできません
- 2026年の紛争はネットワーク、資金、プライバシーに影響を与えませんでした。それは組織上の意見の相違であり、プロトコルはその間も通常どおり稼働していました
- Electric Coin Companyを離れたチームによってZcashが終わったわけではなく、作業は新たな独立組織へと移りました
- 多くの組織を持つことは弱点ではなく強みです。単一障害点を取り除き、プロジェクトの回復力を保ちます
- ZECを保有したり宣伝したりすることは、Zcashを構築することと同じではありません。投資家や伝道者はコミュニティの一部ですが、プロトコルを開発するチームとは別です
