# Zcash 資金調達とガバナンスの概要

Zcashのオンチェーン資金調達モデル、ブロック報酬の仕組み、主要組織の役割

## 1. Zcashのブロック報酬の仕組み

Zcashはプルーフ・オブ・ワーク（Proof-of-Work）暗号資産です。マイニングされた各ブロックでは、ネットワークアップグレードで定められた固定のプロトコルルールに従って、**ブロック補助金**（新たに生成されるZEC）とトランザクション手数料が分配されます。

### 現行モデル（NU8、2026年12月17日、ブロック3,685,000から）

各ブロックで新たに生成されるZECは、次のように分配されます。

| 受取先 | 割合 | 資金の用途 |
|--|--|--|
| マイナー | 80% | マイナーへの直接的なブロック報酬 |
| 将来の開発・法的防衛基金ロックボックス | 8% | 将来の開発と法的防衛のために蓄積されます。分配の仕組みはまだ定められていません（[ZIP 1018](https://zips.z.cash/zip-1018)）。 |
| コイン保有者管理基金 | 12% | ZIP 1016のルールに基づくエコシステム助成金。3回目の半減期まで継続します。 |

**NU6以前（2020年から2024年11月まで）：** 各ブロック補助金の20%が開発組織に分配されていました。

- 7% → Electric Coin Company（ECC） / Bootstrapプロジェクト
- 5% → Zcash Foundation（ZF）
- 8% → メジャー助成金（現在のZcash Community Grants）

### 資金調達モデルの変遷

- **NU6（2024年11月、[ZIP 1015](https://zips.z.cash/zip-1015)）：** 従来の基金を終了し、8%のZCG配分と、12%の繰延ロックボックス配分を創設しました。
- **NU6.1（2025年11月、[ZIP 1016](https://zips.z.cash/zip-1016)）：** 12%の配分をコイン保有者管理基金に変更し、ロックボックスの残高を初期資金として割り当てました。
- **NU7（2026年11月、[ZIP 214](https://zips.z.cash/zip-0214) rev 3）：** 25秒ブロックに対応するため、両方の終了ブロック高を6,132,390に変更し、ZCGアドレス一覧を更新しました（[ZIP 2008](https://zips.z.cash/zip-2008)）。
- **NU8（2026年12月17日、ブロック3,685,000、[ZIP 1018](https://zips.z.cash/zip-1018)）：** ZCGの8%配分を終了しました。このブロック高から3回目の半減期まで、同じ8%が将来の開発・法的防衛基金ロックボックスに蓄積されます。また、ZCGから50,000ZECを一度だけ移動し、ネットワーク持続性メカニズムに充てることを定めています。

12%のコイン保有者管理基金は、ZIP 1016に基づき、ブロック6,132,390まで継続します。新しいロックボックスの分配方法はまだ定められていません。ZIP 1018の現状は[zips.z.cash](https://zips.z.cash)をご覧ください。

## 2. 主要組織と資金源

**Electric Coin Company（ECC） / Bootstrapプロジェクト**  
![ECC](/content-images/image-2024-02-03-164918723-f59419848a.webp)  
- Zcashの創設者（2016年）です。  
- 2024年11月まで、開発基金の約7%を歴史的に受け取っていました。  
- 2026年1月、コアチームが辞任し、ZODLを設立しました。ECC/Bootstrapは現在、プロトコル資金を受け取っておらず、主要な開発チームも雇用していません。  
-> [Electric Coin Company](https://zechub.wiki/zcash-organizations/electric-coin-company)

**Zcashオープン開発ラボ（ZODL）**  
![ZODL](/content-images/198608b2-9059-4cb7-aeb8-9354971376fd-d67c2d46f5.webp)  
- 2026年1月、旧ECCのエンジニアリングチームとプロダクトチームが設立しました。  
- a16z CryptoやCoinbase Venturesなどの投資家から2,500万ドル超を調達しました。  
- コアプロトコルの開発を継続し、Zodlウォレット（旧Zashi）を保守しています。オンチェーンのプロトコル資金は直接受け取っていません。  
-> [ZODL](https://zechub.wiki/zcash-organizations/zodl) · [zodl.com](https://zodl.com/)

**Zcash Foundation（ZF）**  
![ZF](/content-images/image-2024-02-03-165803028-2532c6c3ac.webp)  
- 独立した501(c)(3)非営利団体です。Zebraを保守し、ZCAPを運営しています。  
- 歴史的に開発基金の5%を受け取っていました。NU6以降、プロトコルから直接資金を受け取っていません。  
- ZIP 1016に基づく鍵保有組織として活動しています。  
-> [Zcash Foundation](https://zechub.wiki/zcash-organizations/zcash-foundation) · [zfnd.org](https://zfnd.org/)

**Zcash Community Grants（ZCG）**  
- 独立したチームやプロジェクトに資金を提供する、コミュニティ選出の委員会です。  
- NU8（2026年12月17日）まで、ブロック補助金の8%配分を受け取っていました。NU8以降、その配分は終了します。同じ8%はZIP 1018に基づき、将来の開発・法的防衛基金ロックボックスに蓄積されます。  
-> [Zcash Community Grants](https://zechub.wiki/zcash-organizations/zcash-community-grants)

Financial Privacy Foundation（FPF）  
- ZCGの8%配分を管理していたケイマン諸島の非営利団体です。  
- NU8以降、このプロトコル配分を受け取っていません。  
-> [Financial Privacy Foundation](https://zechub.wiki/zcash-organizations/financial-privacy-foundation)

**Shielded Labs**  
- スイスに拠点を置く、寄付で運営される独立組織です。開発基金やブロック報酬から資金を受け取ったことはありません。  
- ZIP 1016に基づく鍵保有組織として活動しています。  
-> [Shielded Labs](https://zechub.wiki/zcash-organizations/shielded-labs) · [shieldedlabs.net](https://shieldedlabs.net/)

**Valar Group**  
![Valar Group](/content-images/valar-group.webp)  
- Dev Ojhaが率いる独立したエンジニアリンググループです。  
- 注力分野は、プライベートなコイン保有者ガバナンス（シールド投票）、フルノードソフトウェア（Zakura、Project Tachyonと共同で主導）、PIR、プロトコルのスケーリングです。  
- Ironwoodのアーキテクチャと形式検証に大きく貢献しています。開発基金から直接資金を受け取っていません。  
-> [Valar Group](https://zechub.wiki/zcash-organizations/valar-group)

Project Tachyon  
![Project Tachyon](/content-images/project-tachyon.webp)  
- Sean Boweが率いるスケーリングと暗号技術の取り組みです。  
- 高スループットと、耐量子プライバシーへの道筋を目指し、オブリビアス同期と再設計されたシールドプロトコルを提案しています。Valar GroupとともにZakuraを共同で主導しています。  
- まだリリースされた機能ではなく、NU7の一部でもありません。開発基金から直接資金を受け取っていません。  
-> [Project Tachyon](https://zechub.wiki/zcash-tech/project-tachyon) · [tachyon.z.cash](https://tachyon.z.cash/)

## 3. ガバナンス - 意思決定の仕組み

Zcashのガバナンスは、「オンチェーンのプロトコルルール」と「オフチェーンの社会的コンセンサス」を組み合わせています。

1. **ZIPプロセス（Zcash改善提案）**  
   - 誰でもZIPを提出できます。  
   - フォーラム、Discord、GitHubで公開討論が行われます。  
   - 現在のZIP編集者は、Jack Grigg、Daira-Emma Hopwood、Kris Nuttycombe（個人としての資格）、AryaとMarek（Zcash Foundation）、Mark HendersonとSam H. Smith（Shielded Labs）、Sean BoweとTal Derei（Project Tachyon）、Dev Ojha（Valar Group）です。  
   - ZIPの承認によって、次のネットワークアップグレードへの組み込みが自動的に予定されるわけではありません。コンセンサスZIPには、展開計画と実装が必要です。そのルールは、指定されたネットワークアップグレードのブロック高で有効になります。

2. **商標契約（2019-2024）**  
   - ECCは2019年にZcashの商標をZFに寄贈しました。  
   - 当初の契約では、新しいコンセンサスプロトコルを導入するネットワークアップグレードに、ECCとZF双方の合意が必要でした。  
   - 2024年4月、ECCは契約終了の意向を発表し、2024年8月に正式な終了通知を発行しました。  
   - 2025年時点で、Zcashの商標を管理するのはZFのみです。エコシステムの分散化を反映した、新しい許容的な商標ポリシーを採用しました。この商標は、ガバナンス上の拒否権としては機能しなくなりました。

3. **Zcashコミュニティ諮問パネル（ZCAP）**  
   - エコシステムの専門家によるボランティアグループです。  
   - 主要な決定について、拘束力のないコミュニティ投票に利用されます。

4. **オンチェーンでの批准**  
   - ネットワークアップグレードは、あらかじめ定められたブロック高で有効になります。互換性のあるソフトウェアを実行するノードは、そのブロック高から新しいコンセンサスルールを適用します。アップグレードしないノードは、アップグレード前のコンセンサス分岐に従い続ける場合があり、チェーン分岐につながる可能性があります。

### コイン保有者管理基金と新しいロックボックス

- 各ブロックで新たに生成されるZECの12%は、[ZIP 1016](https://zips.z.cash/zip-1016)に基づき、引き続きコイン保有者管理基金に分配されます。旧繰延ロックボックスを初期資金として割り当てられ、3回目の半減期（ブロック6,132,390）まで運用されます。
- NU8（ブロック3,685,000）から、旧8%のZCG配分は将来の開発・法的防衛基金ロックボックスに蓄積されます（[ZIP 1018](https://zips.z.cash/zip-1018)）。このロックボックスの分配の仕組みはまだ定められていません。
- 現行ルールについては、zips.z.cashのZIP文書が正式な根拠となります。

### 資金調達の変遷：早見表

| 期間 | マイナー | ECC/Bootstrap | ZF | ZCG / ロックボックス | コイン保有者基金 | 備考 |
|--|--|--|--|--|--|--|
| 2020年 – 2024年11月 | 80% | 7% | 5% | 8%（メジャー助成金） | - | 従来の開発基金（ZIP 1014） |
| 2024年11月 – 2025年11月 | 80% | 0% | 0% | 8%（ZCG） | 12%（繰延ロックボックス） | NU6、ZIP 1015 |
| 2025年11月 – 2026年12月17日 | 80% | 0% | 0% | 8%（ZCG） | 12%（コイン保有者管理基金） | NU6.1、ZIP 1016。NU7により終了ブロック高を6,132,390に変更。 |
| 2026年12月17日 – 3回目の半減期 | 80% | 0% | 0% | 8%（将来の開発・法的防衛基金ロックボックス） | 12%（コイン保有者管理基金） | NU8、ZIP 1018。ZCG配分は終了し、8%が新しいロックボックスに入ります。 |

## 5. 関連リソース

- 公式の資金調達解説 -> [Zcash NU6.1資金調達モデル](https://z.cash/upgrade/nu6-1/)
- ZIP 1015（NU6資金調達の変更） -> [zips.z.cash/zip-1015](https://zips.z.cash/zip-1015)
- ZIP 1016（NU6.1から実施されているコイン保有者モデル） -> [zips.z.cash/zip-1016](https://zips.z.cash/zip-1016)
- ZIP 1018（NU8資金調達の変更） -> [zips.z.cash/zip-1018](https://zips.z.cash/zip-1018)
- Zcash改善提案 -> [zips.z.cash](https://zips.z.cash)
- Zcash Community Grantsポータル -> [zcashcommunitygrants.org](https://zcashcommunitygrants.org)

## 6. ロックボックスのダッシュボード

ZecHubダッシュボードで、ロックボックスとコイン保有者基金にあるZECの現在の総額を[こちら](https://zechub.wiki/dashboard?tab=lockbox)で確認できます。
